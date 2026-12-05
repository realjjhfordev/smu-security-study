"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import StudyIcon from "./StudyIcon";

const primary = ["대시보드","개념학습","문제풀이","복습·분석"];

/** Thumb-reachable bottom navigation for phones; the rest of the menu opens in a sheet. */
export default function MobileTabBar({tabs,active,onNavigate,labels}:{tabs:string[];active:string;onNavigate?:(tab:string)=>void;labels:Record<string,string>}) {
  const [open,setOpen]=useState(false);
  useEffect(()=>{
    if(!open)return;
    const onKey=(e:KeyboardEvent)=>{if(e.key==="Escape")setOpen(false);};
    window.addEventListener("keydown",onKey);
    return ()=>window.removeEventListener("keydown",onKey);
  },[open]);
  const more=tabs.filter(t=>!primary.includes(t));
  const moreActive=more.includes(active);
  const item=(tab:string,className="")=>{
    const index=["대시보드","개념학습","문제풀이","복습·분석","AI 학습","퀴즈 대결","게시판","회원","시험 일정","모의고사","관리자"].indexOf(tab);
    const content=<><StudyIcon index={index}/><span>{labels[tab]??tab}</span></>;
    const cls=`${className}${active===tab?" on":""}`;
    const current=active===tab?"page" as const:undefined;
    if(tab==="회원"||!onNavigate)return <Link key={tab} className={cls} aria-current={current} href={tab==="회원"?"/login":`/?view=${encodeURIComponent(tab)}`} onClick={()=>setOpen(false)}>{content}</Link>;
    return <button key={tab} className={cls} aria-current={current} onClick={()=>{setOpen(false);onNavigate(tab);window.scrollTo({top:0});}}>{content}</button>;
  };
  return <>
    <nav className="tabbar" aria-label="하단 메뉴">
      {primary.filter(t=>tabs.includes(t)).map(t=>item(t,"tabbar-item"))}
      <button className={`tabbar-item${moreActive||open?" on":""}`} aria-expanded={open} aria-controls="tabbar-sheet" onClick={()=>setOpen(o=>!o)}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><circle cx="5" cy="12" r="1.5"/><circle cx="12" cy="12" r="1.5"/><circle cx="19" cy="12" r="1.5"/></svg>
        <span>{moreActive?(labels[active]??active):"더보기"}</span>
      </button>
    </nav>
    {open&&<div className="tabbar-backdrop" onClick={()=>setOpen(false)}/>}
    <div id="tabbar-sheet" className={`tabbar-sheet${open?" open":""}`} role="dialog" aria-modal="false" aria-label="전체 메뉴" hidden={!open}>
      <span className="tabbar-grip" aria-hidden="true"/>
      <div className="tabbar-grid">{more.map(t=>item(t,"tabbar-tile"))}</div>
    </div>
  </>;
}
