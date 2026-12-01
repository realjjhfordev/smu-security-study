"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";

type Day = {date:string;attempts:number;users:number;signups:number};
type Stats = {accounts:number;totalAttempts:number;activeUsers:number;today:{attempts:number;users:number;signups:number};days:Day[];openReports:number;posts:number;exams:number;hardest:{id:string;question:string;accuracy:number;total:number}[]};
type Report = {id:string;questionId:string;question:string;reason:string;body:string;author:string;date:string;status:"open"|"resolved";note?:string};

function Bars({days,field,label}:{days:Day[];field:"attempts"|"users"|"signups";label:string}) {
  const max=Math.max(1,...days.map(d=>d[field]));
  return <figure className="admin-chart" aria-label={label}>
    <figcaption>{label} <small>최근 14일</small></figcaption>
    <div className="admin-bars">{days.map(d=><div key={d.date} className="admin-bar" title={`${d.date} · ${d[field]}`}>
      <span className="admin-bar-value">{d[field]||""}</span>
      <span className="admin-bar-fill" style={{height:`${d[field]/max*100}%`}}/>
      <small>{d.date.slice(8)}</small>
    </div>)}</div>
  </figure>;
}

export default function AdminPanel({onQuestion}:{onQuestion:(id:string)=>void}) {
  const [stats,setStats]=useState<Stats|null>(null),[reports,setReports]=useState<Report[]>([]),[filter,setFilter]=useState<"open"|"resolved"|"all">("open"),[error,setError]=useState("");
  const [busy,setBusy]=useState(false);
  async function load() {
    setError("");setBusy(true);
    try {
      const [summary,rows]=await Promise.all([studyRequest<Stats>("admin.stats"),studyRequest<Report[]>("admin.reports")]);
      setStats(summary);setReports(rows);
    } catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  useEffect(()=>{void load();},[]);
  async function update(report:Report,status:Report["status"]){
    if(busy)return;
    const note=status==="resolved"?window.prompt("처리 메모 (선택)",report.note??""):report.note;
    if(note===null)return;
    setError("");setBusy(true);
    try {
      await studyRequest("admin.report",{id:report.id,status,note});
      await load();
    } catch(e){setError((e as Error).message);setBusy(false);}
  }
  const shown=reports.filter(r=>filter==="all"||r.status===filter);
  return <>
    <header className="workspace-heading"><p className="eyebrow">ADMIN</p><h1>운영 대시보드</h1><p>가입자와 학습 활동, 문제 오류 신고를 한눈에 확인해요. <button className="link-button" disabled={busy} onClick={()=>void load()}>새로고침</button></p></header>
    {error&&<p role="alert">{error}</p>}
    {!stats?<div className="stat-grid">{[0,1,2,3].map(i=><article key={i}><span className="skeleton"/><span className="skeleton skeleton-stat"/></article>)}</div>:<>
      <div className="stat-grid">
        <article><small>전체 가입자</small><strong>{stats.accounts}<em> 명</em></strong><small>오늘 +{stats.today.signups}</small></article>
        <article><small>오늘 푼 문제</small><strong>{stats.today.attempts}<em> 회</em></strong><small>오늘 학습자 {stats.today.users}명</small></article>
        <article><small>누적 풀이</small><strong>{stats.totalAttempts}<em> 회</em></strong><small>학습한 사람 {stats.activeUsers}명</small></article>
        <article><small>처리 대기 신고</small><strong className={stats.openReports?"admin-alert":""}>{stats.openReports}<em> 건</em></strong><small>게시글 {stats.posts} · 모의고사 {stats.exams}</small></article>
      </div>
      <div className="two-col admin-charts">
        <article className="panel"><Bars days={stats.days} field="attempts" label="일별 풀이 수"/></article>
        <article className="panel"><Bars days={stats.days} field="users" label="일별 학습자 수"/></article>
      </div>
      <article className="panel"><h2>정답률이 낮은 문제 <small>3회 이상 풀린 문제 기준</small></h2>
        {stats.hardest.length?<table className="admin-table"><thead><tr><th>문제</th><th>정답률</th><th>풀이</th><th/></tr></thead><tbody>{stats.hardest.map(h=><tr key={h.id}><td><b>{h.id}</b> {h.question.replace(/\s+/g," ").slice(0,70)}</td><td><span className={h.accuracy<40?"admin-alert":""}>{h.accuracy}%</span></td><td>{h.total}회</td><td><button onClick={()=>onQuestion(h.id)}>보기</button></td></tr>)}</tbody></table>
          :<p className="empty">아직 데이터가 부족해요.</p>}
        <p className="admin-hint">정답률이 유독 낮은 문제는 문제 자체에 오류가 있는지 확인해 보세요.</p>
      </article>
    </>}
    <article className="panel"><h2>문제 오류 신고</h2>
      <div className="actions" role="group" aria-label="신고 상태 필터">{([["open","처리 대기"],["resolved","처리 완료"],["all","전체"]] as const).map(([k,l])=><button key={k} aria-pressed={filter===k} className={filter===k?"active-chip":""} onClick={()=>setFilter(k)}>{l} {k==="all"?reports.length:reports.filter(r=>r.status===k).length}</button>)}</div>
      {shown.length?shown.map(r=><div className="admin-report" key={r.id}>
        <div className="admin-report-head"><span className={`pill ${r.status==="open"?"pill-alert":""}`}>{r.reason}</span><b>{r.questionId}</b><small>{r.author} · {new Date(r.date).toLocaleString("ko-KR")}</small></div>
        <p className="admin-report-question">{r.question.replace(/\s+/g," ").slice(0,120)}</p>
        {r.body&&<p className="preserve-lines">“{r.body}”</p>}
        {r.note&&<p className="admin-note">처리 메모: {r.note}</p>}
        <div className="row-actions"><button onClick={()=>onQuestion(r.questionId)}>문제 보기</button>{r.status==="open"?<button className="primary-button" disabled={busy} onClick={()=>void update(r,"resolved")}>처리 완료</button>:<button disabled={busy} onClick={()=>void update(r,"open")}>다시 열기</button>}</div>
      </div>):<p className="empty">{filter==="open"?"처리할 신고가 없어요. 🎉":"신고가 없어요."}</p>}
    </article>
  </>;
}
