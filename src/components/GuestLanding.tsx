"use client";
import Link from "next/link";
import {sections} from "@/content/curriculum";
import {previewQuestions} from "@/lib/preview";
import {useCatalog} from "./Catalog";
import InlineText from "./InlineText";

const features = [
  {icon:"📘", title:"42개 단원 개념요약", body:"7개 PART를 시험 범위 순서대로 정리했어요. 보안 용어는 마우스만 올리면 뜻이 보여요."},
  {icon:"✅", title:"서버 채점과 해설", body:"답과 확신도를 고르면 바로 채점하고, 해설과 법령 근거, 연결된 개념까지 보여 줘요."},
  {icon:"🗺️", title:"약점 지도와 오답노트", body:"단원별 정답률을 색으로 보여 주고, 틀린 문제를 정답·해설과 함께 PDF로 뽑을 수 있어요."},
  {icon:"📝", title:"실전 모의고사", body:"5과목 100문항을 과목별 20문항씩 출제하고, 평균·과락 기준으로 합격 여부를 판정해요."},
  {icon:"✨", title:"AI 튜터", body:"틀린 문제를 내 답에 맞춰 다시 설명하고, 같은 개념의 새 문제를 만들어 줘요."},
  {icon:"📅", title:"시험일 맞춤 계획", body:"시험일과 목표를 넣으면 매일 할 분량과 복습 일정을 짜 줘요. 연속 학습과 배지로 꾸준함도 챙겨요."},
];

export default function GuestLanding({onTry,onLearn}:{onTry:(id?:string)=>void;onLearn:()=>void}) {
  const {questions,questionById}=useCatalog();
  const sample=questionById.get(previewQuestions[0]);
  return <div className="landing">
    <section className="landing-hero" aria-labelledby="landing-title">
      <div className="landing-hero-copy">
        <span className="pill">정보보안기사 필기 대비 · 무료</span>
        <h1 id="landing-title">개념부터 실전 모의고사까지,<br/><em>합격까지의 흐름</em>을 한곳에서.</h1>
        <p>읽고, 풀고, 틀린 것만 다시. 수뭉이와 함께 매일 조금씩 쌓아 보세요.</p>
        <div className="landing-cta">
          <Link className="primary-button landing-primary" href="/signup">무료로 시작하기 →</Link>
          <button className="landing-secondary" onClick={()=>onTry()}>로그인 없이 {previewQuestions.length}문제 풀어보기</button>
        </div>
        <small className="landing-note">이메일 인증만 하면 바로 시작 · 결제 정보 필요 없음</small>
      </div>
      <div className="landing-hero-art" aria-hidden="true"/>
    </section>

    <ul className="landing-proof" aria-label="플랫폼 규모">
      <li><strong>{questions.length}</strong><span>문항 문제은행</span></li>
      <li><strong>{sections.length}</strong><span>개 단원 개념요약</span></li>
      <li><strong>5</strong><span>과목 실전 모의고사</span></li>
      <li><strong>AI</strong><span>오답 해설·보완문제</span></li>
    </ul>

    {sample&&<section className="landing-sample panel" aria-labelledby="sample-title">
      <div className="landing-sample-head"><span className="eyebrow">이런 문제가 나와요</span><h2 id="sample-title">지금 바로 한 문제 풀어 볼까요?</h2></div>
      <p className="landing-sample-q preserve-lines"><InlineText text={sample.question}/></p>
      <ol className="landing-sample-options">{sample.options.map(o=><li key={o.number}><button onClick={()=>onTry(sample.id)}><span>{o.number}</span><InlineText text={o.text}/></button></li>)}</ol>
      <small>보기를 누르면 체험 화면에서 채점과 해설을 볼 수 있어요.</small>
    </section>}

    <section className="landing-features" aria-labelledby="features-title">
      <h2 id="features-title">합격에 필요한 건 다 들어 있어요</h2>
      <div className="landing-feature-grid">{features.map(f=><article key={f.title}><span aria-hidden="true">{f.icon}</span><h3>{f.title}</h3><p>{f.body}</p></article>)}</div>
    </section>

    <section className="landing-steps" aria-labelledby="steps-title">
      <h2 id="steps-title">이렇게 공부해요</h2>
      <ol>
        <li><b>개념 읽기</b><span>단원 요약으로 핵심을 먼저 잡아요.</span></li>
        <li><b>문제로 확인</b><span>바로 풀고, 확신도까지 기록해요.</span></li>
        <li><b>틀린 것만 다시</b><span>약점 지도와 오답노트로 빈틈을 메워요.</span></li>
        <li><b>실전 점검</b><span>모의고사로 과락 없이 합격선을 넘겨요.</span></li>
      </ol>
    </section>

    <section className="landing-final">
      <h2>오늘 첫 문제부터 시작해 볼까요?</h2>
      <p>가입하면 풀이 기록, 오답노트, 모의고사, AI 튜터를 모두 쓸 수 있어요.</p>
      <div className="landing-cta"><Link className="primary-button landing-primary" href="/signup">무료로 시작하기 →</Link><button className="landing-secondary on-dark" onClick={onLearn}>개념 먼저 둘러보기</button></div>
    </section>
  </div>;
}
