"use client";
import {useEffect,useMemo,useRef,useState} from "react";
import {curriculum,sections} from "@/content/curriculum";
import {glossary} from "@/content/glossary";
import {findSections} from "@/lib/lesson-search";
import {dailyQuestions,daysUntil,koreaDate,streak} from "@/lib/daily";
import {practiceStats,type QuestionAttempt} from "@/lib/practice";
import {studyRequest} from "@/lib/study-client";
import type {Exam,PlanState} from "@/lib/study-types";
import {useCatalog} from "./Catalog";
import {badges,levelOf,totalXp,xpRules} from "@/lib/progress";
import InlineText from "./InlineText";

/* ---------- Dashboard: D-day, streak, today's questions ---------- */
export function DailyPanel({userId,attempts,onQuestion,onPlanner}:{userId:string;attempts:QuestionAttempt[];onQuestion:(id:string)=>void;onPlanner:()=>void}) {
  const {questions,questionById}=useCatalog();
  const [exam,setExam]=useState<string|null|undefined>(undefined);
  useEffect(()=>{
    let active=true;
    studyRequest<PlanState|null>("plan.get").then(plan=>{if(active)setExam(plan?.config.exam||null);}).catch(()=>{if(active)setExam(null);});
    return ()=>{active=false;};
  },[]);
  const today=koreaDate();
  const run=streak(attempts,today);
  const picks=useMemo(()=>{
    const beforeToday=attempts.filter(attempt=>koreaDate(attempt.date)<today);
    return dailyQuestions(questions.map(q=>q.id),beforeToday,practiceStats(beforeToday).weak,userId+":"+today);
  },[userId,today,questions,attempts]);
  const solvedToday=new Set(attempts.filter(a=>koreaDate(a.date)===today).map(a=>a.questionId));
  const left=exam?daysUntil(exam,today):null;
  return <section className="daily-panel" aria-label="오늘의 학습">
    <article className="daily-card">
      <small>시험까지</small>
      {exam===undefined?<strong>…</strong>:left!==null&&left>=0?<strong className="dday">{left===0?"D-DAY":`D-${left}`}</strong>:<button className="link-button" onClick={onPlanner}>시험일 설정하기 →</button>}
      {exam&&left!==null&&left>=0&&<span>{exam.replace(/-/g,". ")}.</span>}
    </article>
    <article className="daily-card">
      <small>연속 학습</small>
      <strong className="streak">{run.count>0?"🔥":"🌱"} {run.count}<em>일</em></strong>
      <span>{run.today?"오늘도 완료했어요!":run.count?"오늘 한 문제만 풀면 이어져요":"오늘 첫 문제로 시작해 보세요"}{run.best>1?` · 최고 ${run.best}일`:""}</span>
    </article>
    <article className="daily-card daily-questions">
      <small>오늘의 문제 · {picks.filter(id=>solvedToday.has(id)).length}/{picks.length}</small>
      <ol>{picks.map(id=>{const q=questionById.get(id)!;return <li key={id}><button onClick={()=>onQuestion(id)} className={solvedToday.has(id)?"done":""}><span className="pill">{id}</span>{q.question.replace(/\s+/g," ").slice(0,48)}{q.question.length>48?"…":""}{solvedToday.has(id)&&<b aria-label="완료"> ✓</b>}</button></li>;})}</ol>
    </article>
  </section>;
}

/* ---------- Review: accuracy heatmap by section ---------- */
export function WeaknessMap({first,onConcept}:{first:QuestionAttempt[];onConcept:(id:number)=>void}) {
  const {questionById}=useCatalog();
  const stats=new Map<number,{correct:number;total:number}>();
  for(const a of first){
    const section=questionById.get(a.questionId)?.sectionId; if(!section)continue;
    const row=stats.get(section)??{correct:0,total:0}; row.total++; row.correct+=Number(a.correct); stats.set(section,row);
  }
  const tone=(row?:{correct:number;total:number})=>!row?"none":row.correct/row.total>=.8?"good":row.correct/row.total>=.6?"ok":row.correct/row.total>=.4?"weak":"bad";
  const worst=[...stats.entries()].filter(([,r])=>r.total>=3).sort((a,b)=>a[1].correct/a[1].total-b[1].correct/b[1].total).slice(0,3);
  return <article className="panel">
    <h2>단원별 약점 지도</h2>
    <p>칸 하나가 SECTION 하나예요. 색이 붉을수록 첫 풀이 정답률이 낮아요. 누르면 개념학습으로 이동해요.</p>
    <div className="heatmap">{curriculum.map(p=><div className="heatmap-row" key={p.id}><span className="heatmap-part">PART {p.id}</span><div className="heatmap-cells">{sections.filter(s=>s.part===p.id).map(s=>{
      const row=stats.get(s.id);
      return <button key={s.id} className={`heat heat-${tone(row)}`} onClick={()=>onConcept(s.id)} title={`SECTION ${s.id}. ${s.title}\n${row?`${Math.round(row.correct*100/row.total)}% · ${row.total}문제`:"아직 풀지 않음"}`} aria-label={`SECTION ${s.id} ${s.title} ${row?`정답률 ${Math.round(row.correct*100/row.total)}%`:"미학습"}`}>{s.id}</button>;
    })}</div></div>)}</div>
    <div className="heatmap-legend" aria-hidden="true"><span className="heat heat-bad"/>40% 미만<span className="heat heat-weak"/>40~59%<span className="heat heat-ok"/>60~79%<span className="heat heat-good"/>80% 이상<span className="heat heat-none"/>미학습</div>
    {worst.length>0&&<p className="heatmap-tip">가장 보완이 필요한 단원: {worst.map(([id,r])=><button key={id} className="link-button" onClick={()=>onConcept(id)}>{sections[id-1].title} ({Math.round(r.correct*100/r.total)}%)</button>)}</p>}
  </article>;
}

