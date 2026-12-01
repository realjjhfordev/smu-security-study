"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import type {Exam} from "@/lib/study-types";
import {examVerdict, fullExamCount, subjectNames} from "@/lib/exam";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";

type Action={kind:"answer";index:number;choice:number}|{kind:"move";position:number}|{kind:"submit"};
export default function MockExam({initialIndustrial=false}:{initialIndustrial?:boolean}){
 const {questions,questionById}=useCatalog();
 const [busy,setBusy]=useState(false);
 const [history,save]=useState<Exam[]>([]),[ready,setReady]=useState(false),[error,setError]=useState("");
 const [industrial,setIndustrial]=useState(initialIndustrial),[count,setCount]=useState("20");
 const [loadAttempt,retryLoad]=useState(0);
 const [active,open]=useState(""),[confirming,confirm]=useState(false);
 useEffect(()=>{
  let mounted=true;
  const refresh=async(initial=false)=>{
   try{
    const stored=await studyRequest<Exam[]>("exam.list");
    if(!mounted)return;
    save(stored);
    if(initial){
     const params=new URLSearchParams(window.location.search);
     const id=params.get("exam"), plannedCount=params.get("mockCount");
     if(plannedCount && /^[1-9]\d?$|^100$/.test(plannedCount))setCount(plannedCount);
     if(id&&stored.some(e=>e.id===id))open(id);
     setReady(true);
    }
   }catch{if(mounted)setError("계정의 모의고사 기록을 불러오지 못했어요.");}
  };
  const sync=()=>{void refresh();};
  const restore=()=>{open(new URLSearchParams(window.location.search).get("exam")??"");void refresh();};
  void refresh(true);
  window.addEventListener("popstate",restore);
  window.addEventListener("focus",sync);
  return ()=>{mounted=false;window.removeEventListener("popstate",restore);window.removeEventListener("focus",sync);};
 },[loadAttempt]);
 const current=history.find(e=>e.id===active);
 const pool=questions.filter(q=>!industrial||q.partId<=6).length;
 const n=Number(count),allowed=/^\d+$/.test(count)&&Number.isSafeInteger(n)&&n>0&&n<=pool;
 async function persist(action:string,data:Record<string,unknown>){
  if(busy)return;
  setBusy(true);setError("");
  try{
   const saved=await studyRequest<Exam>(action,data);
   save(old=>old.some(e=>e.id===saved.id)?old.map(e=>e.id===saved.id?saved:e):[saved,...old]);
   return saved;
  }catch(e){setError((e as Error).message);}
  finally{setBusy(false);}
 }
 function select(id:string){
  confirm(false);open(id);
  const url=new URL(window.location.href);
  if(id)url.searchParams.set("exam",id);else url.searchParams.delete("exam");
  window.history.replaceState(null,"",url);
 }
 async function start(){
  if(!allowed||!ready)return;
  const exam=await persist("exam.new",{industrial,count:n});
  if(exam)select(exam.id);
 }
 function update({kind,...data}:Action){if(current)void persist("exam.change",{id:current.id,type:kind,...data});}
 const index=current?.position??0;
 const question=current?questionById.get(current.ids[index])!:null;
 const feedback=current?.results?.[index];
 const correct=current?.correct??0;
 const answered=current?.answers.filter(Boolean).length??0;
 const score=current?.submitted?Math.round(correct*1000/current.ids.length)/10:0;
 const subjectRates=current?.subjects?.map(r=>({...r,rate:r.total?Math.round(r.correct*100/r.total):0}))??[];
 const verdict=current ? examVerdict(current) : "practice";
 return <div className="mock">
 <header className="workspace-heading"><p className="eyebrow">MOCK EXAM</p><h1>랜덤 모의고사</h1><p>단원별 문제은행에서 원하는 수만큼 뽑아 한 회차로 풀어요.</p></header>
 {error&&<div role="alert" className="form-error">{error} {!ready&&<button onClick={()=>{setError("");retryLoad(i=>i+1);}}>다시 불러오기</button>}</div>}
 {!current?<><form className="panel" onSubmit={e=>{e.preventDefault();start();}}>
 <h2>새 모의고사</h2><div className="plan-fields"><label>시험 범위<select value={industrial?"6":"7"} onChange={e=>setIndustrial(e.target.value==="6")}><option value="7">정보보안기사 · PART 1–7</option><option value="6">정보보안산업기사 · PART 1–6</option></select></label>
 <label>문항 수<input type="text" inputMode="numeric" value={count} onChange={e=>setCount(e.target.value)} aria-describedby="mock-range"/></label></div>
 <div className="actions mock-presets" role="group" aria-label="빠른 선택">{[["10","가볍게 10"],["20","20문항"],["40","40문항"],[String(fullExamCount(industrial)),`실전 ${fullExamCount(industrial)}`]].map(([v,l])=><button type="button" key={v} aria-pressed={count===v} className={count===v?"active-chip":""} onClick={()=>setCount(v)}>{l}</button>)}</div>
 <p id="mock-range" className="mock-hint">1부터 {pool}까지 입력할 수 있어요. 실전 {fullExamCount(industrial)}문항을 선택하면 과목마다 20문항씩 풀고 합격 기준을 확인할 수 있어요. 예상 소요 약 {allowed?Math.ceil(n*(n===fullExamCount(industrial)?1.5:1.2)):0}분.</p><button className="primary-button" disabled={!allowed||!ready||busy}>📝 모의고사 시작</button></form>
 <section className="panel"><h2>내 모의고사</h2>{history.length===0?<p className="empty-inline">아직 응시한 회차가 없어요. 20문항부터 가볍게 시작해 보세요.</p>:<ul className="mock-history">{history.map((e,i)=>{const pct=e.submitted&&e.correct!==undefined?Math.round(e.correct*1000/e.ids.length)/10:null;return <li key={e.id}><button className="challenge-card" onClick={()=>select(e.id)}>
  <span className={`mock-score${pct===null?" pending":" "+examVerdict(e)}`}>{pct===null?"…":pct}</span>
  <span className="challenge-card-main"><b>{history.length-i}회차 · {e.industrial?"산업기사":"기사"} {e.ids.length}문항</b><small>{new Date(e.date).toLocaleDateString("ko-KR")}{pct!==null?` · ${e.correct}/${e.ids.length} 정답`:` · ${e.answers.filter(Boolean).length}/${e.ids.length} 응답`}</small></span>
  <span className={`status-badge ${pct===null?"todo":"done"}`}>{pct===null?"이어서 풀기":"결과 보기"}</span></button></li>;})}</ul>}</section></>:
 question&&<><button className="link-button board-back" onClick={()=>select("")}>← 회차 목록</button>
 {current.submitted?<section className={`panel mock-result ${verdict}`}>
  <div className="mock-ring" style={{["--p" as string]:score}}><span>{score}<small>점</small></span></div>
  <div className="mock-result-main"><span className={`status-badge ${verdict==="pass"?"done":"todo"}`}>{verdict==="practice"?"연습 결과":verdict==="pass"?"합격권 🎉":"합격 기준 미달"}</span><h2>{correct} / {current.ids.length} 정답</h2><p>{verdict==="practice"?"과목별 20문항으로 구성된 실전 회차에서 합격 기준을 확인할 수 있어요.":"합격 기준은 평균 60점 이상, 각 과목 40점 이상이에요."} 미응답 {current.ids.length-answered}문항.</p>
   {subjectRates.length>0&&<ul className="subject-bars">{subjectRates.map(r=><li key={r.subject}><span>{subjectNames[r.subject]}</span><span className="bar"><span style={{width:`${r.rate}%`}} className={r.rate<40?"low":r.rate<60?"mid":"high"}/></span><b>{r.rate}%</b><small>{r.correct}/{r.total}</small></li>)}</ul>}
  </div></section>
 :<section className="panel mock-progress"><div><b>{answered} / {current.ids.length}</b> 문항 응답</div><progress max={current.ids.length} value={answered}/></section>}
 <nav className="omr" aria-label="문항 번호">{current.ids.map((id,i)=>{const r=current.results?.[i];const st=r?(current.answers[i]===r.answer?"ok":"no"):current.answers[i]?"done":"";return <button key={id} className={`omr-cell ${st}${i===index?" current":""}`} disabled={busy} onClick={()=>update({kind:"move",position:i})} aria-label={`${i+1}번${current.answers[i]?" 응답":" 미응답"}`} aria-current={i===index?"step":undefined}>{i+1}</button>;})}</nav>
 <article className="panel question-panel"><div className="question-meta"><span className="pill">{index+1}번</span><span>{question.id} · PART {question.partId} · {question.sectionTitle}</span></div>
 <h2 className="preserve-lines"><InlineText text={question.question}/></h2>
 <fieldset disabled={current.submitted||busy}><legend>답 하나를 선택하세요</legend>{question.options.map(o=><label className={`answer-option${current.answers[index]===o.number?" chosen":""}${feedback?.answer===o.number?" is-answer":feedback&&current.answers[index]===o.number?" is-wrong":""}`} key={o.number}><input type="radio" name="mock-answer" checked={current.answers[index]===o.number} onChange={()=>update({kind:"answer",index,choice:o.number})}/><span>{o.number}</span><span className="option-text"><InlineText text={o.text}/></span></label>)}</fieldset>
 {feedback&&<div className="result"><h3>{!current.answers[index]?"미응답":current.answers[index]===feedback.answer?"정답":"오답"}</h3><p>내 답 {current.answers[index]||"미응답"} · 정답 {feedback.answer}번</p><p className="preserve-lines"><InlineText text={feedback.explanation}/></p>{feedback.references?.map(r=><p key={r.label}><a href={r.url} target="_blank" rel="noreferrer">{r.label}</a></p>)}</div>}
 <nav className="lesson-pagination" aria-label="문항 이동"><button disabled={busy||index===0} onClick={()=>update({kind:"move",position:index-1})}>← 이전</button><span>{index+1} / {current.ids.length}</span><button disabled={busy||index+1===current.ids.length} onClick={()=>update({kind:"move",position:index+1})}>다음 →</button></nav></article>
 {!current.submitted&&<section className="panel mock-submit">{confirming?<><p><b>미응답 {current.ids.length-answered}문항</b>은 0점으로 채점돼요. 답안을 확정할까요?</p><div className="actions"><button onClick={()=>confirm(false)}>계속 풀기</button><button className="primary-button" disabled={busy} onClick={()=>{update({kind:"submit"});confirm(false);}}>제출 확정</button></div></>:<button className="primary-button challenge-submit" onClick={()=>confirm(true)}>전체 답안 제출</button>}</section>}</>}</div>;
}
