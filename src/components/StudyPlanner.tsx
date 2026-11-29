"use client";
import {useEffect, useState} from "react";
import {questions, type QuestionAttempt} from "@/lib/question-bank";

const source = "https://www.cq.or.kr/qh_quagm03_001.do";
const rounds = [
  ["1회","1.25 – 1.28","2.10 – 3.5","3.12"],
  ["2회","5.10 – 5.14","5.24 – 6.14","6.18"],
  ["4회","8.30 – 9.2","9.13 – 10.8","10.15"],
];
const week = ["일","월","화","수","목","금","토"];
const goals = [
  {name:"합격 우선",passes:1,accuracy:70,mocks:1},
  {name:"안정권",passes:2,accuracy:80,mocks:2},
  {name:"고득점",passes:3,accuracy:90,mocks:3},
];
const defaults = {industrial:false,goal:0,exam:"",minutes:90,days:[1,2,3,4,5],included:[] as string[],excluded:[] as string[]};
const key="smu-study-planner-v1";
const iso=(d:Date)=>d.toISOString().slice(0,10);
const parse=(date:string)=>new Date(date+"T00:00:00Z");
function shift(date:string,days:number){
  const d=parse(date); d.setUTCDate(d.getUTCDate()+days); return iso(d);
}
function monthAt(month:string,delta:number){
  const d=parse(month+"-01"); d.setUTCMonth(d.getUTCMonth()+delta); return iso(d).slice(0,7);
}
function validDate(s:unknown):s is string{
  return typeof s==="string" && /^\d{4}-\d{2}-\d{2}$/.test(s) && Number.isFinite(+parse(s)) && iso(parse(s))===s;
}
function todayKorea(){return iso(new Date(Date.now()+9*3600000));}
export default function StudyPlanner({attempts,onPractice,onMock}:{onMock:(industrial:boolean)=>void;attempts:QuestionAttempt[];onPractice:(id:string)=>void}){
  const [config,set]=useState(defaults),[ready,load]=useState(false),[warning,warn]=useState("");
  const today=todayKorea();
  const [month,showMonth]=useState(today.slice(0,7)),[selected,pick]=useState(today);
  const [scoreValues,setScoreValues]=useState<Record<string,string>>({});
  const scoreKey=(industrial:boolean,i:number)=>"smu-planner-score-"+(industrial?"industrial":"engineer")+"-"+i;
  function changeScore(i:number,value:string){
    const field=scoreKey(config.industrial,i);
    setScoreValues(prev=>({...prev,[field]:value}));
    try{localStorage.setItem(field,value);}catch{warn("현재 브라우저에서 점수를 저장할 수 없어요.");}
  }
  useEffect(()=>{
    function restore(){
      try{
        const values:Record<string,string>={};
        for(const industrial of [false,true])for(let i=0;i<(industrial?4:5);i++){
          const field=scoreKey(industrial,i);
          values[field]=localStorage.getItem(field)??"";
        }
        setScoreValues(values);
      }catch{warn("저장한 점수를 읽을 수 없어요.");}
    }
    function sync(e:StorageEvent){if(e.key===null||e.key.startsWith("smu-planner-score-"))restore();}
    restore();window.addEventListener("storage",sync);
    return ()=>window.removeEventListener("storage",sync);
  },[]);
  useEffect(()=>{
    try{
      const v=JSON.parse(localStorage.getItem(key)||"null");
      if(v && typeof v.industrial==="boolean" && Number.isInteger(v.goal)&&goals[v.goal] &&
        (v.exam===""||validDate(v.exam)) && Number.isInteger(v.minutes)&&v.minutes>=15&&v.minutes<=720 &&
        Array.isArray(v.days)&&v.days.every((n:number)=>Number.isInteger(n)&&n>=0&&n<=6)&&
        Array.isArray(v.excluded)&&v.excluded.every(validDate) && (!v.included||(Array.isArray(v.included)&&v.included.every(validDate)))) set({...defaults,...v});
    }catch{warn("저장한 설정을 읽을 수 없어요.");}
    load(true);
  },[]);
  useEffect(()=>{if(ready)try{localStorage.setItem(key,JSON.stringify(config));}catch{warn("현재 브라우저에서 설정을 저장할 수 없어요.");}},[config,ready]);
  const update=(v:Partial<typeof defaults>)=>set(prev=>({...prev,...v}));
  const goal=goals[config.goal],bank=questions.filter(q=>!config.industrial||q.partId!==7);
  const counts=new Map<string,number>(),latest=new Map<string,QuestionAttempt>();
  for(const a of attempts){counts.set(a.questionId,(counts.get(a.questionId)||0)+1);latest.set(a.questionId,a);}
  // Interleave subjects so a short plan still covers the full exam scope.
  const groups=Array.from({length:config.industrial?4:5},()=>[] as typeof bank);
  for(const q of bank)groups[q.partId<=3?0:q.partId-3].push(q);
  for(const group of groups)group.sort((a,b)=>priority(a.id)-priority(b.id));
  const ranked:typeof bank=[];
  for(let i=0;i<Math.max(...groups.map(group=>group.length));i++){
    for(const group of groups)if(group[i])ranked.push(group[i]);
  }
  function priority(id:string){const a=latest.get(id);return !a?1:!a.correct||a.confidence!=="확실해요"?0:2;}
  const queue=Array.from({length:goal.passes},(_,i)=>ranked.filter(q=>(counts.get(q.id)||0)<=i)).flat();
  const max=shift(today,730);
  const dates:string[]=[];
  if(config.exam<=max)for(let d=today;d<config.exam;d=shift(d,1)){
    if((config.days.includes(parse(d).getUTCDay())||config.included.includes(d))&&!config.excluded.includes(d))dates.push(d);
  }
  const seen=bank.filter(q=>latest.has(q.id)),correct=seen.filter(q=>latest.get(q.id)?.correct).length;
  const mockMinutes=(config.industrial?120:150)*goal.mocks;
  const extraMinutes=mockMinutes+(config.goal===2?60:0);
  const needed=Math.max(3*Math.ceil(queue.length/Math.max(1,dates.length)),Math.ceil((queue.length*3+extraMinutes)/Math.max(1,dates.length)));
  const dailySlots=Math.floor(config.minutes/3);
  const capacity=dailySlots*dates.length;
  const scheduled=Math.min(queue.length,capacity);
  const index=dates.indexOf(selected);
  const slice=(n:number)=>Math.floor(n*scheduled/Math.max(1,dates.length));
  const tasks=index<0?[]:queue.slice(slice(index),slice(index+1));
  const budget=Math.max(0,Math.min(extraMinutes,config.minutes*dates.length-scheduled*3));
  // Put supplementary practice near the exam, within the time left after question practice.
  let remaining=budget;
  const supplements=new Map<string,number>();
  for(let i=dates.length-1;i>=0&&remaining>0;i--){
    const spare=config.minutes-3*(slice(i+1)-slice(i));
    const minutes=Math.min(remaining,spare);
    if(minutes>0)supplements.set(dates[i],minutes);
    remaining-=minutes;
  }
  const dateCount=parse(monthAt(month,1)+"-01").getTime()-parse(month+"-01").getTime();
  const subjects=config.industrial?4:5;
  const filled=Array.from({length:subjects},(_,i)=>scoreValues[scoreKey(config.industrial,i)]??"");
  const complete=filled.every(s=>s.trim()!==""&&Number(s)>=0&&Number(s)<=100);
  const mean=filled.reduce((sum,s)=>sum+Number(s),0)/subjects;
  return <div className="planner"><header className="workspace-heading"><p className="eyebrow">STUDY CALENDAR</p><h1>나의 시험 일정</h1><p>시험일까지 공부할 수 있는 날에 문제와 복습 시간을 나눠 담아요.</p></header>
  <details className="panel" open><summary><strong>2027년 정보보안 필기 공개 일정</strong></summary><table><thead><tr>{["회차","원서접수","필기 기간","합격 발표"].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{rounds.map(row=><tr key={row[0]}>{row.map(x=><td key={x}>{x}</td>)}</tr>)}</tbody></table><small>2026. 11. 30. 확인 · 변경 공지는 <a href={source} target="_blank" rel="noreferrer">CQ 연간시험일정 ↗</a>에서 확인하세요.</small></details>
  <section className="panel"><h2>학습 조건</h2><div className="plan-fields"><label>준비 종목<select value={Number(config.industrial)} onChange={e=>{update({industrial:e.target.value==="1"});}}><option value="0">정보보안기사 · PART 1–7</option><option value="1">정보보안산업기사 · PART 1–6</option></select></label>
  <label>나의 필기시험일<input type="date" value={config.exam} min={shift(today,1)} max={max} onChange={e=>update({exam:e.target.value})}/></label>
  <label>학습 목표<select value={config.goal} onChange={e=>update({goal:Number(e.target.value)})}>{goals.map((g,i)=><option value={i} key={g.name}>{g.name}</option>)}</select></label>
  <label>하루 공부 시간<select value={config.minutes} onChange={e=>update({minutes:Number(e.target.value)})}>{Array.from({length:48},(_,i)=>(i+1)*15).map(n=><option key={n} value={n}>{n}분</option>)}</select></label></div>
  <p>공부 가능한 요일</p><div className="plan-week">{week.map((v,i)=><button key={v} aria-pressed={config.days.includes(i)} onClick={()=>update({days:config.days.includes(i)?config.days.filter(n=>n!==i):[...config.days,i]})}>{v}</button>)}</div><small>특정 날짜는 아래 달력에서 제외하거나 다시 포함할 수 있어요.</small></section>
  <section className="panel plan-goal"><h2>{goal.name} 커리큘럼</h2><strong>{bank.length}문항 × {goal.passes}회독 · 목표 정답률 {goal.accuracy}%</strong><p>오답과 헷갈린 문제부터 풀고 해설을 확인하세요. 실전 모의고사 {goal.mocks}회{config.goal===2?"와 AI 응용문제 복습 60분":""}를 권장해요.</p><small>보충 시간은 개별 학습용이에요. AI 응용문제는 AI 생성 기능 연동 후 활용하세요.</small><p><button onClick={()=>onMock(config.industrial)}>모의고사 만들기</button></p>
  <p>최근 답안 기준 정답률 {seen.length?Math.round(correct/seen.length*100)+"%":"집계 전"} · 풀어본 문제 {seen.length}/{bank.length}</p>
  {seen.length>0&&<p>{correct*100/seen.length<goal.accuracy?"아직 목표 정답률 아래예요. 오늘 틀린 문제의 선지별 근거를 확인하고 다시 풀어 보세요.":"목표 정답률에 도달했어요. 시간 제한을 두고 실전 연습을 시작하세요."}</p>}
  {!dates.length?<p role="status">{!config.exam?"나의 시험일을 입력하면 날짜별 계획이 열려요.":config.exam<=today?"오늘 이후의 시험일을 선택하세요.":config.exam>max?"2년 이내의 시험일을 골라 주세요.":"시험 전 공부 가능한 날짜를 한 날 이상 선택하세요."}</p>:<><p><strong>학습 가능 {dates.length}일 · 권장 하루 {needed}분</strong></p><small>남은 풀이 {queue.length}건에 풀이·해설 각 건당 평균 3분과 보충 {extraMinutes}분을 합산한 예상치예요.</small>{(scheduled<queue.length||budget<extraMinutes)&&<p role="status">현재 시간으로는 문제 {queue.length-scheduled}건과 보충 {extraMinutes-budget}분이 남아요. 공부할 요일이나 하루 시간을 늘리면 다시 배정돼요.</p>}</>}
  </section>
  <section className="panel"><div className="plan-month"><button aria-label="이전 달" onClick={()=>showMonth(monthAt(month,-1))}>←</button><h2>{month.replace("-","년 ")}월</h2><button aria-label="다음 달" onClick={()=>showMonth(monthAt(month,1))}>→</button></div>
  <div className="plan-grid">{week.map(w=><small key={w}>{w}</small>)}{Array.from({length:parse(month+"-01").getUTCDay()},(_,i)=><span key={"gap"+i}/>)}{Array.from({length:dateCount/86400000},(_,i)=>{const d=shift(month+"-01",i),j=dates.indexOf(d);return <button key={d} aria-label={d} aria-pressed={selected===d} onClick={()=>pick(d)}>{i+1}<small>{d===config.exam?"시험일":j>=0?(slice(j+1)-slice(j))+"문항":config.excluded.includes(d)?"제외":""}</small></button>;})}</div>
  <h3>{selected} 학습</h3>{index>=0?<><p>{tasks.length}문항 · 풀이와 해설 {tasks.length*3}분{supplements.has(selected)?" · 모의고사·보충 연습 "+supplements.get(selected)+"분":""}</p><div className="plan-tasks">{tasks.map((q,i)=><button key={i} onClick={()=>onPractice(q.id)}>{q.id} · {q.sectionTitle}</button>)}</div></>:<p>{selected===config.exam?"필기시험 당일":"배정된 학습이 없어요."}</p>}
  {selected>=today&&selected<config.exam&&<button onClick={()=>update({excluded:index>=0?[...config.excluded,selected]:config.excluded.filter(d=>d!==selected),included:index<0&&!config.included.includes(selected)?[...config.included,selected]:config.included})}>{index>=0?"이 날짜만 쉬기":"이 날 공부하기"}</button>}</section>
  <section className="panel"><h2>과락 확인</h2><p>모의고사 과목별 점수를 입력하세요. {subjects}과목 평균 60점 이상이고 모든 과목이 40점 이상이어야 합격권이에요.</p><div className="plan-fields">{filled.map((v,i)=><label key={i}>{i+1}과목<input type="number" min="0" max="100" value={v} onChange={e=>changeScore(i,e.target.value)}/></label>)}</div>{complete&&<p role="status">평균 {mean.toFixed(1)}점 · {filled.some(s=>Number(s)<40)?filled.flatMap((s,i)=>Number(s)<40?[i+1+"과목"]:[]).join(", ")+" 과락 · 해당 과목부터 복습하세요.":mean>=60?"합격 기준 충족":"평균 60점 미달"}</p>}</section>{warning&&<p role="alert">{warning}</p>}</div>;
}