/* ---------- Review: bookmarks ---------- */
export function BookmarkList({bookmarks,onQuestion,onToggle}:{bookmarks:string[];onQuestion:(id:string)=>void;onToggle:(id:string,on:boolean)=>void}) {
  const {questionById}=useCatalog();
  return <article className="panel"><h2>★ 북마크한 문제 <small>{bookmarks.length}개</small></h2>
    {bookmarks.length?bookmarks.slice().sort().map(id=>{const q=questionById.get(id);return q&&<div className="list-row" key={id}><span>{id} · {q.question.replace(/\s+/g," ").slice(0,90)}</span><span className="row-actions"><button onClick={()=>onQuestion(id)}>풀기</button><button onClick={()=>onToggle(id,false)} aria-label={`${id} 북마크 해제`}>☆ 해제</button></span></div>;})
      :<p className="empty">문제 화면의 ☆ 버튼으로 다시 보고 싶은 문제를 모아 보세요.</p>}
  </article>;
}

/* ---------- Review: printable wrong-answer notebook ---------- */
type Note = {id:string;section:number;sectionTitle:string;question:string;options:{number:number;text:string}[];answer:number;explanation:string;choice:number;correct:boolean;confidence:string;bookmarked:boolean};
export function ReviewNotes({nickname}:{nickname:string}) {
  const [notes,setNotes]=useState<Note[]|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState("");
  const printing=useRef(false);
  useEffect(()=>{
    if(notes&&printing.current){printing.current=false;requestAnimationFrame(()=>window.print());}
  },[notes]);
  async function load(print:boolean){
    setBusy(true);setError("");
    try{printing.current=print;setNotes(await studyRequest<Note[]>("notes"));}
    catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }
  return <article className="panel review-notes">
    <h2>오답노트</h2>
    <p>틀렸거나 확신이 없었던 문제, 북마크한 문제를 정답·해설과 함께 모았어요. 인쇄 창에서 "PDF로 저장"을 고르면 파일로 받을 수 있어요.</p>
    <div className="actions"><button className="primary-button" disabled={busy} onClick={()=>load(true)}>{busy?"준비 중…":"🖨 인쇄 / PDF 저장"}</button><button disabled={busy} onClick={()=>load(false)}>화면에서 보기</button></div>
    {error&&<p role="alert">{error}</p>}
    {notes&&<div className="notes-sheet">
      <header className="notes-header"><h2>정보보안기사 오답노트</h2><p>{nickname} · {koreaDate()} · {notes.length}문항</p></header>
      {notes.length===0?<p className="empty">아직 모을 문제가 없어요. 문제를 풀면 오답과 헷갈린 문제가 여기 쌓여요.</p>:notes.map(n=><section className="note" key={n.id}>
        <p className="note-meta"><b>{n.id}</b> · SECTION {String(n.section).padStart(2,"0")} {n.sectionTitle} · {n.correct?"정답":"오답"} · {n.confidence}{n.bookmarked?" · ★":""}</p>
        <h3 className="preserve-lines"><InlineText text={n.question}/></h3>
        <ol className="note-options">{n.options.map(o=><li key={o.number} className={o.number===n.answer?"answer":o.number===n.choice?"mine":""}><InlineText text={o.text}/>{o.number===n.answer&&" ✓ 정답"}{o.number===n.choice&&o.number!==n.answer&&" ✗ 내 답"}</li>)}</ol>
        <p className="note-explanation preserve-lines"><b>해설</b> <InlineText text={n.explanation}/></p>
      </section>)}
    </div>}
  </article>;
}

