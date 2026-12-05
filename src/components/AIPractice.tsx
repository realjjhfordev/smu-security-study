"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import type {AIResult} from "@/lib/study-types";
import type {QuestionAttempt} from "@/lib/practice";
import {useCatalog} from "./Catalog";

type Level = "easier"|"same"|"harder";
const levels:Level[] = ["easier","same","harder"];
const levelInfo:Record<Level,{label:string;hint:string;tag:string}> = {
  easier:{label:"더 쉽게",hint:"핵심 개념 하나를 확인",tag:"쉬움"},
  same:{label:"비슷하게",hint:"같은 수준으로 다시",tag:"비슷함"},
  harder:{label:"더 어렵게",hint:"사례·비교로 응용",tag:"어려움"},
};

type Props = {attemptId:string; attempts?:QuestionAttempt[]; onQuestion?:(id:string)=>void; attempt?:QuestionAttempt};

function QuizCard({item,busy,onGrade}:{item:AIResult;busy:boolean;onGrade:(choice:number)=>void}) {
  const [choice,setChoice]=useState<number>(item.graded?.choice??0);
  const graded=item.graded;
  return <div className="ai-quiz">
    <p className="ai-quiz-question preserve-lines">{item.question}</p>
    <div className="ai-options">{item.options?.map((option,i)=>{
      const n=i+1, state=graded?(n===graded.answer?" is-answer":n===graded.choice?" is-wrong":""):"";
      return <label key={i} className={`answer-option${choice===n?" chosen":""}${state}`}><input type="radio" name={item.id} disabled={busy||!!graded} checked={choice===n} onChange={()=>setChoice(n)}/><span>{n}</span><span className="option-text">{option}</span></label>;
    })}</div>
    {graded?<div className={`ai-verdict ${graded.choice===graded.answer?"ok":"no"}`} role="status"><b>{graded.choice===graded.answer?"정답이에요 🎉":`아쉬워요 · 정답은 ${graded.answer}번`}</b><p className="preserve-lines">{graded.explanation}</p></div>
      :<button className="primary-button" disabled={busy||!choice} onClick={()=>onGrade(choice)}>채점하기</button>}
  </div>;
}

