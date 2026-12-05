"use client";
import {useEffect,useRef,useState} from 'react';
import {curriculum,sections} from '@/content/curriculum';
import {relatedLessons,confidences,type QuestionAttempt} from '@/lib/practice';
import {studyRequest} from '@/lib/study-client';
import type {AttemptResult} from '@/lib/study-types';
import {useCatalog} from './Catalog';
import AIPractice from './AIPractice';
import InlineText from './InlineText';
import {ReportButton} from './StudyTools';
import {previewQuestions} from '@/lib/preview';

export type PracticeFilters={part:number;section:number;search:string};

export default function QuestionPractice({questionId,filters,onFilters,onQuestion,onLesson,onAttempt,ready,bookmarks=[],onBookmark,preview=false}:{questionId:string;filters:PracticeFilters;onFilters:(filters:PracticeFilters)=>void;onQuestion:(id:string)=>void;onLesson:(id:number)=>void;onAttempt:(attempt:QuestionAttempt)=>void;ready:boolean;bookmarks?:string[];onBookmark?:(id:string,on:boolean)=>void;preview?:boolean}) {
 const {questions:bank,questionById}=useCatalog();
 const questions=preview?bank.filter(q=>previewQuestions.includes(q.id)):bank;
 const {part,section,search}=filters;
 const query=search.normalize('NFKC').trim().toLowerCase();
 const number=/^q?\s*(\d{1,3})\s*번?$/.exec(query);
 const searchedId=number?`Q${number[1].padStart(3,'0')}`:'';
 const filtered=questions.filter(q=>(!part||q.partId===part)&&(!section||q.sectionId===section)&&
  (searchedId?q.id===searchedId:`${q.id} ${q.question} ${q.sectionTitle} ${q.sourceSection}`.toLowerCase().includes(query)));
 const question=questionById.get(questionId);
 const position=filtered.findIndex(q=>q.id===questionId);
 return <>
  <header className="workspace-heading"><p className="eyebrow">PRACTICE</p><h1>개념을 문제로 확인해 보세요</h1><p>문제은행 {questions.length}문항 · 답과 확신 정도를 고른 뒤 제출하면 해설을 볼 수 있어요.</p></header>
  <div className="filters question-filters">
   <label>문제 검색<input value={search} onChange={e=>onFilters({...filters,search:e.target.value})} placeholder="문제 번호 · 내용 · 세부 주제"/></label>
   <label>PART<select value={part} onChange={e=>onFilters({...filters,part:Number(e.target.value),section:0})}><option value={0}>전체 PART</option>{curriculum.map(p=><option key={p.id} value={p.id}>{p.id}. {p.title}</option>)}</select></label>
   <label>단원<select value={section} onChange={e=>onFilters({...filters,section:Number(e.target.value)})}><option value={0}>전체 단원</option>{sections.filter(s=>!part||s.part===part).map(s=><option key={s.id} value={s.id}>{String(s.id).padStart(2,'0')}. {s.title}</option>)}</select></label>
  </div>
  <p role="status">검색 결과 {filtered.length}문항{filtered.length>0&&question&&position<0?' · 현재 문제는 검색 조건 밖에 있어요. 아래 목록에서 다른 문제를 골라도 돼요.':''}</p>
  {filtered.length===0?<p className="empty">이 조건에 맞는 문제가 없어요. 검색어나 단원을 바꿔 보세요.</p>:<>
   <label className="question-picker">풀 문제 선택<select value={position<0?'':questionId} onChange={e=>{if(e.target.value)onQuestion(e.target.value);}}><option value="" disabled>목록에서 문제를 골라 주세요</option>{filtered.map(q=><option key={q.id} value={q.id}>{q.id} · {q.question.replace(/\s+/g,' ').slice(0,80)}</option>)}</select></label>
   {question?<QuestionCard key={question.id} preview={preview} questionId={question.id} ready={ready} onAttempt={onAttempt} onLesson={onLesson} bookmarked={bookmarks.includes(question.id)} onBookmark={onBookmark} onNext={position>=0&&position<filtered.length-1?()=>onQuestion(filtered[position+1].id):undefined} onPrev={position>0?()=>onQuestion(filtered[position-1].id):undefined}/>:<article className="panel" role="alert"><h2>{questionId} · 미등록 문제</h2><p>이 번호의 문제는 아직 없어요. 위 목록에서 등록된 문제를 골라 주세요.</p></article>}
   <nav className="lesson-pagination" aria-label="문제 이동"><button disabled={position<=0} onClick={()=>onQuestion(filtered[position-1].id)}>← 이전 문제</button><span>{position<0?'목록 밖':`${position+1} / ${filtered.length}`}</span><button disabled={position<0||position>=filtered.length-1} onClick={()=>onQuestion(filtered[position+1].id)}>다음 문제 →</button></nav>
  </>}
 </>;
}