/* ---------- Question card: report an error ---------- */
const reasons=["정답 오류","해설 오류","오타·표현","보기 중복","기타"];
export function ReportButton({questionId}:{questionId:string}) {
  const [open,setOpen]=useState(false),[reason,setReason]=useState(reasons[0]),[body,setBody]=useState(""),[state,setState]=useState<"idle"|"busy"|"done">("idle"),[error,setError]=useState("");
  async function send(){
    setState("busy");setError("");
    try{await studyRequest("report.new",{questionId,reason,body});setState("done");}
    catch(e){setError((e as Error).message);setState("idle");}
  }
  if(!open)return <button className="link-button report-button" onClick={()=>setOpen(true)}>⚑ 문제 오류 신고</button>;
  return <div className="report-box" role="group" aria-label="문제 오류 신고">
    {state==="done"?<p role="status">신고해 주셔서 고마워요. 운영진이 확인할게요.</p>:<>
      <label>어떤 문제가 있나요?<select value={reason} onChange={e=>setReason(e.target.value)}>{reasons.map(r=><option key={r}>{r}</option>)}</select></label>
      <label>자세한 내용 (선택)<textarea value={body} maxLength={1000} onChange={e=>setBody(e.target.value)} placeholder="예: 2번 보기도 정답이 될 수 있어요. 근거: …"/></label>
      {error&&<p role="alert">{error}</p>}
      <div className="actions"><button className="primary-button" disabled={state==="busy"} onClick={send}>신고 보내기</button><button onClick={()=>setOpen(false)}>취소</button></div>
    </>}
  </div>;
}

/* ---------- Global search (Ctrl/⌘+K) ---------- */
type Hit = {kind:"단원"|"문제"|"용어";key:string;title:string;detail:string;run:()=>void};
export function CommandPalette({onSection,onQuestion}:{onSection:(id:number)=>void;onQuestion:(id:string)=>void}) {
  const {questions}=useCatalog();
  const [open,setOpen]=useState(false),[query,setQuery]=useState(""),[index,setIndex]=useState(0),[term,setTerm]=useState<typeof glossary[number]|null>(null);
  const input=useRef<HTMLInputElement>(null);
  useEffect(()=>{
    const onKey=(e:KeyboardEvent)=>{
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();setOpen(o=>!o);}
      else if(e.key==="Escape")setOpen(false);
    };
    const onOpen=()=>setOpen(true);
    window.addEventListener("keydown",onKey);window.addEventListener("open-search",onOpen);
    return ()=>{window.removeEventListener("keydown",onKey);window.removeEventListener("open-search",onOpen);};
  },[]);
  useEffect(()=>{if(open){setQuery("");setIndex(0);setTerm(null);requestAnimationFrame(()=>input.current?.focus());}},[open]);
  const q=query.normalize("NFKC").trim().toLowerCase();
  const hits:Hit[]=useMemo(()=>{
    if(!q)return [];
    const close=()=>setOpen(false);
    const number=/^q?\s*(\d{1,3})\s*번?$/.exec(q);
    const rank=(t:typeof glossary[number])=>t.term.toLowerCase()===q?0:t.term.toLowerCase().startsWith(q)?1:`${t.term} ${t.full??""}`.toLowerCase().includes(q)?2:3;
    const terms=glossary.filter(t=>`${t.term} ${t.full??""} ${t.meaning}`.toLowerCase().includes(q)).sort((x,y)=>rank(x)-rank(y)).slice(0,5)
      .map<Hit>(t=>({kind:"용어",key:"t"+t.term,title:t.term,detail:t.full??t.meaning,run:()=>setTerm(t)}));
    const found=findSections(query,0).slice(0,5).map<Hit>(s=>({kind:"단원",key:"s"+s.id,title:`SECTION ${String(s.id).padStart(2,"0")}. ${s.title}`,detail:curriculum.find(p=>p.id===s.part)?.title??"",run:()=>{close();onSection(s.id);}}));
    const qs=(number?questions.filter(x=>x.id===`Q${number[1].padStart(3,"0")}`):questions.filter(x=>`${x.id} ${x.question}`.toLowerCase().includes(q))).slice(0,6)
      .map<Hit>(x=>({kind:"문제",key:"q"+x.id,title:`${x.id} · ${x.question.replace(/\s+/g," ").slice(0,70)}`,detail:x.sectionTitle,run:()=>{close();onQuestion(x.id);}}));
    return [...terms,...found,...qs];
  },[q,query,questions,onSection,onQuestion]);
  if(!open)return null;
  return <div className="palette-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setOpen(false);}}>
    <div className="palette" role="dialog" aria-modal="true" aria-label="통합 검색">
      <input ref={input} value={query} placeholder="단원, 문제 번호·내용, 보안 용어 검색 (예: XSS, 42번, 포렌식)" aria-label="검색어"
        onChange={e=>{setQuery(e.target.value);setIndex(0);setTerm(null);}}
        onKeyDown={e=>{
          if(e.key==="ArrowDown"){e.preventDefault();setIndex(i=>Math.min(i+1,hits.length-1));}
          if(e.key==="ArrowUp"){e.preventDefault();setIndex(i=>Math.max(i-1,0));}
          if(e.key==="Enter"&&hits[index]){e.preventDefault();hits[index].run();}
        }}/>
      {term?<div className="palette-term"><h3>{term.term}</h3>{term.full&&<p className="palette-full">{term.full}</p>}<p>{term.meaning}</p>{term.section&&<button onClick={()=>{setOpen(false);onSection(term.section!);}}>관련 단원 보기 →</button>}<button className="link-button" onClick={()=>setTerm(null)}>← 결과로 돌아가기</button></div>
      :<ul className="palette-results" role="listbox">{hits.map((h,i)=><li key={h.key} role="option" aria-selected={i===index}><button className={i===index?"active":""} onMouseEnter={()=>setIndex(i)} onClick={h.run}><span className={`palette-kind kind-${h.kind}`}>{h.kind}</span><span className="palette-title">{h.title}</span><small>{h.detail}</small></button></li>)}
        {q&&!hits.length&&<li className="empty">검색 결과가 없어요.</li>}
        {!q&&<li className="palette-hint">↑↓로 이동, Enter로 열기, Esc로 닫기</li>}</ul>}
    </div>
  </div>;
}

