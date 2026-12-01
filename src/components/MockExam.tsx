"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import type {Exam} from "@/lib/study-types";
import {subjectNames} from "@/lib/study-plan";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";

type Action={kind:"answer";index:number;choice:number}|{kind:"move";position:number}|{kind:"submit"};
export default function MockExam({initialIndustrial=false}:{initialIndustrial?:boolean}){
 const {questions,questionById}=useCatalog();
 const [busy,setBusy]=useState(false);
 const [history,save]=useState<Exam[]>([]),[ready,setReady]=useState(false),[error,setError]=useState("");
 const [industrial,setIndustrial]=useState(initialIndustrial),[count,setCount]=useState("20");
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
 },[]);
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
 return <div className="planner">
 <header className="workspace-heading"><p className="eyebrow">MOCK EXAM</p><h1>랜덤 모의고사</h1><p>단원별 문제은행에서 원하는 수만큼 뽑아 한 회차로 풀어요.</p></header>
 {error&&<p role="alert">{error}</p>}
 {!current?<><form className="panel" onSubmit={e=>{e.preventDefault();start();}}>
 <h2>새 모의고사</h2><div className="plan-fields"><label>시험 범위<select value={industrial?"6":"7"} onChange={e=>setIndustrial(e.target.value==="6")}><option value="7">정보보안기사 · PART 1–7</option><option value="6">정보보안산업기사 · PART 1–6</option></select></label>
 <label>문항 수<input type="text" inputMode="numeric" value={count} onChange={e=>setCount(e.target.value)} aria-describedby="mock-range"/></label></div>
 <p id="mock-range">1부터 {pool}까지 정수를 입력하세요.</p><button disabled={!allowed||!ready||busy}>모의고사 시작</button></form>
 <section className="panel"><h2>내 모의고사</h2>{history.length===0?<p>이 계정에 저장된 회차가 없어요.</p>:history.map((e,i)=><p key={e.id}><button onClick={()=>select(e.id)}>{history.length-i}회 · {new Date(e.date).toLocaleDateString("ko-KR")} · {e.industrial?"산업기사":"기사"} · {e.ids.length}문항 · {e.submitted?"결과 보기":"이어서 풀기"}</button></p>)}</section></>:
 question&&<><section className="panel plan-goal"><h2>{current.submitted?"채점 결과":"응시 중"}</h2>
 {current.submitted?<strong>{correct} / {current.ids.length} 정답 · {Number((correct/current.ids.length*100).toFixed(1))}점</strong>:<strong>{answered} / {current.ids.length}문항 응답</strong>}
 {current.subjects&&<ul>{current.subjects.map(row=><li key={row.subject}>{subjectNames[row.subject]} · {row.correct}/{row.total} 정답</li>)}</ul>}
 <p>미응답 {current.ids.length-answered}문항</p><button onClick={()=>select("")}>회차 목록</button></section>
 <article className="panel question-panel"><p>{index+1} / {current.ids.length} · {question.id} · PART {question.partId}</p>
 <h2 className="preserve-lines"><InlineText text={question.question}/></h2>
 <fieldset disabled={current.submitted||busy}><legend>답 하나를 선택하세요</legend>{question.options.map(o=><label className="answer-option" key={o.number}><input type="radio" name="mock-answer" checked={current.answers[index]===o.number} onChange={()=>update({kind:"answer",index,choice:o.number})}/><span>{o.number}</span><span className="preserve-lines"><InlineText text={o.text}/></span></label>)}</fieldset>
 {feedback&&<div className="result"><h3>{!current.answers[index]?"미응답":current.answers[index]===feedback.answer?"정답":"오답"}</h3><p>내 답 {current.answers[index]||"미응답"} · 정답 {feedback.answer}번</p><p className="preserve-lines"><InlineText text={feedback.explanation}/></p>{feedback.references?.map(r=><p key={r.label}><a href={r.url} target="_blank" rel="noreferrer">{r.label}</a></p>)}</div>}
 <div className="actions"><button disabled={busy||index===0} onClick={()=>update({kind:"move",position:index-1})}>이전</button><label>문항 이동 <select disabled={busy} value={index} onChange={e=>update({kind:"move",position:Number(e.target.value)})}>{current.ids.map((id,i)=><option key={id} value={i}>{i+1}번 · {current.answers[i]?"응답":"미응답"}</option>)}</select></label><button disabled={busy||index+1===current.ids.length} onClick={()=>update({kind:"move",position:index+1})}>다음</button></div></article>
 {!current.submitted&&<section className="panel">{confirming?<><p>미응답 {current.ids.length-answered}문항은 0점으로 채점돼요. 답안을 확정할까요?</p><div className="actions"><button onClick={()=>confirm(false)}>계속 풀기</button><button disabled={busy} onClick={()=>{update({kind:"submit"});confirm(false);}}>제출 확정</button></div></>:<button onClick={()=>confirm(true)}>전체 답안 제출</button>}</section>}</>}</div>;
}
