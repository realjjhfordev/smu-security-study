import type { Metadata, Viewport } from "next";
import "./globals.css";
import HeaderAuth from "@/components/HeaderAuth";
import BrandLink from "@/components/BrandLink";

const siteUrl = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "https://smu-security-study.vercel.app";

export const metadata: Metadata = {
  title: {
    default: "정보보안기사 필기 학습 플랫폼",
    template: "%s | 정보보안기사 필기 학습 플랫폼",
  },
  description: "단원별 개념요약으로 시작하는 정보보안기사 필기 학습. 상명대 캡스톤 프로젝트.",
  metadataBase: new URL(siteUrl),
  applicationName: "정보보안기사 학습 플랫폼",
  appleWebApp: { capable: true, title: "보안기사", statusBarStyle: "default" },
  openGraph: {
    type: "website", locale: "ko_KR", siteName: "정보보안기사 학습 플랫폼",
    title: "정보보안기사 학습 플랫폼 · 상명대",
    description: "7 PART · 42 SECTION 개념학습과 703문항 문제은행. 오답노트, 모의고사, 학습 플래너까지.",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "정보보안기사 학습 플랫폼 · 수뭉이" }],
  },
  twitter: { card: "summary_large_image", images: ["/og.png"] },
};
export const viewport: Viewport = {
  themeColor: [{ media: "(prefers-color-scheme: light)", color: "#0e207f" }, { media: "(prefers-color-scheme: dark)", color: "#0b1230" }],
};
// Runs before paint so the saved (or system) theme applies without a flash.
const themeScript = `try{var t=localStorage.getItem("smu-theme");if(!t)t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t}catch(e){}`;

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /><link rel="stylesheet" href="/fonts/pretendard/pretendard.css" /></head>
      <body>
        <a className="skip-link" href="#main-content">본문으로 이동</a>
        <header className="site-header">
          <div className="container header-inner">
            <BrandLink className="brand" label="대시보드로 가기 · 정보보안기사 학습 플랫폼">
              <span className="brand-mark" aria-hidden="true">
                <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z"/><path d="m8.8 12.2 2.2 2.2 4.3-4.6"/></svg>
              </span>
              <span className="brand-text"><b>정보보안기사</b><span className="brand-sub">학습 플랫폼</span></span>
            </BrandLink>
            <HeaderAuth/>
          </div>
        </header>
        {children}
        <footer className="site-footer container">
          <span>정보보안기사 필기 학습 플랫폼</span>
          <span>상명대 캡스톤 프로젝트</span>
        </footer>
      </body>
    </html>
  );
}
