"use client";
import XpPanel from "./XpPanel";
import {useEffect,useState} from 'react';
import StudyIcon from '@/components/StudyIcon';
import MockExam from './MockExam';
import StudyPlanner from './StudyPlanner';
import StudySidebar from '@/components/StudySidebar';
import {curriculum,sections} from '@/content/curriculum';
import {lessons} from '@/content/lessons';
import {findSections} from '@/lib/lesson-search';
import LessonContent from '@/components/LessonContent';
import QuestionPractice, {type PracticeFilters} from '@/components/QuestionPractice';
import {practiceStats,type QuestionAttempt} from '@/lib/practice';
import {studyRequest,type Account} from '@/lib/study-client';
import {useCatalog} from './Catalog';
import Board from './Board';
import QuizDuel from './QuizDuel';
import AIPractice from './AIPractice';
import AdminPanel from './AdminPanel';
import GuestLanding from './GuestLanding';
import StartGuide from './StartGuide';
import {previewQuestions} from '@/lib/preview';
import {BookmarkList,CommandPalette,DailyPanel,GrowthPanel,ReviewNotes,WeaknessMap} from './StudyTools';
const emptyPracticeFilters:PracticeFilters={part:0,section:0,search:''};
export default function StudyApp({initialTab="대시보드"}:{initialTab?:string}){
 const {questions,questionById}=useCatalog();
 const [user,setUser]=useState<Account|null>(null),[completed,setCompleted]=useState<number[]>([]);
 const [ready,setReady]=useState(false),[error,setError]=useState(''),[completionBusy,setCompletionBusy]=useState(false);
 const [tab,setTabState]=useState(initialTab),[section,setSectionState]=useState(1),[search,setSearchState]=useState(''),[part,setPartState]=useState(0);
 const [questionId,setQuestionId]=useState('Q001'),[attempts,setAttempts]=useState<QuestionAttempt[]>([]),[bookmarks,setBookmarks]=useState<string[]>([]),[admin,setAdmin]=useState(false);
 const [expandedAttempt,setExpandedAttempt]=useState('');
 const [practiceFilters,setPracticeFilters]=useState<PracticeFilters>(emptyPracticeFilters);
 const updateUrl=(changes:Record<string,string>,replace=false)=>{
  const url=new URL(window.location.href);
  for(const [key,value] of Object.entries(changes)){if(value)url.searchParams.set(key,value);else url.searchParams.delete(key);}
  if('section' in changes||'view' in changes)url.hash='';
  if(url.href!==window.location.href)window.history[replace?'replaceState':'pushState'](null,'',url);
 };
 const setTab=(next:string)=>{setTabState(next);updateUrl({view:next});};
 const setSection=(next:number)=>{setSectionState(next);updateUrl({view:'개념학습',section:String(next)});};
 const setSearch=(next:string)=>{setSearchState(next);updateUrl({q:next},true);};
 const setPart=(next:number)=>{setPartState(next);updateUrl({part:next?String(next):''},true);};
 const setQuestionFilters=(next:PracticeFilters)=>{
  setPracticeFilters(next);
  updateUrl({practicePart:next.part?String(next.part):'',practiceSection:next.section?String(next.section):'',practiceSearch:next.search},true);
 };
 const openSection=(next:number)=>{
  setSection(next);
  requestAnimationFrame(()=>document.getElementById('lesson-detail')?.focus());
 };
 useEffect(()=>{
  const restore=()=>{
   const params=new URLSearchParams(window.location.search);
   const view=params.get('view')==='도전장'?'퀴즈 대결':params.get('view');
   setTabState(view&&['대시보드','모의고사','시험 일정','개념학습','문제풀이','복습·분석','AI 학습','퀴즈 대결','게시판','관리자'].includes(view)?view:initialTab);
   const requested=Number(params.get('section')),selectedPart=Number(params.get('part'));
   setSectionState(sections.some(s=>s.id===requested)?requested:1);
   setPartState(curriculum.some(p=>p.id===selectedPart)?selectedPart:0);
   setSearchState(params.get('q')??'');
   setQuestionId(params.get('question') || 'Q001');
   const requestedPart=Number(params.get('practicePart'));
   const practicePart=curriculum.some(p=>p.id===requestedPart)?requestedPart:0;
   const requestedSection=Number(params.get('practiceSection'));
   const practiceSection=sections.find(s=>s.id===requestedSection&&(!practicePart||s.part===practicePart))?.id??0;
   setPracticeFilters({part:practicePart,section:practiceSection,search:params.get('practiceSearch')??''});
  };
  restore();window.addEventListener('popstate',restore);
  const home=()=>setTab('대시보드');window.addEventListener('study:dashboard',home);
  return ()=>{window.removeEventListener('popstate',restore);window.removeEventListener('study:dashboard',home);};
 },[initialTab]);
 const visibleSections=findSections(search,part);

 useEffect(()=>{
  let active=true;
  function refresh(){
   studyRequest<{user:Account|null;completed:number[];attempts:QuestionAttempt[];bookmarks?:string[];admin?:boolean}>("profile").then(profile=>{
    if(active){setUser(profile.user);setCompleted(profile.completed);setAttempts(profile.attempts);setBookmarks(profile.bookmarks??[]);setAdmin(!!profile.admin);setReady(true);}
   }).catch(e=>{if(active){setError(e.message);setReady(true);}});
  }
  function onRestore(event:PageTransitionEvent){if(event.persisted)window.location.reload();}
  refresh();
  window.addEventListener("pageshow",onRestore);
  return ()=>{active=false;window.removeEventListener("pageshow",onRestore);};
 },[]);
 async function toggleBookmark(id:string,on:boolean){
  setBookmarks(current=>on?[...new Set([...current,id])]:current.filter(v=>v!==id));
  try{setBookmarks(await studyRequest<string[]>("bookmark",{questionId:id,on}));}
  catch(e){setError((e as Error).message);setBookmarks(current=>on?current.filter(v=>v!==id):[...current,id]);}
 }
 async function completeSection(){
  if(completionBusy)return;
  if(!user){window.location.assign(loginLink());return;}
  setCompletionBusy(true);
  try{setCompleted(await studyRequest<number[]>("completed",{section,done:!completed.includes(section)}));}
  catch(e){setError((e as Error).message);}
  finally{setCompletionBusy(false);}
 }
 const {first,weak}=practiceStats(attempts);
 const rate=first.length?Math.round(first.filter(a=>a.correct).length/first.length*100):0;
 const selectQuestion=(id:string,resetFilters=false)=>{
  if(resetFilters)setPracticeFilters(emptyPracticeFilters);
  setQuestionId(id);
  setTabState('문제풀이');
  updateUrl({
   view:'문제풀이',question:id,
   ...(resetFilters?{practicePart:'',practiceSection:'',practiceSearch:''}:{}),
  });
 };
 const start=(id='Q001')=>selectQuestion(id,true);
 const openConcept=(id:number)=>{setTabState('개념학습');setSectionState(id);setSearchState('');setPartState(0);updateUrl({view:'개념학습',section:String(id),q:'',part:''});requestAnimationFrame(()=>document.getElementById('lesson-detail')?.focus());};
 const preview=ready&&!user&&tab==='문제풀이'&&previewQuestions.includes(questionId);
 const privateTab=["복습·분석","AI 학습","퀴즈 대결","시험 일정","모의고사"].includes(tab)||(tab==='문제풀이'&&!preview&&!user);
 const loginLink=()=>"/login?next="+encodeURIComponent(window.location.pathname+window.location.search);
 const heading=(kicker:string,h:string,desc:string)=><header className="workspace-heading"><p className="eyebrow">{kicker}</p><h1>{h}</h1><p>{desc}</p></header>;
 return <main id="main-content" className="workspace"><StudySidebar active={tab} onNavigate={setTab} signedIn={!!user} admin={admin}/><div className="workspace-body"><div className="demo-banner"><span>문제은행 {questions.length}문항</span><span>{user?.nickname?`${user?.nickname}님`:'게스트 학습'} · {ready?(user?'계정에 기록 저장':'공개 학습'):<span className="skeleton skeleton-inline" aria-label="불러오는 중"/>}</span><button className="search-trigger" onClick={()=>window.dispatchEvent(new Event('open-search'))} aria-label="통합 검색 열기 (Ctrl+K)">🔍 검색 <kbd>Ctrl K</kbd></button></div><CommandPalette onSection={openConcept} onQuestion={start}/>{error&&<p role="alert">{error}</p>}
 {privateTab&&!user&&<section className="panel"><h2>로그인 후 이용할 수 있어요</h2><p>풀이 기록과 복습 목록은 계정에 저장돼요. 개념학습은 로그인 없이 바로 볼 수 있어요.</p>{ready?<div className="actions"><button onClick={()=>window.location.assign(loginLink())}>로그인</button>{tab==="문제풀이"&&<button onClick={()=>start(previewQuestions[0])}>체험 문제 풀기</button>}</div>:<div className="skeleton-block" aria-label="계정 확인 중"><span className="skeleton"/><span className="skeleton"/><span className="skeleton short"/></div>}</section>}
 {tab==='대시보드'&&ready&&!user&&<GuestLanding onTry={id=>start(id&&previewQuestions.includes(id)?id:previewQuestions[0])} onLearn={()=>{setSection(1);setTab('개념학습');}}/>}{tab==='대시보드'&&(user||!ready)&&<>{heading('YOUR LEARNING SPACE',`${user?.nickname||'학습자'}님, 오늘도 한 걸음씩.`, '개념을 읽고, 문제를 풀고, 헷갈린 내용을 다시 확인하세요.')}<section className="study-hero" aria-label="수뭉이와 함께하는 학습 시작"><div className="study-hero-copy"><span className="pill">오늘의 시작 · SECTION 01</span><h2>정보보호의 기본을<br/>단단하게 쌓아보세요.</h2><p>기밀성 · 무결성 · 가용성부터 시작하는 학습</p><button className="primary-button" onClick={()=>{setSection(1);setTab('개념학습');}}>개념학습 시작 ↗</button></div><span className="mascot-caption">수뭉이와 함께하는 오늘의 학습</span></section>{user&&<StartGuide userId={user.id} attempts={attempts.length} completed={completed.length} onTab={setTab} onSolve={()=>start()} onLearn={()=>{setSection(1);setTab('개념학습');}}/>}{user&&<DailyPanel userId={user.id} attempts={attempts} onQuestion={id=>selectQuestion(id,true)} onPlanner={()=>setTab('시험 일정')}/>}{user&&<XpPanel key={user.id}/>} {user&&<GrowthPanel attempts={attempts} completed={completed}/>}<div className="stat-grid"><article><div className="stat-label"><small>학습 완료 단원</small><StudyIcon index={1}/></div><strong>{ready?<>{completed.length}<em> / 42</em></>:<span className="skeleton skeleton-stat"/>}</strong></article><article><div className="stat-label"><small>누적 풀이</small><StudyIcon index={2}/></div><strong>{ready?<>{attempts.length}<em> 회</em></>:<span className="skeleton skeleton-stat"/>}</strong></article><article><div className="stat-label"><small>첫 풀이 정답률</small><StudyIcon index={3}/></div><strong>{!ready?<span className="skeleton skeleton-stat"/>:first.length?`${rate}%`:<em className="stat-empty">아직 기록 없음</em>}</strong></article><article><div className="stat-label"><small>복습 대상 문제</small><StudyIcon index={4}/></div><strong>{ready?<>{weak.length}<em> 개</em></>:<span className="skeleton skeleton-stat"/>}</strong></article></div><div className="dashboard-section-title"><h2>오늘의 학습 흐름</h2><span>이해하고, 풀고, 다시 확인하기</span></div><div className="two-col"><article className="panel dashboard-card"><span className="pill">LEARN → PRACTICE</span><h2>배운 내용을 확인할 시간</h2><p>문제은행 {questions.length}문항을 풀고 연결된 개념을 확인해 보세요.</p>{user||!ready?<button onClick={()=>start()}>문제 풀기 →</button>:<button onClick={()=>start(previewQuestions[0])}>로그인 없이 {previewQuestions.length}문제 체험하기 →</button>}</article><article className="panel dashboard-card"><span className="pill">REVIEW</span><h2>헷갈려도 괜찮아요</h2><p>오답과 확신이 없었던 문제를 모아 다시 풀어요.</p>{user||!ready?<button onClick={()=>setTab('복습·분석')}>복습 기록 보기 →</button>:<button onClick={()=>window.location.assign('/login?next='+encodeURIComponent('/?view=복습·분석'))}>로그인하고 기록 보기 →</button>}</article></div></>}
 {user&&tab==='모의고사'&&<MockExam initialIndustrial={typeof window!=='undefined'&&new URLSearchParams(window.location.search).get('scope')==='6'}/>}
 {user&&tab==='시험 일정'&&<StudyPlanner attempts={attempts} completed={completed} onPractice={start} onConcept={openConcept} onMock={(industrial,count)=>{setTabState('모의고사');updateUrl({view:'모의고사',scope:industrial?'6':'7',mockCount:String(count),exam:''});}}/>}
 {tab==='개념학습'&&<>{heading('CURRICULUM','단원별 개념학습','확정된 7개 PART · 42개 SECTION입니다. 전체 42개 SECTION의 개념요약이 등록되어 있습니다.')}<div className="filters"><label>단원 검색<input value={search} onChange={e=>setSearch(e.target.value)} placeholder="제목·본문·SECTION 번호·기출 번호 검색"/></label><label>PART<select value={part} onChange={e=>setPart(Number(e.target.value))}><option value={0}>전체 PART</option>{curriculum.map(p=><option key={p.id} value={p.id}>{String(p.id).padStart(2,'0')} {p.title}</option>)}</select></label></div><p className="search-status" role="status">{visibleSections.length}개 단원{!visibleSections.some(s=>s.id===section)&&' · 현재 본문은 검색 결과에 포함되지 않습니다.'}</p><div className="lesson-workspace"><div className="section-list">{curriculum.filter(p=>visibleSections.some(s=>s.part===p.id)).map(p=><section key={p.id}><h2>PART {String(p.id).padStart(2,'0')} {p.title}</h2>{visibleSections.filter(s=>s.part===p.id).map(s=><button className={section===s.id?'selected-section':''} key={s.id} aria-current={section===s.id?'true':undefined} onClick={()=>openSection(s.id)}><small>SECTION {String(s.id).padStart(2,'0')}</small>{s.title}<span>{completed.includes(s.id)?'완료':lessons[s.id]?'학습 가능':'준비 중'}</span></button>)}</section>)}{!visibleSections.length&&<div className="search-empty"><p>검색 결과가 없습니다. 검색어나 PART를 바꿔보세요.</p><button onClick={()=>{setSearch('');setPart(0);}}>검색 조건 초기화</button></div>}</div><article id="lesson-detail" tabIndex={-1} className="panel lesson-detail" aria-label="선택한 단원 본문">{lessons[section]?<><LessonContent key={section} lesson={lessons[section]!} onQuestion={start}/><nav className="lesson-pagination" aria-label="단원 이동"><button disabled={section===1} onClick={()=>openSection(section-1)}>← 이전 단원</button><span>{section} / {sections.length}</span><button disabled={section===sections.length} onClick={()=>openSection(section+1)}>다음 단원 →</button></nav><div className="lesson-completion"><button aria-pressed={completed.includes(section)} disabled={completionBusy} onClick={()=>user?void completeSection():window.location.assign(loginLink())}>{completed.includes(section)?'학습 완료 취소':'학습 완료 표시'}</button></div></>:<><span className="pill">SECTION {String(section).padStart(2,'0')}</span><h2>{sections[section-1].title}</h2><p className="empty">요약 콘텐츠 준비 중입니다. 단원 분류는 확정되었으며, 작성된 개념요약을 이 위치에 연결합니다.</p></>}</article></div></>}
 {preview&&<p className="preview-banner" role="note">👋 체험 모드예요. 로그인 없이 {previewQuestions.length}문제를 풀어볼 수 있고, 기록은 저장되지 않아요. <a href="/signup">회원가입</a>하면 703문항 전체와 오답노트를 쓸 수 있어요.</p>}
 {preview&&<QuestionPractice preview questionId={questionId} filters={practiceFilters} onFilters={setQuestionFilters} onQuestion={selectQuestion} onLesson={openConcept} onAttempt={()=>{}} ready={ready}/>}
 {user&&tab==='문제풀이'&&<QuestionPractice questionId={questionId} filters={practiceFilters} onFilters={setQuestionFilters} onQuestion={selectQuestion} onLesson={openConcept} onAttempt={a=>setAttempts(current=>current.some(value=>value.id===a.id)?current:[...current,a])} ready={ready} bookmarks={bookmarks} onBookmark={toggleBookmark}/>}
 {user&&tab==='복습·분석'&&<>{heading('REVIEW & INSIGHT','헷갈린 문제를 다시 확인해 보세요','첫 풀이로 정답률을 계산해요. 복습 대상은 마지막 풀이가 오답이거나 확신이 없었던 문제예요.')}<p>일반 문제의 계정별 풀이 기록으로 집계해요.</p><div className="stat-grid"><article><small>첫 풀이 정답률</small><strong>{first.length?`${rate}%`:<em className="stat-empty">아직 기록 없음</em>}</strong></article><article><small>풀이한 문제</small><strong>{first.length} / {questions.length}</strong></article><article><small>복습 대상</small><strong>{weak.length}</strong></article></div><article className="panel"><h2>복습할 문제</h2>{weak.length?weak.map(id=><div className="list-row" key={id}><span>{id} · {questionById.get(id)!.question}</span><button onClick={()=>start(id)}>다시 풀기</button></div>):<p className="empty">복습할 문제가 없어요. 틀리거나 헷갈렸던 문제는 여기 모아 드릴게요.</p>}</article><WeaknessMap first={first} onConcept={openConcept}/><BookmarkList bookmarks={bookmarks} onQuestion={id=>start(id)} onToggle={toggleBookmark}/><ReviewNotes nickname={user.nickname}/><article className="panel"><h2>개념별 첫 풀이 정답률</h2>{sections.map(s=>{
   const entries=first.filter(a=>questionById.get(a.questionId)?.sectionId===s.id);
   const accuracy=entries.length?Math.round(entries.filter(a=>a.correct).length*100/entries.length):0;
   return <div className="list-row" key={s.id}><button onClick={()=>openConcept(s.id)}>{s.title}</button><span>{entries.length?`${accuracy}% · ${entries.length}문제`:"미학습"}{entries.length>0&&entries.length<5?" · 기록 부족":entries.length>=5&&entries.filter(a=>a.correct).length*100<60*entries.length?" · 취약":""}</span></div>;
  })}</article><article className="panel"><h2>최근 제출 기록</h2>{attempts.length?attempts.slice().reverse().slice(0,10).map(a=><div className="list-row" key={a.id}><span>{a.questionId} · {a.correct?'정답':'오답'} · {a.confidence}</span><button onClick={()=>start(a.questionId)}>문제 보기</button><details open={expandedAttempt===a.id} onToggle={event=>{if(event.currentTarget.open)setExpandedAttempt(a.id);else setExpandedAttempt(id=>id===a.id?'':id);}}><summary>AI 추가 학습</summary>{expandedAttempt===a.id&&<AIPractice attemptId={a.id}/>}</details><small>{new Date(a.date).toLocaleString('ko-KR')}</small></div>):<p>아직 제출한 답안이 없어요.</p>}</article></>}
 {user&&tab==='AI 학습'&&<AIPractice attemptId="" attempts={attempts} onQuestion={id=>start(id)}/>}
 {user&&tab==='퀴즈 대결'&&<QuizDuel user={user} onPractice={start}/>}
 {tab==='관리자'&&(admin?<AdminPanel onQuestion={id=>start(id)}/>:ready&&<section className="panel"><h2>관리자만 볼 수 있어요</h2><p>관리자 계정으로 로그인해 주세요.</p></section>)}
 {tab==='게시판'&&<Board user={user} onLogin={()=>window.location.assign(loginLink())}/>}


 </div></main>;
}
