# 공용 개발 환경 기록

M00에서 실제 설정을 확인한 사람이 채운다. 값이 없는 항목은 미확인이다. 비밀값은 기록하지 않는다.

| 항목 | 현재 확인값 | 확인자·일자 |
| --- | --- | --- |
| 저장소 | https://github.com/realjjhfordev/smu-security-study | 기존 프로젝트 정보 |
| 배포 주소 | https://smu-security-study.vercel.app/ | 2026-12-01 운영 확인 |
| 팀원 로컬 폴더 예시 | C:\smu-security-study | Windows 예시 |
| 기준 커밋·브랜치 | main `edd2bcf` · PR #12 병합 | 2026-12-01 |
| Node·패키지 관리 도구 버전 | Node.js 24.x(package.json engines), npm, package-lock.json 사용 | 2026-11-16 |
| 의존성 설치 명령 | `npm ci` (Windows PowerShell 실행 정책 오류 시 `npm.cmd ci`) | 2026-11-16 |
| 개발 실행 명령 | `npm run dev` → http://localhost:3000 | 2026-11-16 |
| 타입·빌드·자료 검사 명령 | `npm run typecheck`, `npm run test:content`, `npm run test:questions`, `npm run build` — 모두 통과 | 2026-11-16 |
| DB·인증 | Vercel 운영 Neon PostgreSQL · 앱 이메일·비밀번호 로그인 · 로컬 SQLite | 2026-12-01 운영 확인 |
| AI 연동 | Gemini API · 모델은 서버 설정에서 지정 · 실제 한도는 AI Studio 기준 | 2026-12-01 운영 추가 해설 확인 |

## 환경 변수 목록

| 변수 이름 | 사용 위치 | 필수 기능 | 설정하는 곳 | 누락 시 동작 |
| --- | --- | --- | --- | --- |
| `POSTGRES_URL` | 서버 | Vercel 계정·학습 기록 및 공유 기능 | Neon 연동 · Vercel Production | Vercel에서 DB 기능을 사용하려면 설정 필요 |
| `STUDY_DB_PATH` | 서버 | 선택 · 로컬 SQLite 파일 경로 | 로컬 환경 | 기본 `.study-data/study.sqlite` 사용 |
| `GEMINI_API_KEY` | 서버 비밀값 | Gemini AI 학습 | Vercel Production · Codex HTTP 시크릿 | 기본 채점과 해설 사용 가능 |
| `STUDY_AI_MODEL` | 서버 | Gemini 모델 ID | Vercel Production · Codex 환경 변수 | Gemini 설정 안내 표시 |
| `SMTP_USER` | 서버 | 인증번호 메일 발신 Gmail 주소 | Vercel Production·Preview | Resend로 대체, 둘 다 없으면 Vercel에서 가입 불가 |
| `SMTP_PASS` | 서버 비밀값 | Gmail 앱 비밀번호 16자리(2단계 인증 필요) | Vercel Production·Preview | 위와 같음 |
| `SMTP_HOST`·`SMTP_PORT` | 서버 | 선택 · 다른 SMTP 서버 | 필요할 때만 | `smtp.gmail.com`·`465` |
| `RESEND_API_KEY`·`MAIL_FROM` | 서버 비밀값 | 선택 · Resend 발송(무료 발신 주소는 계정 소유자에게만 전달) | Vercel | SMTP가 없을 때만 사용 |
| `ADMIN_EMAILS` | 서버 | 관리자 이메일 목록(쉼표 구분) | Vercel Production | 관리자 메뉴 없음 |
| `MAIL_DEV_ECHO` | 서버 | 로컬 시험 전용 · 인증번호를 응답에 포함 | 로컬 통합 시험만 | Vercel에서는 무시 |

## 재현 기록

설치 → 실행 → 연결 → 빌드를 확인한 환경과 결과를 적는다. 비밀번호·API 키는 적지 않는다.

2026-12-01에는 Vercel 운영에서 가입·로그인·채점·재로그인 후 기록 유지·Gemini 해설 생성을 확인했다. [검증 기록](quality-results.md)
