"use client";
import {useEffect,useRef,useState} from "react";
import {confidences,studyRequest,type Account} from "@/lib/study-client";
import type {Challenge} from "@/lib/study-types";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";

type Entry=Challenge & {invite?:string};
function selectedUrl(id:string){
  const url=new URL(window.location.href);
  url.searchParams.delete("invite");
  url.searchParams.set("challenge",id);
  window.history.replaceState(null,"",url);
}
export default function Challenges({user}:{user:Account}) {
  const {questionById}=useCatalog();
  const [entries,setEntries]=useState<Entry[]>([]),[active,setActive]=useState("");
  const [invite,setInvite]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const request=useRef<string|null>(null);
  function refresh(){return studyRequest<Entry[]>("challenge.list").then(setEntries).catch(e=>setError(e.message));}
  useEffect(()=>{
    void refresh();
    const timer=window.setInterval(()=>{if(!document.hidden)void refresh();},10000);
    function restore(){
      const params=new URLSearchParams(window.location.search);
      setInvite(params.get("invite")??"");
      setActive(params.get("challenge")??"");
    }
    restore();
    window.addEventListener("popstate",restore);
    return ()=>{window.removeEventListener("popstate",restore);window.clearInterval(timer);};
  },[]);
  const current=entries.find(entry=>entry.id===active);
  async function run(action:string,data:Record<string,unknown>){
    if(busy)return;
    setBusy(true);setError("");
    try{
      const entry=await studyRequest<Entry>(action,data);
      setEntries(old=>[entry,...old.filter(c=>c.id!==entry.id)]);
      if(action==="challenge.new"||action==="challenge.join"){
        request.current=null;
        setInvite("");setActive(entry.id);selectedUrl(entry.id);
      }
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  return <div className="planner"><header className="workspace-heading"><h1>1:1 도전장</h1></header>
    {error&&<p role="alert">{error}</p>}
    <div className="actions">
      <button disabled={busy} onClick={()=>{request.current??=crypto.randomUUID();void run("challenge.new",{requestId:request.current});}}>도전장 만들기</button>
      <button disabled={busy} onClick={()=>void refresh()}>목록 새로고침</button>
      {invite&&<button disabled={busy} onClick={()=>void run("challenge.join",{invite})}>초대 수락</button>}
    </div>
    {entries.map(entry=><button key={entry.id} onClick={()=>{setActive(entry.id);selectedUrl(entry.id);}}>
      {entry.owner.nickname} · {entry.scores?"결과 완료":entry.guest?"제출 대기":"참가 대기"}
    </button>)}
    {current&&<section className="panel">
      <h2>{current.owner.nickname} vs {current.guest?.nickname??"참가 대기"}</h2>
      {current.owner.id===user.id&&!current.ownerSubmitted&&<p>답안을 제출하면 초대 링크가 열려요.</p>}
      {current.invite&&<label>초대 링크<input readOnly value={window.location.origin+"/?"+new URLSearchParams({view:"도전장",invite:current.invite})} onFocus={event=>event.currentTarget.select()}/></label>}
      {current.scores&&<p role="status">{current.scores.join(" : ")} · {current.scores[0]===current.scores[1]?"무승부":(current.scores[0]>current.scores[1]?current.owner.nickname:current.guest?.nickname)+" 승리"}</p>}
      {current.submitted&&!current.scores&&<p>제출 완료. 두 사람 모두 제출하면 결과를 볼 수 있어요.</p>}
      {current.ids.map((id,index)=>{
        const q=questionById.get(id)!;
        const feedback=current.results?.[index];
        return <fieldset key={id} disabled={busy||current.submitted}>
          <legend>{index+1}. <InlineText text={q.question}/></legend>
          {q.options.map(option=><label className="answer-option" key={option.number}><input type="radio" name={id} checked={current.answers[index]===option.number} onChange={()=>void run("challenge.answer",{id:current.id,index,choice:option.number})}/><InlineText text={option.text}/></label>)}
          <label>확신도<select value={current.confidences[index]} onChange={e=>void run("challenge.answer",{id:current.id,index,confidence:e.target.value})}><option value="" disabled>선택</option>{confidences.map(value=><option key={value}>{value}</option>)}</select></label>
          {feedback&&<p>정답 {feedback.answer}번 · <InlineText text={feedback.explanation}/></p>}
        </fieldset>;
      })}
      {!current.submitted&&<button disabled={busy||!current.answers.every(Boolean)||!current.confidences.every(Boolean)} onClick={()=>void run("challenge.submit",{id:current.id})}>답안 최종 제출</button>}
      <small>{current.owner.id===user.id?"내가 만든 도전장":"참가한 도전장"}</small>
    </section>}
  </div>;
}
