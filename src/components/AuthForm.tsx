"use client";

import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import {studyRequest} from "@/lib/study-client";
import {passwordStrength} from "@/lib/password-strength";
import StudySidebar from "@/components/StudySidebar";

type Mode = "login" | "signup" | "reset";
const copy = {
  login:{title:"다시 만나 반가워요",lead:"오늘의 학습을 이어가 볼까요?",submit:"로그인"},
  signup:{title:"함께 시작하는 보안 학습",lead:"이메일 인증 후 나만의 학습 여정을 시작해 보세요.",submit:"회원가입"},
  reset:{title:"비밀번호 재설정",lead:"가입한 이메일로 인증번호를 보내 드릴게요.",submit:"비밀번호 변경"},
};

function StrengthMeter({password,email}:{password:string;email:string}) {
  const strength = passwordStrength(password,email);
  if (!password) return null;
  return (
    <div className={`strength strength-${strength.score}`} aria-live="polite">
      <div className="strength-bar" aria-hidden="true">{[1,2,3,4].map(i=><span key={i} className={i<=strength.score?"on":""}/>)}</div>
      <small><strong>{strength.label}</strong> · {strength.hint}</small>
    </div>
  );
}

export default function AuthForm({ mode }: { mode: Mode }) {
  const signup = mode === "signup", reset = mode === "reset", needsCode = signup || reset;
  const [busy, setBusy] = useState(false);
  const [complete, setComplete] = useState(false);
  const [error, setError] = useState("");
  const [returnTo,setReturnTo]=useState("/");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [deliveries,setDeliveries]=useState<Record<string,{retryAt:number;notice:string}>>({});
  const [time,setTime]=useState(0),[sending,setSending]=useState(false);
  const address=email.toLowerCase();
  const delivery=deliveries[address];
  const cooldown=delivery?Math.max(0,Math.ceil((delivery.retryAt-time)/1000)):0;

  useEffect(()=>{
    const requested=new URLSearchParams(window.location.search).get("next");
    if(!requested)return;
    try {
      const target=new URL(requested,window.location.origin);
      if(target.origin===window.location.origin && ["/","/learn"].includes(target.pathname))setReturnTo(target.pathname+target.search+target.hash);
    } catch { /* Fall back to the dashboard for a malformed link. */ }
  },[]);
  const authLink=(path:string)=>returnTo==="/"?path:path+"?"+new URLSearchParams({next:returnTo});

  useEffect(()=>{
    if(!cooldown)return;
    const timer=setTimeout(()=>setTime(Date.now()),1000);
    return ()=>clearTimeout(timer);
  },[cooldown,time]);

  async function sendCode() {
    setError("");
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){setError("이메일 주소를 먼저 정확히 입력해 주세요.");return;}
    setSending(true);
    try {
      const sent=await studyRequest<{sent:boolean;devCode?:string}>("auth.code",{email,purpose:reset?"reset":"signup"});
      const now=Date.now();
      const message=reset?"가입된 이메일이라면 인증번호를 보냈어요. 메일함(스팸함 포함)을 확인해 주세요.":"인증번호를 보냈어요. 메일함(스팸함 포함)을 확인해 주세요.";
      setTime(now);
      setDeliveries(previous=>({...previous,[address]:{retryAt:now+60000,notice:message+(sent.devCode?` (개발 모드 인증번호: ${sent.devCode})`:"")}}));
    } catch(e){setError((e as Error).message);}
    finally{setSending(false);}
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    if (needsCode && fields.get("password") !== fields.get("confirmation")) {
      setError("비밀번호가 일치하지 않아요. 다시 확인해 주세요.");
      return;
    }
    if (needsCode && passwordStrength(password,email).score < 2) {
      setError("더 안전한 비밀번호를 사용해 주세요. 영문, 숫자, 기호를 섞어 보세요.");
      return;
    }
    if (needsCode && !delivery) { setError("이메일 인증번호를 먼저 받아 주세요."); return; }
    setError("");setBusy(true);
    try {
      await studyRequest(reset?"password.reset":signup?"signup":"login",Object.fromEntries(fields));
      if(needsCode) setComplete(true);
      else window.location.assign(returnTo);
    } catch(e){setError((e as Error).message);}
    finally{setBusy(false);}
  }

  return (
    <main id="main-content" className="workspace">
      <StudySidebar active="회원"/>
      <div className="workspace-body auth-workspace">
        <Link href="/" className="auth-back">← 학습 홈으로</Link>
        <section className="auth-card" aria-labelledby="auth-title">
          <div className="auth-intro">
            <span className="eyebrow">SANGMYUNG SECURITY STUDY</span>
            <h1 id="auth-title">{copy[mode].title}</h1>
            <p>{copy[mode].lead}</p>
          </div>
          {!reset && <nav className="auth-tabs" aria-label="로그인 및 회원가입">
            <Link href={authLink("/login")} aria-current={!signup ? "page" : undefined}>로그인</Link>
            <Link href={authLink("/signup")} aria-current={signup ? "page" : undefined}>회원가입</Link>
          </nav>}

          {complete ? (
            <div className="auth-complete" role="status">
              <span className="auth-complete-icon" aria-hidden="true">✓</span>
              <h2>{reset?"비밀번호를 바꿨어요":"회원가입 완료"}</h2>
              <p>{reset?"새 비밀번호로 로그인해 주세요. 다른 기기의 로그인은 모두 해제됐어요.":"만든 계정으로 로그인해 주세요."}</p>
              <Link className="primary-button" href={authLink("/login")}>로그인 화면으로 →</Link>
            </div>
          ) : (
            <form onSubmit={submit} className="auth-form">
              {signup && <label htmlFor="nickname">닉네임<input id="nickname" name="nickname" required minLength={2} maxLength={20} autoComplete="off" placeholder="닉네임을 입력해 주세요 (2~20자)"/></label>}
              <label htmlFor="email">이메일
                <span className={needsCode?"auth-inline":undefined}>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="example@smu.ac.kr" value={email} readOnly={sending||busy} onChange={e=>{setEmail(e.target.value.trim());setTime(Date.now());setError("");}}/>
                  {needsCode && <button type="button" className="secondary-button" onClick={sendCode} disabled={sending||cooldown>0}>{sending?"보내는 중…":cooldown>0?`재전송 ${cooldown}초`:delivery?"다시 받기":"인증번호 받기"}</button>}
                </span>
              </label>
              {needsCode && delivery && <label key={address} htmlFor="code">인증번호<input id="code" name="code" inputMode="numeric" pattern="\d{6}" maxLength={6} required autoComplete="one-time-code" placeholder="메일로 받은 6자리 숫자"/></label>}
              {delivery && <p className="auth-notice" role="status">{delivery.notice}</p>}
              <label htmlFor="password">{reset?"새 비밀번호":"비밀번호"}<input id="password" name="password" type="password" required minLength={needsCode ? 8 : undefined} autoComplete={needsCode?"new-password":"current-password"} placeholder={needsCode ? "영문·숫자·기호를 섞어 8자 이상" : "비밀번호를 입력해 주세요"} value={password} onChange={e=>setPassword(e.target.value)}/></label>
              {needsCode && <StrengthMeter password={password} email={email}/>}
              {needsCode && <label htmlFor="confirmation">비밀번호 확인<input id="confirmation" name="confirmation" type="password" required minLength={8} autoComplete="new-password" placeholder="비밀번호를 한 번 더 입력해 주세요" aria-describedby={error ? "password-error" : undefined}/></label>}
              {error && <p id="password-error" className="auth-error" role="alert">{error}</p>}
              <button className="primary-button auth-submit" type="submit" disabled={busy}>{copy[mode].submit}</button>
              {mode==="login" && <p className="auth-switch"><Link href={authLink("/reset")}>비밀번호를 잊으셨나요?</Link></p>}
              <p className="auth-switch">{reset ? "비밀번호가 기억나셨나요?" : signup ? "이미 계정이 있으신가요?" : "아직 계정이 없으신가요?"} <Link href={authLink(signup||reset ? "/login" : "/signup")}>{signup||reset ? "로그인" : "회원가입"}</Link></p>
            </form>
          )}
        </section>
        <p className="auth-footer-note">한 단원씩, 나의 속도로 꾸준히.</p>
      </div>
    </main>
  );
}
