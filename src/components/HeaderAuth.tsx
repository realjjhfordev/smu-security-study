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
    const root=document.documentElement;
    // Fade colors only while switching, so normal hovers stay snappy.
    root.classList.add("theme-switching");
    root.dataset.theme=next;
    window.setTimeout(()=>root.classList.remove("theme-switching"),450);
    try{localStorage.setItem("smu-theme",next);}catch{}
    setTheme(next);
  };
  return <button className="theme-toggle" onClick={toggle} aria-label={theme==="dark"?"라이트 모드로 전환":"다크 모드로 전환"} title={theme==="dark"?"라이트 모드":"다크 모드"}>{theme==="dark"?"☀️":"🌙"}</button>;
}

/** Header account area: reflects the real session instead of always showing login links. */
export default function HeaderAuth() {
  const [user,setUser]=useState<Account|null|undefined>(undefined);
  const [signingOut,setSigningOut]=useState(false),[error,setError]=useState("");
  useEffect(()=>{
    studyRequest<{user:Account|null}>("session.check").then(p=>setUser(p.user)).catch(()=>setUser(null));
    if(process.env.NODE_ENV==="production" && window.isSecureContext && "serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js").catch(()=>{});
  },[]);
  useEffect(()=>{
    let active=true,lastActivity=0;
    async function check(action:string){
      try{
        const session=await studyRequest<{user:Account|null}>(action);
        if(active && user!==undefined && session.user?.id!==user?.id)window.location.reload();
      }catch { /* Retry after reconnecting. */ }
    }
    function activity(){
      if(!user||document.hidden||Date.now()-lastActivity<15000)return;
      lastActivity=Date.now();void check("session.activity");
    }
    const verify=()=>{if(!document.hidden)void check("session.check");};
    const timer=user?setInterval(verify,30000):undefined;
    const events=["pointerdown","keydown","wheel"];
    events.forEach(event=>window.addEventListener(event,activity,{passive:true}));
    window.addEventListener("focus",verify);window.addEventListener("online",verify);
    document.addEventListener("visibilitychange",verify);
    return ()=>{
      active=false;clearInterval(timer);
      events.forEach(event=>window.removeEventListener(event,activity));
      window.removeEventListener("focus",verify);window.removeEventListener("online",verify);
      document.removeEventListener("visibilitychange",verify);
    };
  },[user]);
  async function logout(){
    setSigningOut(true);setError("");
    try{await studyRequest("logout");window.location.replace("/");}
    catch(e){setError((e as Error).message);setSigningOut(false);}
  }
  return <nav className="header-auth" aria-label="회원 메뉴">
    <ThemeToggle/>
    {user===undefined?<span className="skeleton skeleton-inline" aria-hidden="true"/>:user?<>
      <span className="header-user">{user.nickname}님</span><button className="header-logout" disabled={signingOut} onClick={logout}>로그아웃</button>
    </>:<><Link href="/login">로그인</Link><Link className="header-signup" href="/signup">회원가입</Link></>}
    {error&&<span role="alert">{error}</span>}
  </nav>;
}
