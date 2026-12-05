import Link from "next/link";
import BrandLink from "./BrandLink";
import StudyIcon from "@/components/StudyIcon";
import MobileTabBar from "./MobileTabBar";

const tabs = ["대시보드", "개념학습", "문제풀이", "복습·분석", "AI 학습", "퀴즈 대결", "게시판", "회원", "시험 일정", "모의고사"];

const labels: Record<string, string> = { "회원": "로그인 · 가입" };

export default function StudySidebar({ active, onNavigate, signedIn = false, admin = false }: { active: string; onNavigate?: (tab: string) => void; signedIn?: boolean; admin?: boolean }) {
  return (
    <>
    <aside className="sidebar">
      <BrandLink className="sidebar-title" label="대시보드로 가기"><span>SM</span><div>SECURITY STUDY<small>정보보안기사 학습 공간</small></div></BrandLink>
      <p className="nav-caption">LEARNING MENU</p>
      <nav aria-label="주 메뉴">
        {(admin ? [...tabs, "관리자"] : tabs).map((tab, index) => {
          if (tab === "회원" && signedIn) return null;
          const content = <><StudyIcon index={index}/>{labels[tab] ?? tab}</>;
          const current = active === tab ? "page" as const : undefined;
          const className = active === tab ? "nav-active" : "";
          if (tab === "회원" || !onNavigate) {
            return <Link key={tab} href={tab === "회원" ? "/login" : `/?view=${encodeURIComponent(tab)}`} aria-current={current} className={className}>{content}</Link>;
          }
          return <button key={tab} onClick={() => onNavigate(tab)} aria-current={current} className={className}>{content}</button>;
        })}
      </nav>
      <div className="sidebar-note"><span className="sidebar-star" aria-hidden="true">✦</span><strong>나의 속도로, 꾸준히</strong><p>개념을 이해하고<br/>문제로 확인해 보세요.</p><span className="pill">7 PART · 42 SECTION</span></div>
    </aside>
    <MobileTabBar tabs={(admin ? [...tabs, "관리자"] : tabs).filter(tab => !(tab === "회원" && signedIn))} active={active} onNavigate={onNavigate} labels={labels}/>
    </>
  );
}