/* ---------- Dashboard: XP, level and badges (owner only, derived from existing records) ---------- */
export function GrowthPanel({attempts,completed}:{attempts:QuestionAttempt[];completed:number[]}) {
  const {questions}=useCatalog();
  const [exams,setExams]=useState<Exam[]>([]),[all,setAll]=useState(false);
  useEffect(()=>{
    let active=true;
    studyRequest<Exam[]>("exam.list").then(value=>{if(active)setExams(value);}).catch(()=>{});
    return ()=>{active=false;};
  },[]);
  const xp=totalXp(attempts,completed,exams), lv=levelOf(xp);
  const list=badges(attempts,completed,exams,questions.length), earned=list.filter(b=>b.earned);
  const next=list.filter(b=>!b.earned&&b.progress).sort((a,b)=>b.progress![0]/b.progress![1]-a.progress![0]/a.progress![1])[0];
  const shown=all?list:[...earned.slice(-5),...(next?[next]:[])];
  return <section className="panel growth-panel" aria-label="나의 성장">
    <div className="growth-level">
      <span className="level-badge" aria-hidden="true">Lv.{lv.level}</span>
      <div className="growth-main">
        <p><b>{lv.title}</b> <small>총 {xp.toLocaleString("ko-KR")} XP</small></p>
        <div className="xp-bar" role="progressbar" aria-label={`다음 레벨까지 ${lv.toNext} XP`} aria-valuemin={0} aria-valuemax={lv.span} aria-valuenow={lv.into}><span style={{width:`${lv.into*100/lv.span}%`}}/></div>
        <small>Lv.{lv.level+1}까지 {lv.toNext.toLocaleString("ko-KR")} XP · 새 문제 +{xpRules.firstSolve} · 첫 정답 +{xpRules.firstCorrect} · 단원 완료 +{xpRules.section} · 모의고사 제출 +{xpRules.mock}</small>
      </div>
    </div>
    <div className="badge-head"><h3>배지 <small>{earned.length} / {list.length}</small></h3><button className="link-button" onClick={()=>setAll(v=>!v)} aria-expanded={all}>{all?"접기":"전체 보기"}</button></div>
    {shown.length===0?<p className="empty-inline">문제를 하나 풀면 첫 배지를 받아요.</p>:
    <ul className="badge-grid">{shown.map(b=><li key={b.id} className={b.earned?"earned":"locked"} title={b.how}>
      <span className="badge-icon" aria-hidden="true">{b.icon}</span><b>{b.name}</b>
      <small>{b.earned?"획득":`${b.progress![0]} / ${b.progress![1]}`}</small>
      {!b.earned&&<span className="badge-progress"><span style={{width:`${b.progress![0]*100/b.progress![1]}%`}}/></span>}
    </li>)}</ul>}
  </section>;
}
