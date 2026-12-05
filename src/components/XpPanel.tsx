"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import {tierFor,type XpDashboard} from "@/lib/study-xp";

export default function XpPanel() {
  const [data,setData]=useState<XpDashboard|null>(null);
  const [error,setError]=useState("");
  const [refresh,setRefresh]=useState(0);
  useEffect(()=>{
    let active=true;
    setError("");
    studyRequest<XpDashboard>("xp.dashboard").then(value=>{if(active)setData(value);})
      .catch((e:Error)=>{if(active)setError(e.message);});
    return ()=>{active=false;};
  },[refresh]);
  if(!data)return <section className="panel"><h2>학습 랭킹</h2>{error?<p role="alert">{error} <button onClick={()=>setRefresh(n=>n+1)}>다시 시도</button></p>:<p role="status">랭킹을 불러오는 중…</p>}</section>;
  const {current,next}=tierFor(data.total);
  return <section className="panel xp-panel" aria-label="학습 랭킹">
    <header><h2>학습 랭킹</h2><span className="pill xp-tier" data-tier={current.name}>{current.name} · {data.total.toLocaleString()} XP</span></header>
    {next?<><p>{next.name}까지 <b>{(next.min-data.total).toLocaleString()} XP</b></p>
      <progress aria-label={next.name+" 승급 진행도"} value={data.total-current.min} max={next.min-current.min}/></>:<p>최고 티어에 도달했어요.</p>}
    <details open><summary>주간 랭킹 · {data.week} 시작</summary>
      <p>내 기록 <b>{data.weekly} XP</b>{data.rank&&` · ${data.rank}위`}{data.gap!==null&&` · 바로 위 점수까지 ${data.gap} XP`}</p>
      {data.leaders.length?<ol aria-label="주간 상위 10명">{data.leaders.map((r,i)=><li key={i}><span>{r.rank}위</span> <b>{r.nickname}{r.mine?" (나)":""}</b> <span>{r.xp} XP</span></li>)}</ol>:<p>이번 주 첫 정답으로 랭킹에 올라보세요.</p>}
    </details>
    <details><summary>도전과제 · {data.achievements.filter(b=>b.count===b.goal).length}/{data.achievements.length} 달성</summary>
      <ul>{data.achievements.map(b=><li key={b.name}><div><b>{b.name}</b><small>{b.description}</small></div><span>{b.count===b.goal?"✓ 달성":b.count+" / "+b.goal}</span></li>)}</ul>
    </details>
    <small>일반 문제 첫 정답 +10 XP · 이전에 틀리거나 헷갈렸던 문제를 다른 날 맞히면 +5 XP. 각각 문제당 한 번 지급해요. 주간 순위는 한국 시간 월요일에 새로 시작해요.</small>
  </section>;
}
