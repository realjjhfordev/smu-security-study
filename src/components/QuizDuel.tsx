"use client";
import {useEffect,useRef,useState} from "react";
import {studyRequest,type Account} from "@/lib/study-client";
import {roundCount,type DuelRoom} from "@/lib/quiz-duel";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";
import {Avatar} from "./Board";

export default function QuizDuel({user,onPractice}:{user:Account;onPractice:(id:string)=>void}) {
  const {questionById}=useCatalog();
  const [room,setRoom]=useState<DuelRoom|null>(null),[code,setCode]=useState("");
  const [rooms,setRooms]=useState<string[]>([]),[active,setActive]=useState("");
  const [error,setError]=useState(""),[busy,setBusy]=useState(false);
  const revision=useRef(0),locked=useRef(false),createId=useRef("");
  useEffect(()=>{
    function restore(){
      const params=new URLSearchParams(location.search);
      revision.current++;
      setActive(params.get("room")??"");
      setCode(params.get("join")??"");
      setRoom(null);
    }
    restore();
    window.addEventListener("popstate",restore);
    return ()=>window.removeEventListener("popstate",restore);
  },[]);
  const finished=room?.phase==="finished";
  useEffect(()=>{
    let alive=true,timer:ReturnType<typeof setTimeout>;
    async function refresh(){
      const rev=revision.current;
      try{
        if(active){
          const updated=await studyRequest<DuelRoom>("duel.state",{code:active});
          if(alive&&revision.current===rev){setRoom(updated);setError("");}
        }else{
          const list=await studyRequest<string[]>("duel.list");
          if(alive&&revision.current===rev)setRooms(list);
        }
      }catch(e){if(alive&&revision.current===rev)setError((e as Error).message);}
      if(alive&&active&&!finished)timer=setTimeout(refresh,1000);
    }
    void refresh();
    return ()=>{alive=false;clearTimeout(timer);};
  },[active,finished]);
  function select(id:string){
    revision.current++;
    setActive(id);setError("");
    const url=new URL(location.href);
    url.searchParams.delete("join");
    if(id)url.searchParams.set("room",id);else url.searchParams.delete("room");
    history.replaceState(null,"",url);
  }
  async function run(action:string,data:Record<string,unknown>){
    if(locked.current)return;
    const rev=++revision.current;
    locked.current=true;setBusy(true);setError("");
    try{
      const updated=await studyRequest<DuelRoom>(action,data);
      if(revision.current!==rev)return;
      select(updated.code);setRoom(updated);createId.current="";
    }catch(e){if(revision.current===rev)setError((e as Error).message);}
    finally{locked.current=false;setBusy(false);}
  }
  const q=room?.questionId?questionById.get(room.questionId):undefined;
  const host=room?.host.id===user.id;
  const last=room?.results[room.results.length-1];
  const winner=room&&room.guest?(room.scores[room.host.id]===room.scores[room.guest.id]?"무승부":room.scores[user.id]>room.scores[host?room.guest.id:room.host.id]?"승리":"패배"):"";
  return <>
    <header className="workspace-heading"><h1>퀴즈 대결</h1><p>친구와 같은 5문제를 동시에 풀어요. 문제마다 한 번만 답할 수 있고, 먼저 맞힌 사람이 1점을 가져가요.</p></header>
    {error&&<p role="alert" className="form-error">{error}</p>}
    {!active?<section className="duel-lobby" aria-label="대기실">
      <article className="panel duel-card duel-create"><span className="duel-card-icon" aria-hidden="true">⚔️</span><h2>새 대결 열기</h2><p>방을 만들면 초대 링크가 생겨요. 친구가 들어오면 시작할 수 있어요.</p>
        <button className="primary-button" disabled={busy} onClick={()=>{createId.current||=crypto.randomUUID();void run("duel.new",{requestId:createId.current});}}>방 만들기</button></article>
      <article className="panel duel-card"><span className="duel-card-icon" aria-hidden="true">🔑</span><h2>코드로 참가</h2><p>친구에게 받은 10자리 방 코드를 입력하세요.</p>
        <form className="duel-join" onSubmit={e=>{e.preventDefault();void run("duel.join",{code:code.trim()});}}><label>방 코드 <input value={code} maxLength={10} placeholder="ABCDE12345" autoComplete="off" spellCheck={false} onChange={e=>setCode(e.target.value.toUpperCase())}/></label><button className="primary-button" disabled={busy||code.trim().length!==10}>참가하기</button></form></article>
      {rooms.length>0&&<article className="panel duel-rooms"><h3>내 대결방</h3><div className="duel-room-chips">{rooms.map(id=><button key={id} onClick={()=>{setRoom(null);select(id);}}>{id}</button>)}</div></article>}
    </section>:<>
      <button className="link-button board-back" onClick={()=>{setRoom(null);select("");}}>대기실로 돌아가기</button>
      {!room?<p role="status">방에 연결하는 중…</p>:<section className="panel duel-room">
        <header><h2>{room.phase==="waiting"?"참가자 대기":room.phase==="finished"?"최종 결과":`라운드 ${room.index+1} / ${roundCount}`}</h2>
          <div className="duel-score" aria-label="점수">
            <div className={`duel-player${host?" me":""}`}><Avatar name={room.host.nickname} size={44}/><b>{room.host.nickname}{host&&<em> 나</em>}</b><strong>{room.scores[room.host.id]}</strong></div>
            <span className="duel-vs" aria-hidden="true">:</span>
            <div className={`duel-player${room.guest&&!host?" me":""}`}>{room.guest?<><Avatar name={room.guest.nickname} size={44}/><b>{room.guest.nickname}{!host&&<em> 나</em>}</b><strong>{room.scores[room.guest.id]}</strong></>:<><span className="avatar avatar-empty" style={{width:44,height:44}}>?</span><b>친구 대기 중</b><strong>–</strong></>}</div>
          </div>
          <ol className="duel-rounds" aria-label="라운드 진행">{Array.from({length:roundCount}).map((_,i)=>{const r=room.results[i];return <li key={i} className={r?(r.winner===user.id?"win":r.winner?"lose":"draw"):i===room.index&&room.phase!=="waiting"&&room.phase!=="finished"?"now":""} aria-label={`${i+1}라운드 ${r?(r.winner===user.id?"내 득점":r.winner?"상대 득점":"무득점"):"진행 전"}`}/>;})}</ol></header>
        {room.phase==="waiting"&&<><p className="duel-code">방 코드 <strong>{room.code}</strong></p><label className="duel-invite">초대 링크 <input readOnly value={location.origin+"/?"+new URLSearchParams({view:"퀴즈 대결",join:room.code})} onFocus={e=>e.target.select()}/></label>
          {host?<button className="primary-button" disabled={busy||!room.guest} onClick={()=>void run("duel.start",{code:active,index:0})}>대결 시작</button>:<p>방장이 시작하면 첫 문제가 열려요.</p>}</>}
        {room.phase==="playing"&&(q?<><div className="duel-timer"><span>남은 시간 {Math.max(0,Math.ceil((room.ends-room.serverNow)/1000))}초</span><span className="duel-timer-bar"><span style={{width:`${Math.max(0,Math.min(100,(room.ends-room.serverNow)*100/Math.max(1,room.ends-room.opens)))}%`}}/></span></div><h3 className="preserve-lines"><InlineText text={q.question}/></h3>
          <div className="duel-answers">{q.options.map(o=><button key={o.number} disabled={busy||!!room.choice} aria-pressed={room.choice===o.number} onClick={()=>void run("duel.answer",{code:active,index:room.index,choice:o.number})}><span className="duel-num">{o.number}</span><span><InlineText text={o.text}/></span></button>)}</div>
          {room.choice&&<p role="status">답안을 제출했어요. 상대의 답을 기다리는 중이에요.</p>}</>:<p role="status">잠시 후 문제가 열려요.</p>)}
        {room.phase==="review"&&last&&<><h3>{last.winner===user.id?"내가 먼저 맞혔어요!":last.winner?"상대가 먼저 맞혔어요":"이번 라운드는 무득점이에요"}</h3><p>정답 {last.feedback.answer}번 · <InlineText text={last.feedback.explanation}/></p>
          {host?<button className="primary-button" disabled={busy} onClick={()=>void run("duel.start",{code:active,index:room.index+1})}>다음 라운드</button>:<p>방장이 다음 라운드를 시작할 때까지 해설을 확인하세요.</p>}</>}
        {room.phase==="finished"&&<><h3 className="versus-result">{winner}</h3>{room.results.map((r,i)=><details key={r.questionId}><summary>{i+1}번 · {r.winner===user.id?"내 득점":r.winner?"상대 득점":"무득점"}</summary><p><InlineText text={questionById.get(r.questionId)?.question??r.questionId}/></p><p>내 답 {r.choices[user.id]??"미제출"} · 정답 {r.feedback.answer}번</p><p><InlineText text={r.feedback.explanation}/></p><button onClick={()=>onPractice(r.questionId)}>다시 풀기</button></details>)}</>}
      </section>}
    </>}
  </>;
}
