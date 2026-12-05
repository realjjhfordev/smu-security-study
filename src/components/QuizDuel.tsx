"use client";
import {useEffect,useRef,useState} from "react";
import {studyRequest,type Account} from "@/lib/study-client";
import {roundCount,type DuelRoom} from "@/lib/quiz-duel";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";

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
    <header className="workspace-heading"><p className="eyebrow">1:1 QUIZ</p><h1>퀴즈 대결</h1><p>두 사람이 같은 5문제를 풀어요. 한 문제에 한 번씩 답할 수 있고 먼저 정답을 맞히면 1점을 얻어요.</p></header>
    {error&&<p role="alert">{error}</p>}
    {!active?<section className="panel"><h2>대기실</h2><div className="actions">
      <button className="primary-button" disabled={busy} onClick={()=>{createId.current||=crypto.randomUUID();void run("duel.new",{requestId:createId.current});}}>방 만들기</button>
      <form onSubmit={e=>{e.preventDefault();void run("duel.join",{code:code.trim()});}}><label>방 코드 <input value={code} maxLength={10} onChange={e=>setCode(e.target.value.toUpperCase())}/></label> <button disabled={busy||code.trim().length!==10}>참가하기</button></form>
    </div>{rooms.length>0&&<><h3>내 대결방</h3><div className="actions">{rooms.map(id=><button key={id} onClick={()=>{setRoom(null);select(id);}}>{id}</button>)}</div></>}</section>:<>
      <button onClick={()=>{setRoom(null);select("");}}>← 대기실</button>
      {!room?<p role="status">방에 연결하는 중…</p>:<section className="panel duel-room">
        <header><h2>{room.phase==="waiting"?"참가자 대기":room.phase==="finished"?"최종 결과":`라운드 ${room.index+1} / ${roundCount}`}</h2>
          <div className="versus"><b>{room.host.nickname}{host?" (나)":""} · {room.scores[room.host.id]}점</b><span>VS</span><b>{room.guest?room.guest.nickname+(host?"":" (나)")+" · "+room.scores[room.guest.id]+"점":"친구 대기 중"}</b></div></header>
        {room.phase==="waiting"&&<><p>방 코드 <strong>{room.code}</strong></p><label>초대 링크 <input readOnly value={location.origin+"/?"+new URLSearchParams({view:"퀴즈 대결",join:room.code})} onFocus={e=>e.target.select()}/></label>
          {host?<button className="primary-button" disabled={busy||!room.guest} onClick={()=>void run("duel.start",{code:active,index:0})}>대결 시작</button>:<p>방장이 시작하면 첫 문제가 열려요.</p>}</>}
        {room.phase==="playing"&&(q?<><p>남은 시간 {Math.max(0,Math.ceil((room.ends-room.serverNow)/1000))}초</p><h3 className="preserve-lines"><InlineText text={q.question}/></h3>
          <div className="duel-answers">{q.options.map(o=><button key={o.number} disabled={busy||!!room.choice} aria-pressed={room.choice===o.number} onClick={()=>void run("duel.answer",{code:active,index:room.index,choice:o.number})}>{o.number}. <InlineText text={o.text}/></button>)}</div>
          {room.choice&&<p role="status">답안을 제출했어요. 상대의 답을 기다리는 중이에요.</p>}</>:<p role="status">잠시 후 문제가 열려요.</p>)}
        {room.phase==="review"&&last&&<><h3>{last.winner===user.id?"내가 먼저 맞혔어요!":last.winner?"상대가 먼저 맞혔어요":"이번 라운드는 무득점이에요"}</h3><p>정답 {last.feedback.answer}번 · <InlineText text={last.feedback.explanation}/></p>
          {host?<button className="primary-button" disabled={busy} onClick={()=>void run("duel.start",{code:active,index:room.index+1})}>다음 라운드</button>:<p>방장이 다음 라운드를 시작할 때까지 해설을 확인하세요.</p>}</>}
        {room.phase==="finished"&&<><h3 className="versus-result">{winner}</h3>{room.results.map((r,i)=><details key={r.questionId}><summary>{i+1}번 · {r.winner===user.id?"내 득점":r.winner?"상대 득점":"무득점"}</summary><p><InlineText text={questionById.get(r.questionId)?.question??r.questionId}/></p><p>내 답 {r.choices[user.id]??"미제출"} · 정답 {r.feedback.answer}번</p><p><InlineText text={r.feedback.explanation}/></p><button onClick={()=>onPractice(r.questionId)}>다시 풀기</button></details>)}</>}
      </section>}
    </>}
  </>;
}
