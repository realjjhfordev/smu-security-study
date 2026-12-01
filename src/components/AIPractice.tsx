"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import type {AIResult} from "@/lib/study-types";

export default function AIPractice({attemptId}:{attemptId:string}) {
  const [records,setRecords]=useState<AIResult[]>([]);
  const [busy,setBusy]=useState(false),[error,setError]=useState("");
  useEffect(()=>{
    let active=true;
    studyRequest<AIResult[]>("ai.list").then(value=>{if(active)setRecords(value);}).catch(e=>{if(active)setError(e.message);});
    return ()=>{active=false;};
  },[]);
  async function perform(action:string,data:Record<string,unknown>) {
    setBusy(true);setError("");
    try {
      const item=await studyRequest<AIResult>(action,data);
      setRecords(old=>[...old.filter(r=>r.id!==item.id),item]);
    } catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  const shown=attemptId?records.filter(record=>record.attemptId===attemptId):records;
  return <section className="panel">
    <h3>AI 학습</h3>
    {attemptId&&<div className="actions">
      <button disabled={busy} onClick={()=>void perform("ai.generate",{attemptId,kind:"explain"})}>추가 해설</button>
      <button disabled={busy} onClick={()=>void perform("ai.generate",{attemptId,kind:"question"})}>보완문제 생성</button>
    </div>}
    {busy&&<p role="status">AI 요청 처리 중…</p>}{error&&<p role="alert">{error}</p>}
    {!shown.length&&!attemptId&&<p>저장된 AI 학습 결과가 없어요. 문제 채점 후 추가 학습을 요청할 수 있어요.</p>}
    {shown.map(item=>item.kind==="explain"?<article key={item.id}><h4>추가 해설</h4><p className="preserve-lines">{item.explanation}</p></article>:<article key={item.id}>
      <h4>보완문제</h4><p>{item.question}</p>
      <form onSubmit={event=>{event.preventDefault();void perform("ai.grade",{id:item.id,choice:Number(new FormData(event.currentTarget).get("choice"))});}}>
        <fieldset disabled={busy||!!item.graded}><legend>답을 골라 주세요</legend>{item.options?.map((option,i)=><label className="answer-option" key={i}><input type="radio" required name="choice" value={i+1} defaultChecked={item.graded?.choice===i+1}/>{option}</label>)}</fieldset>
        {!item.graded&&<button disabled={busy}>채점</button>}
      </form>
      {item.graded&&<p role="status">{item.graded.choice===item.graded.answer?"정답":"오답"} · 정답 {item.graded.answer}번 · {item.graded.explanation}</p>}
    </article>)}
  </section>;
}