export default function AIPractice({attemptId,attempts=[],onQuestion,attempt}:Props) {
  const {questionById}=useCatalog();
  const [records,setRecords]=useState<AIResult[]|null>(null);
  const [busy,setBusy]=useState<""|"explain"|"question"|"grade">(""),[error,setError]=useState("");
  const [quota,setQuota]=useState<{used:number;limit:number}|null>(null);
  const [loadError,setLoadError]=useState(""),[reload,setReload]=useState(0);
  const [filter,setFilter]=useState<"all"|"explain"|"question">("all");
  useEffect(()=>{
    let active=true;
    setLoadError("");setRecords(null);
    async function load(){
      try{
        if(attemptId){
          const items=await studyRequest<AIResult[]>("ai.list",{attemptId});
          if(active)setRecords(items);
        }else{
          const history=await studyRequest<{records:AIResult[];used:number;limit:number}>("ai.history");
          if(active){setRecords(history.records);setQuota({used:history.used,limit:history.limit});}
        }
      }catch(e){if(active)setLoadError((e as Error).message);}
    }
    void load();
    return ()=>{active=false;};
  },[attemptId,reload]);
  async function perform(action:string,data:Record<string,unknown>,mode:typeof busy) {
    setBusy(mode);setError("");
    try {
      const item=await studyRequest<AIResult>(action,data);
      setRecords(old=>[...(old??[]).filter(r=>r.id!==item.id),item]);
    } catch(e){setError((e as Error).message);}
    finally{setBusy("");}
  }
  const retry=loadError&&<p role="alert" className="form-error">{loadError} <button onClick={()=>setReload(n=>n+1)}>다시 불러오기</button></p>;
  const list=records??[];
  const attemptOf=new Map(attempts.map(a=>[a.id,a]));

  // Embedded under a graded question: two actions and this attempt's results.
  if(attemptId){
    const shown=list.filter(record=>record.attemptId===attemptId);
    const has=(kind:string)=>shown.some(r=>r.kind===kind);
    const made=(level:Level)=>shown.some(r=>r.kind==="question"&&(r.difficulty??"same")===level);
    const suggested:Level=!attempt?"same":!attempt.correct?"easier":attempt.confidence==="확실해요"?"harder":"same";
    const quizzes=shown.filter(r=>r.kind==="question").sort((a,b)=>levels.indexOf(a.difficulty??"same")-levels.indexOf(b.difficulty??"same"));
    return <section className="ai-inline">
      <div className="ai-inline-head"><span className="ai-badge">✨ AI 튜터</span><small>내 답을 바탕으로 더 설명하거나, 난이도를 골라 같은 개념의 새 문제를 만들어요.</small></div>
      <div className="actions">
        <button disabled={!records||!!busy||has("explain")} onClick={()=>void perform("ai.generate",{attemptId,kind:"explain"},"explain")}>{busy==="explain"?"해설 작성 중…":has("explain")?"추가 해설 ✓":"💡 추가 해설"}</button>
      </div>
      <div className="ai-levels" role="group" aria-label="보완문제 난이도">
        <span className="ai-levels-label">📝 보완문제 만들기</span>
        {levels.map(level=><button key={level} className={`ai-level ai-level-${level}${made(level)?" made":level===suggested?" suggested":""}`} disabled={!records||!!busy||made(level)} onClick={()=>void perform("ai.generate",{attemptId,kind:"question",difficulty:level},"question")} aria-describedby={level===suggested?"ai-level-hint":undefined}>
          <b>{levelInfo[level].label}{made(level)&&" ✓"}</b><small>{levelInfo[level].hint}</small>
        </button>)}
        <p id="ai-level-hint" className="ai-level-hint">{!attempt?"난이도를 골라 보세요.":!attempt.correct?"틀린 문제라 개념을 다지는 쉬운 문제부터 추천해요.":attempt.confidence==="확실해요"?"확실하게 맞혔으니 더 어려운 문제에 도전해 보세요.":"헷갈렸다면 비슷한 수준으로 한 번 더 확인해 보세요."} 문제 하나마다 하루 사용 횟수가 1회 줄어요.</p>
      </div>
      {(busy==="explain"||busy==="question")&&<div className="ai-thinking" role="status"><span/><span/><span/> AI가 생각하는 중이에요. 최대 45초 걸릴 수 있어요.</div>}
      {retry}
      {error&&<p role="alert" className="form-error">{error}</p>}
      {shown.map(item=>item.kind==="explain"
        ?<article className="ai-card" key={item.id}><h4>💡 추가 해설</h4><p className="preserve-lines">{item.explanation}</p></article>
        :null)}
      {quizzes.map(item=><article className="ai-card" key={item.id}><h4>📝 보완문제 <span className={`ai-diff ai-diff-${item.difficulty??"same"}`}>{levelInfo[item.difficulty??"same"].tag}</span></h4><QuizCard item={item} busy={!!busy} onGrade={choice=>void perform("ai.grade",{id:item.id,choice},"grade")}/></article>)}
    </section>;
  }

  // Full page: history of everything the AI generated for this account.
  const explains=list.filter(r=>r.kind==="explain").length, quizzes=list.filter(r=>r.kind==="question"), solved=quizzes.filter(q=>q.graded), right=solved.filter(q=>q.graded!.choice===q.graded!.answer).length;
  const shown=list.filter(r=>filter==="all"||r.kind===filter).slice().reverse();
  const recentWrong=[...attempts].reverse().filter(a=>!a.correct).slice(0,3);
  return <>
    <header className="workspace-heading"><p className="eyebrow">AI TUTOR</p><h1>AI 학습</h1><p>틀린 문제를 AI가 내 답에 맞춰 다시 설명하고, 같은 개념의 새 문제를 만들어 줘요.</p></header>
    {retry}
    {error&&<p role="alert" className="form-error">{error}</p>}
    <div className="stat-grid">
      <article><small>추가 해설</small><strong>{records?explains:<span className="skeleton skeleton-stat"/>}<em> 개</em></strong></article>
      <article><small>보완문제</small><strong>{records?quizzes.length:<span className="skeleton skeleton-stat"/>}<em> 개</em></strong></article>
      <article><small>보완문제 정답률</small><strong>{solved.length?`${Math.round(right*100/solved.length)}%`:<em className="stat-empty">아직 없음</em>}</strong></article>
      <article><small>오늘 남은 생성 횟수</small><strong>{quota?Math.max(0,quota.limit-quota.used):"…"}<em>{quota?` / ${quota.limit}회`:" 회"}</em></strong><small>한국 시간 자정에 초기화</small></article>
    </div>
    {!records?(loadError?null:<p role="status">AI 학습 기록을 불러오는 중이에요.</p>):list.length===0?<div className="empty-state"><span aria-hidden="true">✨</span><h3>아직 AI 학습 기록이 없어요</h3><p>문제를 풀고 채점 화면의 <b>💡 추가 해설</b> 또는 <b>📝 비슷한 문제 만들기</b>를 눌러 보세요.</p>
      {recentWrong.length>0&&onQuestion&&<div className="ai-suggest"><small>최근 틀린 문제부터 시작해 보세요</small>{recentWrong.map(a=><button key={a.id} onClick={()=>onQuestion(a.questionId)}><span className="pill">{a.questionId}</span>{questionById.get(a.questionId)?.question.replace(/\s+/g," ").slice(0,50)}…</button>)}</div>}
    </div>:<>
      <div className="actions" role="group" aria-label="종류 필터">{([["all","전체"],["explain","💡 추가 해설"],["question","📝 보완문제"]] as const).map(([k,l])=><button key={k} aria-pressed={filter===k} className={filter===k?"active-chip":""} onClick={()=>setFilter(k)}>{l}</button>)}</div>
      {shown.length===0&&<p className="empty-inline">선택한 종류의 학습 기록이 없어요.</p>}
      {shown.map(item=>{const a=attemptOf.get(item.attemptId);const q=a&&questionById.get(a.questionId);return <article className="panel ai-card" key={item.id}>
        <div className="ai-card-head"><span className={`ai-kind ${item.kind}`}>{item.kind==="explain"?"💡 추가 해설":"📝 보완문제"}</span>{item.kind==="question"&&<span className={`ai-diff ai-diff-${item.difficulty??"same"}`}>{levelInfo[item.difficulty??"same"].tag}</span>}{q&&<button className="link-button" onClick={()=>onQuestion?.(q.id)}>원래 문제 {q.id} · {q.question.replace(/\s+/g," ").slice(0,40)}…</button>}{a&&<small>{a.correct?"원래 정답":"원래 오답"} · 내 답 {a.choice}번</small>}</div>
        {item.kind==="explain"?<p className="preserve-lines">{item.explanation}</p>:<QuizCard item={item} busy={!!busy} onGrade={choice=>void perform("ai.grade",{id:item.id,choice},"grade")}/>}
      </article>;})}
    </>}
  </>;
}
