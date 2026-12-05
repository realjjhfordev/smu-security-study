"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import {tierFor,tiers,type XpDashboard} from "@/lib/study-xp";
import {badges as studyBadges} from "@/lib/progress";
import type {QuestionAttempt} from "@/lib/practice";
import type {Exam} from "@/lib/study-types";
import {useCatalog} from "./Catalog";
import {Avatar} from "./Board";

/* Tier colours: [shield top, shield bottom, text on light]. */
const tierColors:Record<string,[string,string,string]> = {
  "브론즈":["#E0A170","#9A5B2E","#8A4F25"],
  "실버":["#D9DEE8","#8790A6","#5E6785"],
  "골드":["#FFD873","#D39A1E","#9A6A00"],
  "플래티넘":["#8FE3D6","#239C8C","#13796C"],
  "다이아":["#A9BCFF","#4A63E8","#3149C9"],
};

/** Shield emblem for a tier: the security-themed signature used across the ranking UI. */
export function TierShield({tier,size=64}:{tier:string;size?:number}) {
  const [top,bottom]=tierColors[tier]??tierColors["브론즈"];
  const id=`shield-${tier}-${size}`;
  const level=Math.max(0,tiers.findIndex(t=>t.name===tier));
  return <svg className="tier-shield" width={size} height={size*1.12} viewBox="0 0 64 72" role="img" aria-label={`${tier} 티어`}>
    <defs><linearGradient id={id} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={top}/><stop offset="1" stopColor={bottom}/></linearGradient></defs>
    <path d="M32 3 7 12v19c0 18 11 31 25 38 14-7 25-20 25-38V12L32 3Z" fill={`url(#${id})`}/>
    <path d="M32 3 7 12v19c0 18 11 31 25 38 14-7 25-20 25-38V12L32 3Z" fill="none" stroke="#ffffff" strokeOpacity=".55" strokeWidth="2.5"/>
    <path d="M32 10 13 17v14c0 13 8 23 19 29V10Z" fill="#ffffff" opacity=".16"/>
    {Array.from({length:level+1}).map((_,i)=>{const x=32+(i-level/2)*9;return <path key={i} transform={`translate(${x} 36)`} d="M0-7 2 -2 7-2 3 1 5 6 0 3-5 6-3 1-7-2-2-2Z" fill="#fff"/>;})}
  </svg>;
}

type Medal = {key:string;icon:string;name:string;how:string;count:number;goal:number};

