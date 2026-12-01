"use client";
import {useEffect,useRef,useState} from "react";
import {confidences,studyRequest,type Account} from "@/lib/study-client";
import type {Challenge} from "@/lib/study-types";
import {timeAgo} from "@/lib/time";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";
import {Avatar} from "./Board";

type Entry=Challenge & {invite?:string};
function selectedUrl(id:string){
  const url=new URL(window.location.href);
  url.searchParams.delete("invite");
  if(id)url.searchParams.set("challenge",id);else url.searchParams.delete("challenge");
  window.history.replaceState(null,"",url);
}
/** What the current user should do next with a challenge. */
function status(entry:Entry,me:string):{label:string;tone:"todo"|"wait"|"done"} {
  if(entry.scores){
    const mine=entry.owner.id===me?entry.scores[0]:entry.scores[1], theirs=entry.owner.id===me?entry.scores[1]:entry.scores[0];
    return {label:mine>theirs?"승리 🏆":mine<theirs?"패배":"무승부",tone:"done"};
  }
  if(!entry.submitted)return {label:"내 차례",tone:"todo"};
  if(!entry.guest)return {label:"상대 초대 대기",tone:"wait"};
  return {label:"상대 풀이 중",tone:"wait"};
}

export default function Challenges({user}:{user:Account}) {
  const {questionById}=useCatalog();
  const [entries,setEntries]=useState<Entry[]|null>(null),[active,setActive]=useState("");
  const [invite,setInvite]=useState(""),[busy,setBusy]=useState(false),[error,setError]=useState(""),[copied,setCopied]=useState(false);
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
  const current=entries?.find(entry=>entry.id===active);
  async function run(action:string,data:Record<string,unknown>){
    if(busy)return;
    setBusy(true);setError("");
    try{
      const entry=await studyRequest<Entry>(action,data);
      setEntries(old=>[entry,...(old??[]).filter(c=>c.id!==entry.id)]);
      if(action==="challenge.new"||action==="challenge.join"){
        request.current=null;
        setInvite("");setActive(entry.id);selectedUrl(entry.id);
      }
    }catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  const link=current?.invite?window.location.origin+"/?"+new URLSearchParams({view:"도전장",invite:current.invite}):"";
  async function copy(){try{await navigator.clipboard.writeText(link);setCopied(true);setTimeout(()=>setCopied(false),2000);}catch{/* select fallback below */}}
  const answered=current?current.answers.filter((a,i)=>a&&current.confidences[i]).length:0;
  const meIsOwner=current?.owner.id===user.id;
  const wins=entries?.filter(e=>status(e,user.id).label.startsWith("승리")).length??0, finished=entries?.filter(e=>e.scores).length??0;

  return <div className="challenges">
    <header className="workspace-heading"><p className="eyebrow">1:1 CHALLENGE</p><h1>도전장</h1><p>같은 5문제를 친구와 각자 풀고 점수를 겨뤄요. 두 사람이 모두 제출하면 정답과 결과가 공개돼요.</p></header>
    {error&&<p role="alert" className="form-error">{error}</p>}
    {invite&&<section className="panel invite-banner"><div><h2>📨 도전장이 도착했어요!</h2><p>수락하면 친구와 같은 5문제를 풀게 돼요.</p></div><button className="primary-button" disabled={busy} onClick={()=>void run("challenge.join",{invite})}>도전 수락하기</button></section>}

    {!current&&<>
      <div className="challenge-steps" aria-label="진행 방법">
        {[["1","도전장 만들기","무작위 5문제가 정해져요."],["2","먼저 풀고 제출","제출하면 초대 링크가 열려요."],["3","친구에게 링크 공유","친구도 같은 문제를 풀어요."],["4","결과 확인","점수·정답·해설이 공개돼요."]].map(([n,t,d])=><div key={n}><span>{n}</span><b>{t}</b><small>{d}</small></div>)}
      </div>
      <div className="section-head"><div><h2>내 도전장</h2>{finished>0&&<p>{finished}전 {wins}승</p>}</div>
        <div className="actions"><button className="primary-button" disabled={busy} onClick={()=>{request.current??=crypto.randomUUID();void run("challenge.new",{requestId:request.current});}}>⚔️ 새 도전장 만들기</button><button disabled={busy} onClick={()=>void refresh()}>새로고침</button></div>
      </div>
      {entries===null?<div className="skeleton-block panel"><span className="skeleton"/><span className="skeleton short"/></div>
      :entries.length===0?<div className="empty-state"><span aria-hidden="true">⚔️</span><h3>아직 도전장이 없어요</h3><p>새 도전장을 만들어 친구에게 보내 보세요.</p></div>
      :<ul className="challenge-list">{entries.map(entry=>{const s=status(entry,user.id);const rival=entry.owner.id===user.id?entry.guest:entry.owner;return <li key={entry.id}><button className="challenge-card" onClick={()=>{setActive(entry.id);selectedUrl(entry.id);}}>
        <Avatar name={rival?.nickname??"?"} size={36}/>
        <span className="challenge-card-main"><b>vs {rival?.nickname??"상대 대기 중"}</b><small>{entry.owner.id===user.id?"내가 보낸 도전장":"받은 도전장"} · {timeAgo(entry.date)}</small></span>
        {entry.scores&&<span className="challenge-score">{entry.owner.id===user.id?entry.scores.join(" : "):[...entry.scores].reverse().join(" : ")}</span>}
        <span className={`status-badge ${s.tone}`}>{s.label}</span>
      </button></li>;})}</ul>}
    </>}

    {current&&<section className="challenge-room">
      <button className="link-button board-back" onClick={()=>{setActive("");selectedUrl("");}}>← 도전장 목록</button>
      <div className="versus panel">
        <div className={`versus-side${current.scores&&current.scores[0]>current.scores[1]?" winner":""}`}><Avatar name={current.owner.nickname} size={48}/><b>{current.owner.nickname}</b><small>{current.ownerSubmitted?"제출 완료":"풀이 중"}</small>{current.scores&&<strong>{current.scores[0]}점</strong>}</div>
        <span className="versus-vs">VS</span>
        <div className={`versus-side${current.scores&&current.scores[1]>current.scores[0]?" winner":""}`}>{current.guest?<><Avatar name={current.guest.nickname} size={48}/><b>{current.guest.nickname}</b><small>{current.guestSubmitted?"제출 완료":"풀이 중"}</small>{current.scores&&<strong>{current.scores[1]}점</strong>}</>:<><span className="avatar avatar-empty" style={{width:48,height:48}}>?</span><b>상대 대기 중</b><small>링크를 보내 초대하세요</small></>}</div>
        {current.scores&&<p className="versus-result" role="status">{current.scores[0]===current.scores[1]?"무승부예요! 🤝":`${current.scores[0]>current.scores[1]?current.owner.nickname:current.guest?.nickname}님 승리! 🏆`}</p>}
      </div>
      {meIsOwner&&!current.ownerSubmitted&&<p className="hint-box">💡 5문제를 모두 풀고 제출하면 친구를 초대할 링크가 열려요.</p>}
      {link&&!current.guest&&<div className="panel invite-link"><h3>🔗 친구 초대 링크</h3><div className="comment-form"><input readOnly value={link} onFocus={event=>event.currentTarget.select()} aria-label="초대 링크"/><button className="primary-button" onClick={()=>void copy()}>{copied?"복사됨 ✓":"링크 복사"}</button></div><small>링크를 받은 친구가 로그인하면 바로 참가할 수 있어요. 참가자는 1명이에요.</small></div>}
      {current.submitted&&!current.scores&&<p className="hint-box">⏳ 제출 완료! 상대가 제출하면 결과와 정답이 공개돼요. (10초마다 자동 새로고침)</p>}
      {!current.submitted&&<div className="challenge-progress"><span>{answered} / 5 문제 완료</span><progress max={5} value={answered}/></div>}
      {current.ids.map((id,index)=>{
        const q=questionById.get(id)!;
        const feedback=current.results?.[index];
        const correct=feedback&&feedback.answer===current.answers[index];
        return <fieldset key={id} disabled={busy||current.submitted} className={`panel challenge-question${feedback?correct?" correct":" wrong":""}`}>
          <legend><span className="pill">{index+1}번</span>{feedback&&<span className={`result-mark ${correct?"ok":"no"}`}>{correct?"정답 ✓":"오답 ✗"}</span>}</legend>
          <h3 className="preserve-lines"><InlineText text={q.question}/></h3>
          {q.options.map(option=><label className={`answer-option${current.answers[index]===option.number?" chosen":""}${feedback?.answer===option.number?" is-answer":""}`} key={option.number}><input type="radio" name={id} checked={current.answers[index]===option.number} onChange={()=>void run("challenge.answer",{id:current.id,index,choice:option.number})}/><span>{option.number}</span><span className="option-text"><InlineText text={option.text}/></span></label>)}
          <div className="actions confidence-row"><small>확신도</small>{confidences.map(value=><button type="button" key={value} aria-pressed={current.confidences[index]===value} className={current.confidences[index]===value?"active-chip":""} onClick={()=>void run("challenge.answer",{id:current.id,index,confidence:value})}>{value}</button>)}</div>
          {feedback&&<p className="note-explanation preserve-lines"><b>정답 {feedback.answer}번</b> <InlineText text={feedback.explanation}/></p>}
        </fieldset>;
      })}
      {!current.submitted&&<button className="primary-button challenge-submit" disabled={busy||answered<5} onClick={()=>{if(window.confirm("제출하면 답을 바꿀 수 없어요. 제출할까요?"))void run("challenge.submit",{id:current.id});}}>{answered<5?`${5-answered}문제 남았어요`:"답안 최종 제출"}</button>}
    </section>}
  </div>;
}
