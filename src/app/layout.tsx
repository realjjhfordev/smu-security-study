import type { Metadata, Viewport } from "next";
import Link from "next/link";
import Image from "next/image";
import "./globals.css";
import HeaderAuth from "@/components/HeaderAuth";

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
      <head><script dangerouslySetInnerHTML={{ __html: themeScript }} /></head>
      <body>
        <a className="skip-link" href="#main-content">본문으로 이동</a>
        <header className="site-header">
          <div className="container header-inner">
            <Link className="brand" href="/" aria-label="정보보안기사 필기 학습 플랫폼 홈">
              <Image className="school-signature" src="/brand/sangmyung-signature.jpg" alt="상명대학교 SANGMYUNG UNIVERSITY" width={1000} height={286} unoptimized />
              <span className="brand-divider" aria-hidden="true" />
              <span>정보보안기사 <span className="brand-sub">학습 플랫폼</span></span>
            </Link>
            <HeaderAuth/>
          </div>
        </header>
        {children}
        <footer className="site-footer container">
          <span>정보보안기사 필기 학습 플랫폼</span>
          <span>상명대 캡스톤 프로젝트 · UI 체험판</span>
        </footer>
      </body>
    </html>
  );
}
