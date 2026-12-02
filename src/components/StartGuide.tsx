"use client";
import {useEffect,useState} from "react";
import {studyRequest} from "@/lib/study-client";
import type {Exam,PlanState} from "@/lib/study-types";

type Step = {id:string; title:string; body:string; cta:string; done:boolean; go:()=>void};

/** First-week checklist for new members. Reads existing records only; hidden when complete or dismissed. */
export default function StartGuide({userId,attempts,completed,onTab,onSolve,onLearn}:{userId:string;attempts:number;completed:number;onTab:(tab:string)=>void;onSolve:()=>void;onLearn:()=>void}) {
  const key=`smu-start-guide:${userId}`;
  const [hidden,setHidden]=useState(true),[exam,setExam]=useState<boolean|null>(null),[mock,setMock]=useState<boolean|null>(null);
  useEffect(()=>{
    try{setHidden(localStorage.getItem(key)==="hidden");}catch{setHidden(false);}
    let active=true;
    studyRequest<PlanState|null>("plan.get").then(p=>{if(active)setExam(!!p?.config.exam);}).catch(()=>{if(active)setExam(false);});
    studyRequest<Exam[]>("exam.list").then(list=>{if(active)setMock(list.some(e=>e.submitted));}).catch(()=>{if(active)setMock(false);});
    return ()=>{active=false;};
  },[key]);
  if(hidden||exam===null||mock===null)return null;
  const steps:Step[]=[
    {id:"exam",title:"시험일 정하기",body:"D-day와 매일 할 분량을 맞춰 드려요.",cta:"시험일 설정",done:exam,go:()=>onTab("시험 일정")},
    {id:"learn",title:"첫 단원 읽기",body:"SECTION 01을 읽고 학습 완료를 눌러 보세요.",cta:"개념 읽기",done:completed>0,go:onLearn},
    {id:"solve",title:"첫 문제 풀기",body:"답과 확신도를 고르면 바로 채점돼요.",cta:"문제 풀기",done:attempts>0,go:onSolve},
    {id:"mock",title:"모의고사 맛보기",body:"10문항짜리 연습 회차로 감을 잡아요.",cta:"모의고사",done:mock,go:()=>onTab("모의고사")},
  ];
  const doneCount=steps.filter(s=>s.done).length;
  if(doneCount===steps.length)return null;
  const next=steps.find(s=>!s.done)!;
  const dismiss=()=>{try{localStorage.setItem(key,"hidden");}catch{} setHidden(true);};
  return <section className="panel start-guide" aria-labelledby="start-guide-title">
    <div className="start-guide-head">
      <div><span className="eyebrow">START GUIDE</span><h2 id="start-guide-title">시작 가이드 <small>{doneCount} / {steps.length}</small></h2></div>
      <button className="link-button" onClick={dismiss}>숨기기</button>
    </div>
    <div className="start-progress" role="progressbar" aria-valuemin={0} aria-valuemax={steps.length} aria-valuenow={doneCount} aria-label="시작 가이드 진행"><span style={{width:`${doneCount*100/steps.length}%`}}/></div>
    <ol className="start-steps">{steps.map(s=><li key={s.id} className={s.done?"done":s===next?"next":""}>
      <span className="start-check" aria-hidden="true">{s.done?"✓":""}</span>
      <div><b>{s.title}</b><small>{s.body}</small></div>
      {!s.done&&<button className={s===next?"primary-button":""} onClick={s.go}>{s.cta}</button>}
      <span className="sr-only">{s.done?"완료":"남음"}</span>
    </li>)}</ol>
  </section>;
}
