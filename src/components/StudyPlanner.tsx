"use client";
import {useEffect, useMemo, useState} from "react";
import type {QuestionAttempt} from "@/lib/practice";
import type {Exam,PlanConfig,PlanState} from "@/lib/study-types";
import {studyRequest} from "@/lib/study-client";
import {useCatalog} from "./Catalog";

import {recentSubjectResults, subjectNames} from "@/lib/exam";
import {buildStudyPlan, studyGoals as goals, studyDates, taskKey, taskName, type StudyTask} from "@/lib/study-plan";

const source = "https://www.cq.or.kr/qh_quagm03_001.do";
const rounds = [
  ["1회","1.25 – 1.28","2.10 – 3.5","3.12"],
  ["2회","5.10 – 5.14","5.24 – 6.14","6.18"],
  ["4회","8.30 – 9.2","9.13 – 10.8","10.15"],
];
const week = ["일","월","화","수","목","금","토"];
const activityNames:Record<StudyTask["kind"], string> = {
  concept:"핵심 개념", practice:"신규 풀이", review:"간격 복습", full:"실전 분량 모의고사", mini:"미니 모의고사",
};
const defaults:PlanConfig = {industrial:false,goal:0,exam:"",minutes:90,days:[1,2,3,4,5],included:[],excluded:[],target:90};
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
export default function StudyPlanner({attempts,completed,onPractice,onConcept,onMock}:{onMock:(industrial:boolean,count:number)=>void;attempts:QuestionAttempt[];completed:number[];onPractice:(id:string)=>void;onConcept:(id:number)=>void}){
  const {questions}=useCatalog();
  const [config,set]=useState(defaults),[ready,load]=useState(false),[warning,warn]=useState("");
  const [saved,setSaved]=useState<PlanState|null>(null),[busy,setBusy]=useState(false),[notice,setNotice]=useState("");
  const today=todayKorea();
  const [month,showMonth]=useState(today.slice(0,7)),[selected,pick]=useState(today);
  const [examScores,setExamScores]=useState<NonNullable<Exam["subjects"]>>([]);
  const [preview,setPreview]=useState(false);
  const [scoreValues,setScoreValues]=useState<Record<string,string>>({});
  const scoreKey=(industrial:boolean,i:number)=>"smu-planner-score-"+(industrial?"industrial":"engineer")+"-"+i;
  function changeScore(i:number,value:string){
    const field=scoreKey(config.industrial,i);
    setScoreValues(prev=>({...prev,[field]:value}));
    setNotice("");
  }
  useEffect(()=>{
    let active=true;
    studyRequest<PlanState|null>("plan.get").then(state=>{
      if(!active)return;
      if(state){set(state.config);setSaved(state);setScoreValues(state.scores);}
      load(true);
    }).catch(e=>{if(active)warn(e.message);});
    return ()=>{active=false;};
  },[]);
  useEffect(()=>{
    let active=true;
    studyRequest<Exam[]>("exam.list").then(exams=>{
      if(active)setExamScores(recentSubjectResults(exams,config.industrial));
    }).catch(e=>{if(active)warn(e.message);});
    return ()=>{active=false;};
  },[config.industrial]);
  const update=(v:Partial<PlanConfig>)=>{set(prev=>({...prev,...v}));setNotice("");};
  async function savePlan(){
    if(busy||!ready||!plan.days.length)return;
    setBusy(true);warn("");setNotice("");
    try{
      const state=await studyRequest<PlanState>("plan.save",{config,scores:scoreValues});
      setSaved(state);set(state.config);setScoreValues(state.scores);setPreview(false);
      setNotice("계정에 학습 계획을 저장했어요.");
    }catch(e){warn((e as Error).message);}
    finally{setBusy(false);}
  }
  async function toggleTask(task:string,done:boolean){
    if(busy||!saved)return;
    setBusy(true);warn("");
    try{setSaved(await studyRequest<PlanState>("plan.done",{date:selected,task,done}));}
    catch(e){warn((e as Error).message);}
    finally{setBusy(false);}
  }
  const goal=goals[config.goal],max=shift(today,730);
  const subjects=config.industrial?4:5;
  const filled=Array.from({length:subjects},(_,i)=>scoreValues[scoreKey(config.industrial,i)]??"");
  const scores=filled.map(s=>s.trim()!==""&&Number(s)>=0&&Number(s)<=100 ? Number(s) : null);
  const complete=scores.every(s=>s!==null);
  const mean=filled.reduce((sum,s)=>sum+Number(s),0)/subjects;
  const validMinutes=Number.isInteger(config.minutes)&&config.minutes>=1&&config.minutes<=1440;
  const validTarget=config.goal!==2||Number.isInteger(config.target)&&config.target!>=70&&config.target!<=100;
  const plan=useMemo(()=>{
    const dates=validMinutes&&validTarget&&validDate(config.exam)?studyDates(config,today):[];
    const priorities=scores.map((score,i)=>{
      const recent=examScores.find(row=>row.subject===i);
      return score??(recent?Math.round(recent.correct*100/recent.total):null);
    });
    return buildStudyPlan({industrial:config.industrial, goalIndex:config.goal, dates, minutes:config.minutes, attempts, completed, scores:priorities, questions, target:config.target,history:saved?.done});
  },[config,today,attempts,completed,scoreValues,examScores,questions,validMinutes,validTarget,saved?.done]);
  const planMatches=!!saved&&!preview&&JSON.stringify(config)===JSON.stringify(saved.config)&&JSON.stringify(scoreValues)===JSON.stringify(saved.scores);
  const days=planMatches&&saved.days?saved.days:plan.days;
  const byDate=new Map(days.map(d=>[d.date,d])), selectedDay=byDate.get(selected);
  const checked=saved?.done[selected]??[];
  const dateCount=parse(monthAt(month,1)+"-01").getTime()-parse(month+"-01").getTime();
  const scheduledMinutes=days.reduce((sum,d)=>sum+d.minutes,0);
  const unassigned=[
    plan.unassigned.concepts&&`개념 ${plan.unassigned.concepts}개`,
    plan.unassigned.practice&&`신규 풀이 ${plan.unassigned.practice}문항`,
    plan.unassigned.reviews&&`복습 ${plan.unassigned.reviews}건`,
    plan.unassigned.mocks&&`모의고사 ${plan.unassigned.mocks}회`,
  ].filter(Boolean).join(" · ");
  return <div className="planner"><header className="workspace-heading"><p className="eyebrow">STUDY CALENDAR</p><h1>나의 시험 일정</h1><p>시험일까지 공부할 수 있는 날에 문제와 복습 시간을 나눠 담아요.</p></header>
  <details className="panel" open><summary><strong>2027년 정보보안 필기 공개 일정</strong></summary><table><thead><tr>{["회차","원서접수","필기 기간","합격 발표"].map(x=><th key={x}>{x}</th>)}</tr></thead><tbody>{rounds.map(row=><tr key={row[0]}>{row.map(x=><td key={x}>{x}</td>)}</tr>)}</tbody></table><small>2026. 11. 30. 확인 · 변경 공지는 <a href={source} target="_blank" rel="noreferrer">CQ 연간시험일정 ↗</a>에서 확인하세요.</small></details>
  <section className="panel"><h2>학습 조건</h2><div className="plan-fields"><label>준비 종목<select value={Number(config.industrial)} onChange={e=>{update({industrial:e.target.value==="1"});}}><option value="0">정보보안기사 · PART 1–7</option><option value="1">정보보안산업기사 · PART 1–6</option></select></label>
  <label>나의 필기시험일<input type="date" value={config.exam} min={shift(today,1)} max={max} onChange={e=>update({exam:e.target.value})}/></label>
  <label>학습 목표<select value={config.goal} onChange={e=>update({goal:Number(e.target.value)})}>{goals.map((g,i)=><option value={i} key={g.name}>{g.name}</option>)}</select></label>
  <label>하루 공부 시간(분)<input type="number" min="1" max="1440" value={config.minutes||""} onChange={e=>update({minutes:Number(e.target.value)})}/></label>
  {config.goal===2&&<label>목표 점수 (70~100)<input type="number" min="70" max="100" value={config.target||""} onChange={e=>update({target:Number(e.target.value)})}/></label>}</div>
  <p>공부 가능한 요일</p><div className="plan-week">{week.map((v,i)=><button key={v} aria-pressed={config.days.includes(i)} onClick={()=>update({days:config.days.includes(i)?config.days.filter(n=>n!==i):[...config.days,i]})}>{v}</button>)}</div><small>특정 날짜는 아래 달력에서 제외하거나 다시 포함할 수 있어요.</small></section>
  <section className="panel plan-goal"><h2>{goal.name} 커리큘럼</h2>
  <p>문제은행 {plan.bankSize}문항 · 연습 목표 정답률 {config.goal===2?config.target:goal.accuracy}% · 모의고사 최대 {goal.mocks}회</p>
  <p>{config.goal===0?"과목별 핵심 개념을 먼저 훑고, 오답과 헷갈린 문제를 다시 풀어요.":config.goal===1?"처음 푼 문제도 3일 뒤부터 한 번 더 풀어 기억을 확인해요.":(config.target??90)>=90?"처음 푼 문제를 3일 뒤부터 다시 풀고, 첫 복습에서 7일 이상 지난 뒤 한 번 더 점검해요.":"처음 푼 문제도 3일 뒤부터 다시 풀어 기억을 확인해요."} 오답·헷갈린 문제는 풀이 다음 날부터 복습할 수 있어요.</p>
  <small>과목 우선순위는 입력한 점수와 최근 풀이 기록을 바탕으로 정해요. 문제은행의 PART 분류를 사용하며, 적용 출제기준은 공식 공고에서 확인하세요.</small>
  {!days.length?<p role="status">{!validMinutes?"하루 공부 시간을 1~1,440분으로 입력하세요.":!validTarget?"목표 점수를 70~100점으로 입력하세요.":!config.exam?"나의 시험일을 입력하면 날짜별 계획이 열려요.":config.exam<=today?"오늘 이후의 시험일을 선택하세요.":config.exam>max?"2년 이내의 시험일을 골라 주세요.":"시험 전 공부 가능한 날짜를 한 날 이상 선택하세요."}</p>:<>
    <p><strong>학습 가능 {days.filter(d=>d.date>=today).length}일 · 배정 {scheduledMinutes}분 · 모의고사 {days.flatMap(d=>d.tasks).filter(t=>t.kind==="mini"||t.kind==="full").length}회</strong></p>
    {(!planMatches||!saved?.days)&&unassigned&&<p role="status">미배정 {unassigned}. 공부 가능 시간이나 날짜 간격에 맞지 않은 활동이에요.</p>}
    {plan.missingQuestions.length>0&&<p>등록 문항 없음 · {plan.missingQuestions.join(", ")}. 개념 요약으로 확인하세요.</p>}
    <div className="actions"><button disabled={busy||!ready||!plan.days.length} onClick={()=>void savePlan()}>학습 계획 저장</button>{planMatches&&<button disabled={busy} onClick={()=>setPreview(true)}>남은 일정 다시 추천</button>}</div>{notice&&<p role="status">{notice}</p>}
    {examScores.length>0&&<p>직접 입력한 점수가 없는 과목은 해당 과목을 3문항 이상 푼 가장 최근 회차의 점수를 사용해요.</p>}
    <details><summary>과목별 추천 우선순위</summary><ol>{plan.subjects.map(s=><li key={s.index}>{s.name} · {s.score!==null?`${scores[s.index]!==null?"직접 입력":"최근 모의고사"} ${s.score}점 · `:""}{s.accuracy!==null?`최근 정답률 ${s.accuracy}% (${s.tried}문항) · 복습 대상 ${s.weak}문항`:"풀이 기록 없음"}{s.risk===0?" · 과락 위험":s.risk<=2?" · 우선 보완":""}</li>)}</ol></details>
  </>}
  </section>
  <section className="panel"><div className="plan-month"><button aria-label="이전 달" onClick={()=>showMonth(monthAt(month,-1))}>←</button><h2>{month.replace("-","년 ")}월</h2><button aria-label="다음 달" onClick={()=>showMonth(monthAt(month,1))}>→</button></div>
  <div className="plan-grid">{week.map(w=><small key={w}>{w}</small>)}{Array.from({length:parse(month+"-01").getUTCDay()},(_,i)=><span key={"gap"+i}/>)}{Array.from({length:dateCount/86400000},(_,i)=>{const d=shift(month+"-01",i),entry=byDate.get(d);return <button key={d} aria-label={d} aria-pressed={selected===d} onClick={()=>pick(d)}>{i+1}<small>{d===config.exam?"시험일":entry?.minutes?`${entry.minutes}분`:config.excluded.includes(d)?"제외":entry?"가능":saved?.done[d]?.length?"완료 기록":""}</small></button>;})}</div>
  <h3>{selected} 학습</h3>{selectedDay?.tasks.length?<><p>예상 {selectedDay.minutes}분 / {config.minutes}분</p>
  {Object.entries(activityNames).map(([kind,label])=>{
    const tasks=selectedDay.tasks.filter(task=>task.kind===kind);
    if(!tasks.length)return null;
    return <div key={kind}><h4>{label} · {tasks.reduce((sum,task)=>sum+task.minutes,0)}분</h4><div className="plan-tasks">{tasks.map(task=>{
      const name=taskName(task),key=taskKey(task);
      const open=()=> "count" in task?onMock(config.industrial,task.count):task.kind==="concept"?onConcept(task.section):onPractice(task.id);
      return <div className="actions" key={key}><button onClick={open}>{name} · {task.minutes}분</button>
        {planMatches&&<label><input type="checkbox" checked={checked.includes(key)} disabled={busy} onChange={e=>void toggleTask(key,e.target.checked)}/>완료</label>}
      </div>;
    })}</div></div>;
  })}</>:<p>{selected===config.exam?"필기시험 당일":"배정된 학습이 없어요."}</p>}
  {checked.length>0&&<details><summary>이 날짜에 완료한 활동</summary><ul>{checked.map(task=><li key={task}>{task} <button disabled={busy} onClick={()=>void toggleTask(task,false)}>완료 취소</button></li>)}</ul></details>}
  {selected>=today&&selected<config.exam&&<button onClick={()=>update({excluded:selectedDay?[...config.excluded,selected]:config.excluded.filter(d=>d!==selected),included:!selectedDay&&!config.included.includes(selected)?[...config.included,selected]:config.included})}>{selectedDay?"이 날짜만 쉬기":"이 날 공부하기"}</button>}</section>
  <section className="panel"><h2>과락 확인</h2><p>모의고사 과목별 점수를 입력하세요. {subjects}과목 평균 60점 이상이고 모든 과목이 40점 이상이어야 합격권이에요.</p><div className="plan-fields">{filled.map((v,i)=><label key={i}>{subjectNames[i]}<input type="number" min="0" max="100" value={v} onChange={e=>changeScore(i,e.target.value)}/></label>)}</div>{complete&&<p role="status">평균 {mean.toFixed(1)}점 · {filled.some(s=>Number(s)<40)?filled.flatMap((s,i)=>Number(s)<40?[subjectNames[i]]:[]).join(", ")+" 과락 · 해당 과목부터 복습하세요.":mean>=60?"합격 기준 충족":"평균 60점 미달"}</p>}</section>{warning&&<p role="alert">{warning}</p>}</div>;
}
