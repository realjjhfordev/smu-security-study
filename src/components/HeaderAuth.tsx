"use client";
import Link from "next/link";
import {useEffect,useState} from "react";
import {studyRequest,type Account} from "@/lib/study-client";

type Theme = "light"|"dark";
function ThemeToggle() {
  const [theme,setTheme]=useState<Theme|null>(null);
  useEffect(()=>{setTheme(document.documentElement.dataset.theme==="dark"?"dark":"light");},[]);
  const toggle=()=>{
    const next:Theme=theme==="dark"?"light":"dark";
    document.documentElement.dataset.theme=next;
    try{localStorage.setItem("smu-theme",next);}catch{}
    setTheme(next);
  };
  return <button className="theme-toggle" onClick={toggle} aria-label={theme==="dark"?"라이트 모드로 전환":"다크 모드로 전환"} title={theme==="dark"?"라이트 모드":"다크 모드"}>{theme==="dark"?"☀️":"🌙"}</button>;
}

/** Header account area: reflects the real session instead of always showing login links. */
export default function HeaderAuth() {
  const [user,setUser]=useState<Account|null|undefined>(undefined);
  useEffect(()=>{
    studyRequest<{user:Account|null}>("profile").then(p=>setUser(p.user)).catch(()=>setUser(null));
    if("serviceWorker" in navigator && location.protocol==="https:") navigator.serviceWorker.register("/sw.js").catch(()=>{});
  },[]);
  async function logout(){try{await studyRequest("logout");}finally{window.location.replace("/");}}
  return <nav className="header-auth" aria-label="회원 메뉴">
    <ThemeToggle/>
    {user===undefined?<span className="skeleton skeleton-inline" aria-hidden="true"/>:user?<>
      <span className="header-user">{user.nickname}님</span><button className="header-logout" onClick={logout}>로그아웃</button>
    </>:<><Link href="/login">로그인</Link><Link className="header-signup" href="/signup">회원가입</Link></>}
  </nav>;
}