function QuestionCard({questionId,onLesson,onAttempt,ready,bookmarked=false,onBookmark,preview=false,onNext,onPrev}:{questionId:string;onLesson:(id:number)=>void;onAttempt:(a:QuestionAttempt)=>void;ready:boolean;bookmarked?:boolean;onBookmark?:(id:string,on:boolean)=>void;preview?:boolean;onNext?:()=>void;onPrev?:()=>void}) {
 const q=useCatalog().questionById.get(questionId)!;
 const [choice,setChoice]=useState<number|null>(null),[confidence,setConfidence]=useState('');
 const [result,setResult]=useState<AttemptResult|null>(null),[busy,setBusy]=useState(false),[error,setError]=useState('');
 const locked=useRef(false), request=useRef<{key:string;id:string}|null>(null);
 const submitted=!!result;
 const links=relatedLessons(q.id);
 const submit=async()=>{
  if(locked.current||choice===null||!confidence||!ready)return;
  locked.current=true;
  const key=choice+confidence;
  if(request.current?.key!==key)request.current={key,id:crypto.randomUUID()};
  setBusy(true);setError('');
  try {
   const saved=await studyRequest<AttemptResult>(preview?"preview.grade":"attempt",{questionId:q.id,choice,confidence,requestId:request.current.id});
   onAttempt(saved.attempt);
   setResult(saved);
  } catch(e){setError((e as Error).message);}
  finally{locked.current=false;setBusy(false);}
 };
 // Keyboard: 1–4 answer, Q/W/E confidence, Enter submit → next, ←/→ previous/next question.
 const keys=useRef({submit,onNext,onPrev,submitted,busy});
 keys.current={submit,onNext,onPrev,submitted,busy};
 useEffect(()=>{
  const confidenceKeys:Record<string,number>={q:0,w:1,e:2,'ㅂ':0,'ㅈ':1,'ㄷ':2};
  const onKey=(e:KeyboardEvent)=>{
   const t=e.target as HTMLElement|null;
   if(e.ctrlKey||e.metaKey||e.altKey||e.isComposing||(t&&(/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)&&(t as HTMLInputElement).type!=='radio'||t.isContentEditable))||document.querySelector('.palette'))return;
   const k=keys.current, key=e.key.toLowerCase();
   if(!k.submitted&&!k.busy&&/^[1-4]$/.test(key)&&q.options.some(o=>o.number===Number(key))){e.preventDefault();setChoice(Number(key));}
   else if(!k.submitted&&!k.busy&&key in confidenceKeys){e.preventDefault();setConfidence(confidences[confidenceKeys[key]]);}
   else if(key==='enter'){if(t?.tagName==='BUTTON'||t?.tagName==='A')return;e.preventDefault();if(k.submitted)k.onNext?.();else void k.submit();}
   else if(key==='arrowright'&&k.onNext){e.preventDefault();k.onNext();}
   else if(key==='arrowleft'&&k.onPrev){e.preventDefault();k.onPrev();}
  };
  window.addEventListener('keydown',onKey);
  return ()=>window.removeEventListener('keydown',onKey);
 },[q]);
 return <article className="panel question-panel">
  <div className="question-meta"><span className="pill">{q.id}</span><span>PART {q.partId} · SECTION {String(q.sectionId).padStart(2,'0')} · {q.sectionTitle}</span>{onBookmark&&<button className={`bookmark-button${bookmarked?' on':''}`} aria-pressed={bookmarked} onClick={()=>onBookmark(q.id,!bookmarked)}>{bookmarked?'★ 북마크됨':'☆ 북마크'}</button>}</div>
  {q.partId===7&&<p className="question-source">{q.sourceSection}</p>}
  <h2 className="preserve-lines"><InlineText text={q.question}/></h2>
  <fieldset disabled={submitted||busy}><legend>답 하나를 골라 주세요</legend>{q.options.map(o=><label className={`answer-option ${choice===o.number?'chosen':''}`} key={o.number}><input type="radio" name="answer" checked={choice===o.number} onChange={()=>setChoice(o.number)}/><span>{o.number}</span><span className="option-text"><InlineText text={o.text}/></span></label>)}</fieldset>
  <fieldset disabled={submitted||busy}><legend>얼마나 확신하나요?</legend><div className="actions">{confidences.map(c=><button key={c} aria-pressed={confidence===c} className={confidence===c?'active-chip':''} onClick={()=>setConfidence(c)}>{c}</button>)}</div></fieldset>
  {error&&<p role="alert">{error}</p>}
  <p className="shortcut-hint" aria-hidden="true"><kbd>1</kbd>–<kbd>4</kbd> 답 · <kbd>Q</kbd><kbd>W</kbd><kbd>E</kbd> 확신도 · <kbd>Enter</kbd> {submitted?'다음 문제':'제출'} · <kbd>←</kbd><kbd>→</kbd> 이동</p>
  {!result?<button className="primary-button" disabled={!ready||busy||choice===null||!confidence} onClick={submit}>{busy?"채점 중…":"답안 제출"}</button>:<div className="result" role="status"><h3>{result.attempt.correct?'정답이에요 ✓':'다시 확인해 보세요'}</h3>{!!result.reward?.points&&<p className="pill">+{result.reward.points} XP · {[result.reward.first&&"첫 정답",result.reward.review&&"약점 복습"].filter(Boolean).join(" + ")}</p>}{result.reward?.review&&result.reward.reviewCount<10&&<p>약점 극복 · {result.reward.reviewCount}/10문제</p>}{result.reward?.unlocked.map(name=><p key={name}>도전과제 달성 · <strong>{name}</strong></p>)}<p>내 답: {choice}번 · 정답: {result.feedback.answer}번</p><p className="preserve-lines"><InlineText text={q.options.find(o=>o.number===result.feedback.answer)!.text}/></p><h4>해설</h4><p className="preserve-lines"><InlineText text={result.feedback.explanation}/></p>
   {result.feedback.references&&<div className="question-references"><h4>법령 근거 · 2026. 11. 30. 기준</h4><ul>{result.feedback.references.map(ref=><li key={ref.label}><a href={ref.url} target="_blank" rel="noreferrer">{ref.label}</a></li>)}</ul></div>}
   <div className="result-actions">{onNext&&<button className="primary-button" onClick={onNext} autoFocus>다음 문제 →</button>}<button onClick={()=>{request.current=null;setResult(null);setChoice(null);setConfidence('');}}>같은 문제 다시 풀기</button></div>{!preview&&<AIPractice attemptId={result.attempt.id} attempt={result.attempt}/>}</div>}
  <aside className="question-concepts"><h3>연결된 개념학습</h3>{links.length?links.map(lesson=><button key={lesson!.sectionId} onClick={()=>onLesson(lesson!.sectionId)}>{lesson!.title} →</button>):<p>이 문제 번호가 적힌 개념 단원은 아직 없어요.</p>}<small>문제의 SECTION에 해당하는 개념으로 연결했어요.</small></aside>
  {onBookmark&&<ReportButton questionId={q.id}/>}
 </article>;
}