export default function XpPanel({attempts=[],completed=[]}:{attempts?:QuestionAttempt[];completed?:number[]}) {
  const {questions}=useCatalog();
  const [data,setData]=useState<XpDashboard|null>(null),[exams,setExams]=useState<Exam[]>([]);
  const [error,setError]=useState(""),[refresh,setRefresh]=useState(0),[all,setAll]=useState(false);
  useEffect(()=>{
    let active=true;
    setError("");
    studyRequest<XpDashboard>("xp.dashboard").then(value=>{if(active)setData(value);})
      .catch((e:Error)=>{if(active)setError(e.message);});
    studyRequest<Exam[]>("exam.list").then(value=>{if(active)setExams(value);}).catch(()=>{});
    return ()=>{active=false;};
  },[refresh]);

  if(!data)return <section className="panel league" aria-label="학습 랭킹">
    <h2>학습 랭킹</h2>
    {error?<p role="alert">{error} <button onClick={()=>setRefresh(n=>n+1)}>다시 시도</button></p>
      :<div className="skeleton-block" role="status" aria-label="랭킹을 불러오는 중"><span className="skeleton"/><span className="skeleton"/><span className="skeleton short"/></div>}
  </section>;

  const {current,next}=tierFor(data.total);
  const color=tierColors[current.name]??tierColors["브론즈"];
  const pct=next?Math.round((data.total-current.min)*100/(next.min-current.min)):100;
  const podium=[data.leaders[1],data.leaders[0],data.leaders[2]];
  const rest=data.leaders.slice(3);
  const meInList=data.leaders.some(r=>r.mine);
  const weekEnd=new Date(Date.parse(data.week+"T00:00:00Z")+6*86400000).toISOString().slice(5,10).replace("-","/");

  // Server achievements first, then study badges that measure something different (no duplicates).
  const medals:Medal[]=[
    ...data.achievements.map(b=>({key:"x-"+b.name,icon:({"첫 정답":"🎯","약점 극복":"💪","전 과목 한 바퀴":"🧭","백 문제 돌파":"💯"} as Record<string,string>)[b.name]??"🏅",name:b.name,how:b.description,count:b.count,goal:b.goal})),
    ...studyBadges(attempts,completed,exams,questions.length).filter(b=>!["first","q100"].includes(b.id))
      .map(b=>({key:b.id,icon:b.icon,name:b.name,how:b.how,count:b.progress![0],goal:b.progress![1]})),
  ];
  const earned=medals.filter(m=>m.count>=m.goal).length;
  const shown=all?medals:[...medals.filter(m=>m.count>=m.goal),...medals.filter(m=>m.count<m.goal).sort((a,b)=>b.count/b.goal-a.count/a.goal)].slice(0,6);

  return <section className="panel league" aria-label="학습 랭킹" style={{["--tier" as string]:color[1],["--tier-ink" as string]:color[2]}}>
    <div className="league-me">
      <TierShield tier={current.name} size={72}/>
      <div className="league-me-main">
        <p className="league-tier"><b>{current.name}</b><span>{data.total.toLocaleString("ko-KR")} XP</span></p>
        <div className="league-bar" role="progressbar" aria-label={next?`${next.name} 승급 진행도`:"최고 티어"} aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct}><span style={{width:`${pct}%`}}/></div>
        <p className="league-next">{next?<>{next.name}까지 <b>{(next.min-data.total).toLocaleString("ko-KR")} XP</b></>:"최고 티어에 도달했어요"}</p>
      </div>
      <dl className="league-week">
        <div><dt>이번 주</dt><dd>{data.weekly.toLocaleString("ko-KR")}<small> XP</small></dd></div>
        <div><dt>내 순위</dt><dd>{data.rank?<>{data.rank}<small>위</small></>:<small>기록 없음</small>}</dd></div>
      </dl>
    </div>

    <div className="league-board">
      <div className="league-board-head"><h3>주간 랭킹</h3><small>{data.week.slice(5).replace("-","/")} ~ {weekEnd} · 월요일에 새로 시작</small></div>
      {data.leaders.length===0?<div className="empty-state compact"><span aria-hidden="true">🏁</span><h3>이번 주 첫 주인공이 되어 보세요</h3><p>문제를 처음 맞히면 랭킹에 올라가요.</p></div>:<>
        <ol className="podium" aria-label="주간 1~3위">{podium.map((r,i)=>r?<li key={r.rank} className={`podium-${r.rank}${r.mine?" mine":""}`} style={{order:i}}>
          <span className="podium-crown" aria-hidden="true">{r.rank===1?"👑":""}</span>
          <Avatar name={r.nickname} size={r.rank===1?56:46}/>
          <b>{r.nickname}{r.mine&&<em> 나</em>}</b>
          <small>{r.xp.toLocaleString("ko-KR")} XP</small>
          <span className="podium-step"><span>{r.rank}</span></span>
        </li>:<li key={"empty"+i} className="podium-empty" style={{order:i}} aria-hidden="true"><span className="podium-step"><span/></span></li>)}</ol>
        {rest.length>0&&<ol className="league-list" start={4}>{rest.map(r=><li key={r.rank} className={r.mine?"mine":""}>
          <span className="league-rank">{r.rank}</span><Avatar name={r.nickname} size={30}/><b>{r.nickname}{r.mine&&<em> 나</em>}</b><span className="league-xp">{r.xp.toLocaleString("ko-KR")} XP</span>
        </li>)}</ol>}
        {!meInList&&<p className="league-mine-row">{data.rank?<>지금 <b>{data.rank}위</b> · {data.gap!==null&&data.gap>0?<>한 단계 위까지 <b>{data.gap} XP</b></>:"순위를 지키고 있어요"}</>:"이번 주 첫 정답으로 랭킹에 올라 보세요."}</p>}
      </>}
    </div>

    <div className="league-medals">
      <div className="league-board-head"><h3>도전과제 <small>{earned} / {medals.length}</small></h3><button className="link-button" onClick={()=>setAll(v=>!v)} aria-expanded={all}>{all?"접기":"모두 보기"}</button></div>
      <ul className="medal-grid">{shown.map(m=>{const done=m.count>=m.goal;const deg=Math.round(Math.min(1,m.count/m.goal)*360);return <li key={m.key} className={done?"earned":"locked"} title={m.how}>
        <span className="medal" style={{["--deg" as string]:`${deg}deg`}}><span aria-hidden="true">{m.icon}</span></span>
        <b>{m.name}</b><small>{done?"달성":`${m.count} / ${m.goal}`}</small>
      </li>;})}</ul>
    </div>
    <p className="league-rule">XP는 일반 문제를 처음 맞히면 +10, 전에 틀리거나 헷갈린 문제를 다른 날 맞히면 +5예요. 문제마다 한 번씩만 받아요.</p>
  </section>;
}
