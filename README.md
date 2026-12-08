# 정보보안기사 필기 학습 플랫폼

상명대학교 컴퓨터과학과 6인 캡스톤프로젝트입니다. 정보보안기사 필기를 위한 개념 학습·기출 풀이·복습·AI 보완 학습을 지원하는 웹 서비스를 만듭니다. 개발 범위에는 시험 종목과 목표에 맞춘 학습 캘린더, 기존 문제은행을 활용한 랜덤 모의고사, 퀴즈 대결, 정보공유 게시판이 포함됩니다.

- 배포 주소: https://smu-security-study.vercel.app
- 제출 목표: 2027년 3월

**12월 6일 운영 점검**에서 테스트 계정으로 학습·복습, 실제 Gemini 생성·채점, 주간 랭킹과 실시간 대결방을 확인했습니다. 두 계정 간 대결과 관리자 처리는 별도 DB에서 검증했습니다. [기능별 검증 결과](docs/capstone/working/quality-results.md)

비회원은 첫 화면에서 체험 문제로 이동할 수 있습니다. 로그인 후에는 시작 가이드, 학습 랭킹(티어·주간 순위)과 도전과제를 볼 수 있습니다. 문제 화면에서는 숫자 1~4로 답을, Q/W/E로 확신도를 선택하고 Enter로 제출합니다. 모바일에서는 하단 메뉴의 더보기에서 퀴즈 대결과 나머지 학습 도구를 엽니다.

## 문서

| 문서 | 내용 |
| --- | --- |
| [마일스톤](마일스톤.md) | 단계별 할 일과 진행 상태. 작업을 시작할 때 여기서 출발합니다 |
| [요구사항 분석서](docs/capstone/README.md) | 필수 기능 33개·선택 기능 2개·추가 기능 14개, 비기능·데이터·업무 규칙과 수용시험 24개 |
| [M10 추가 기능](docs/capstone/milestones/M10.md) | 이메일 인증, 학습 도구, 학습 랭킹·도전과제, AI 난이도 선택, 체험·다크 모드·PWA, 관리자 대시보드 |
| [기능 색인](docs/capstone/requirements/INDEX.md) | 기능별 담당자와 현재 구현 상태 |
| [시험 색인](docs/capstone/tests/INDEX.md) | 수용시험 절차와 공통 준비 |
| [AI 작업 안내](docs/capstone/AI-작업안내.md) | Claude·Codex 등에 작업을 맡길 때 읽힐 규칙 |

수용 기준에는 A(시연 필수)·B(권장)·C(여유 시) 등급이 있습니다. 각 단계에서 A 기준부터 구현합니다.

## 교수 피드백 반영 범위

| 영역 | 개발 범위 |
| --- | --- |
| 학습 일정관리 · 필수 | 시험 종류(정보보안기사·산업기사), 시험일, 하루 공부 시간, 공부 가능 날짜, 목표를 입력하면 날짜별 커리큘럼을 추천합니다. [학습 일정관리](docs/capstone/milestones/M08.md) |
| 모의고사 · 필수 | 단원별 문제은행에서 사용자가 지정한 수만큼 무작위로 뽑아 한 번에 풀고 제출·채점합니다. [랜덤 모의고사](docs/capstone/milestones/M09.md) |
| 커뮤니티 | 정보공유 게시판과 댓글은 필수입니다. 스터디그룹 만들기·참여와 그룹 채팅도 구현했습니다. [커뮤니티](docs/capstone/milestones/M06.md) |

## 주요 기능

| 영역 | 기능 |
| --- | --- |
| 개념학습 | 7 PART · 42 SECTION 개념요약, 검색·필터, 관련 문제 연결, 학습 완료 표시, 보안 용어 52개 뜻 보기 |
| 문제풀이 | 703문항 서버 채점, 확신도, 해설·법령 근거, 북마크, 문제 오류 신고, 비회원 체험 5문제 |
| 복습·분석 | 첫 풀이 정답률, 복습 목록, 단원별 약점 지도, 오답노트 인쇄·PDF |
| 대시보드 | 시작 가이드, 오늘의 문제 3개, 연속 학습일, 시험 D-day, 학습 통계, 학습 랭킹(티어 방패·주간 1~3위 시상대·내 순위), 도전과제 16종 |
| AI 학습 | Gemini 추가 해설, 난이도(더 쉽게·비슷하게·더 어렵게)를 고르는 보완문제 생성·채점 |
| 시험 준비 | 학습 일정 추천 캘린더, 랜덤 모의고사 |
| 함께 공부 | 1:1 퀴즈 대결(초대 링크 복사), 정보공유 게시판·댓글, 스터디그룹·채팅 |
| 계정·보안 | 이메일 인증번호 가입, 비밀번호 재설정, 로그인 시도 제한, 비밀번호 강도 검사, 세션 쿠키(HttpOnly·SameSite) |
| 디자인 | Pretendard 글꼴, 색 역할(남색=구조·금색=보상·초록/빨강=정오답), 밝은 사이드바, 라이트·다크 모드, 동작 줄이기 설정 존중 |
| 사용성 | 비회원 소개 화면(체험 문제·가입 안내), 신규 회원 시작 가이드, 문제풀이 단축키(1–4·Q/W/E·Enter·←→), 모바일 하단 탭바, `Ctrl+K` 통합 검색, 다크 모드, 로딩 스켈레톤, 홈 화면 설치(PWA), 링크 미리보기 |
| 운영 | 관리자 대시보드: 가입·학습 통계, 정답률 낮은 문제, 신고 처리 |

## 정보보안기사 문제 등록 기준

문제를 등록할 때는 학습 단원의 PART를 선택합니다. 실전 모의고사와 일정 추천은 이 PART를 아래 다섯 과목으로 묶습니다.

| 기사 필기 과목 | 문제은행 PART | 실전 100문항 |
| --- | --- | ---: |
| 1. 정보보안일반 · 암호학 · 접근제어 | 1·2·3 합산 | 20 |
| 2. 시스템보안 | 4 | 20 |
| 3. 네트워크보안 | 5 | 20 |
| 4. 애플리케이션보안 | 6 | 20 |
| 5. 정보보안관리 및 법규 | 7 | 20 |

1과목 안에서 PART별 문항 수는 회차마다 달라질 수 있습니다. 실전 회차는 평균 60점 이상이고 모든 과목이 40점 이상이면 합격권으로 표시합니다. 일정 추천은 직접 입력한 과목별 점수를 우선하고, 입력이 비어 있으면 같은 종목에서 해당 과목을 3문항 이상 푼 가장 최근 회차의 점수를 사용합니다.

## 현재 상태

2026-12-08 PR #32에서 퀴즈 대결 대기실에 초대 링크 복사 버튼을 추가했습니다. 변경은 `src/components/QuizDuel.tsx` 한 파일이고 서버·DB·대결 규칙은 그대로입니다. Node.js 24에서 `typecheck`, 로컬에서 `build`와 `test:community`가 통과했습니다. [검증 기록](docs/capstone/working/quality-results.md#2026-12-08-퀴즈-대결-초대-링크-복사pr-32)

2026-12-06 기준 PR #30까지 main에 병합해 Vercel 운영에 배포했습니다. 자동 검사 10종(`typecheck`, `test:content`, `test:questions`, `test:planner`, `test:daily`, `test:xp`, `test:dom`, `test:server`, `test:browser`, `test:community`)이 모두 통과했고, AI 보완문제 난이도 선택은 운영 Gemini로 동작을 확인했습니다. [실행 범위와 결과](docs/capstone/working/quality-results.md)

이전 기록: 2026-12-01 기준 PR #18까지 main에 병합했습니다. Vercel 운영 주소에서 과목별 20문항 출제와 최근 모의고사 성적을 이용한 추천 안내를 확인했습니다. 로컬 운영 빌드에서 직접 제출한 회차의 배정·채점 결과는 [검증 기록](docs/capstone/working/quality-results.md#정보보안기사-과목-분류-재검증)에 있습니다.

그 이전 PR #12 병합본에서는 운영에서 가입·로그인·서버 채점·재로그인 후 기록 유지·Gemini 추가 해설을 확인했습니다.

공개 개념·게시판과 체험 문제 5개는 로그인 없이 볼 수 있고, 가입 후 일반 문제·모의고사·퀴즈 대결을 서버에서 채점할 수 있습니다. 계정별 풀이·학습 완료·일정과 게시글·댓글·그룹 채팅은 운영 환경의 Neon PostgreSQL에 저장됩니다. 로컬 실행에서는 SQLite를 사용할 수 있습니다. 기존 게스트 기록은 브라우저에 남겨 두며 새 계정에는 자동으로 가져오지 않습니다.

시험 일정은 문제은행 PART 분류를 바탕으로 추천합니다. 시험일에 적용되는 공식 출제기준과 42개 단원의 전체 매핑은 검토가 필요합니다. 추가 해설과 보완문제는 아래 AI 환경 변수를 설정했을 때 생성됩니다.

Q001~Q527은 기존 PART 1~6 문제입니다. Q528~Q703은 제공받은 정보보호론 문항의 출제 포인트를 바탕으로 변형한 PART 7 연습문제입니다. 법령 일반은 SECTION 39에 연결하며, 관련 법령을 2026년 11월 30일 기준으로 확인할 수 있도록 채점 후 해설에 근거 링크를 표시합니다. 계정별 문제 풀이 기록은 서버 저장을 바탕으로 복습과 최초 정답률을 집계합니다.

## 역할

| 담당 | 영역 |
| --- | --- |
| 정재호(팀장) | 공통 환경·배포, 개념 콘텐츠, 전체 연결 |
| 안재우 | 회원·접근 권한, 게시판 |
| 윤도경 | 문제 풀이 화면, 채점 |
| 곽다인 | 기록 저장, 복습·분석 |
| 정유민 | AI 추가 해설·보완문제 |
| 이재윤 | 퀴즈 대결 |

## 개발

Node.js 24.x, npm, Git을 사용합니다. 설치 버전은 `package-lock.json`으로 통일합니다.

```sh
npm ci
npm run dev        # http://localhost:3000
```

| 명령 | 용도 |
| --- | --- |
| `npm run typecheck` | 타입 검사 |
| `npm run test:content` | 개념 자료 검사 |
| `npm run test:questions` | 문제 자료 검사(번호 중복, 보기 4개, 정답 범위, 개념 연결) |
| `npm run test:planner` | 추천 범위·시간·복습 간격 검사 |
| `npm run test:daily` | 오늘의 문제·연속 학습·D-day·용어 매칭·비밀번호 규칙, 학습 배지 조건 검사 |
| `npm run test:xp` | 첫 정답·복습 보상, 한국 날짜와 주간 경계, 과목 매핑, 티어·도전과제 검사 |
| `npm run test:dom` | React 화면 동작 검사(jsdom, 703문항 제출 포함) |
| `npm run test:server -- http://127.0.0.1:3002` | 실행 중인 앱의 인증번호·재설정·계정·채점·권한·관리자·일정·커뮤니티 통합 검사 |
| `npm run test:community` | 별도 로컬 DB에서 두 계정으로 게시판·채팅·퀴즈 대결·관리자 흐름 검사 |
| `npm run test:browser` | 실행 중인 앱을 Playwright로 여는 화면 검사(`BASE_URL` 지정) |
| `npm run build` | 운영 빌드 |

Windows PowerShell에서 npm 실행 정책 오류가 나면 `npm.cmd`를 사용합니다. 자세한 환경 기록은 [공용 환경 기록](docs/capstone/working/setup.md)에 있습니다.

### 팀 프로토타입 실행

- 로컬 개발에서는 기본 DB로 `.study-data/study.sqlite`를 사용합니다. `STUDY_DB_PATH`에 다른 경로를 지정할 수 있습니다. 파일은 첫 서버 요청에서 생성됩니다.
- **Vercel 운영 배포**는 연결된 Neon의 `POSTGRES_URL`을 사용합니다. `DATABASE_URL`도 지원합니다. 변수는 Production에 적용하고 Node.js 24를 선택하세요. 첫 요청에서 필요한 테이블을 만듭니다. 로컬 SQLite에 저장된 기록은 별도로 유지됩니다. 운영에서 AI 학습을 쓰려면 `GEMINI_API_KEY`와 `STUDY_AI_MODEL`도 Vercel의 Production에 등록하세요.
- **인증번호 메일**은 무료 Gmail SMTP로 보냅니다. Gmail에서 2단계 인증을 켜고 [앱 비밀번호](https://myaccount.google.com/apppasswords)를 만든 뒤, Vercel의 Production·Preview에 `SMTP_USER`(Gmail 주소)와 `SMTP_PASS`(16자리 앱 비밀번호)를 등록하세요. 하루 약 500통까지 보낼 수 있습니다. 둘 다 없으면 `RESEND_API_KEY`를 쓰고, 그것도 없으면 로컬에서는 서버 콘솔에 인증번호를 출력합니다.
- **관리자**는 `ADMIN_EMAILS`에 쉼표로 적은 이메일 계정입니다. 해당 계정으로 로그인하면 사이드바에 '관리자' 메뉴가 생깁니다.
- Gemini AI는 선택 설정입니다. [Google AI Studio](https://aistudio.google.com/app/apikey)에서 API 키를 발급받고, [Gemini API 가격표](https://ai.google.dev/gemini-api/docs/pricing)와 프로젝트 한도에서 **무료 티어를 지원하는 모델**을 확인하세요. 비용을 피하려면 무료 프로젝트에서 결제를 활성화하지 마세요. [무료 티어 제한](https://ai.google.dev/gemini-api/docs/rate-limits)은 모델·프로젝트에 따라 달라집니다.
- 저장소 루트의 `.env.local` 또는 서버 환경 설정에 `GEMINI_API_KEY`와 `STUDY_AI_MODEL`을 설정하고 서버를 재시작하세요. 모델 값에는 `models/` 접두사 없이 모델 ID만 넣으세요. 키는 서버에서만 사용합니다. 호스팅 환경에서 외부 요청을 제한하는 경우 `generativelanguage.googleapis.com`으로 HTTPS 요청이 허용되어야 합니다.
- 설정 후 로그인해서 문제를 한 번 제출하고 **추가 해설** 또는 **보완문제 생성**을 누르세요. 키가 없거나 Gemini 한도에 도달해도 기본 채점과 해설을 사용할 수 있습니다.
- 통합 시험은 계정과 기록을 생성하므로 별도 DB로 실행하세요. 시험 서버에는 인증번호를 응답에 돌려주는 `MAIL_DEV_ECHO=1`(Vercel에서는 무시)과 관리자 검사용 `ADMIN_EMAILS=admin@example.test`를 줍니다.

```sh
npm run build
STUDY_DB_PATH=/tmp/smu-integration.sqlite MAIL_DEV_ECHO=1 ADMIN_EMAILS=admin@example.test npm run start -- --port 3002
# 다른 터미널
npm run test:server -- http://127.0.0.1:3002
BASE_URL=http://127.0.0.1:3002 npm run test:browser
```

테스트 서버에 Gemini 키와 모델을 설정한 경우 `TEST_LIVE_GEMINI=1 npm run test:server -- http://127.0.0.1:3002`로 실제 해설과 보완문제를 한 건씩 생성하고 채점 결과의 저장을 확인할 수 있습니다. 두 요청이 Gemini 사용량에 포함됩니다.

로그인 상태는 클릭·키 입력·스크롤 등의 활동을 기준으로 유지됩니다. 열린 탭의 주기적 조회는 시간을 연장하지 않습니다. 기존 7일 세션으로 로그인한 사용자는 새 정책 배포 후 한 번 다시 로그인해야 합니다. 세션 경계 테스트는 로컬 서버와 같은 임시 SQLite 경로를 `STUDY_DB_PATH`로 지정해 `test:browser`를 실행합니다.

현재 정책: 이메일 인증번호 가입(10분 유효·5회 오답 무효·60초 재전송), 비밀번호 8자 이상·'보통' 강도 이상, 로그인 시도 이메일별 15분 10회·IP별 15분 30회, 무활동 30분 또는 로그인 후 최대 8시간 세션, 한국 날짜 기준 AI 계정당 10회·서비스 전체 100회, 문제 신고 계정당 하루 10건. 결정 이력은 [D01·D02·D11](docs/capstone/common/decisions.md)에 있습니다.

## 주요 파일

| 경로 | 내용 |
| --- | --- |
| `src/components/StudyApp.tsx` | 메뉴·대시보드·복습 등 전체 화면 |
| `src/components/QuestionPractice.tsx` | 문제 검색과 풀이, 북마크·신고, 체험 모드 |
| `src/components/StudyTools.tsx` | 오늘의 문제·D-day, 약점 지도, 북마크, 오답노트, 신고, 통합 검색 |
| `src/components/AdminPanel.tsx` | 관리자 대시보드 |
| `src/components/XpPanel.tsx` | 학습 랭킹: 티어 방패, 주간 시상대·순위, 도전과제 |
| `src/components/QuizDuel.tsx` | 1:1 실시간 퀴즈 대결(대기실·점수판·라운드) |
| `src/components/AIPractice.tsx` | AI 추가 해설, 난이도별 보완문제 생성·채점, AI 학습 기록 |
| `src/components/GuestLanding.tsx`, `src/components/StartGuide.tsx`, `src/components/MobileTabBar.tsx` | 비회원 소개 화면, 신규 회원 시작 가이드, 모바일 하단 탭바 |
| `src/components/AuthForm.tsx` | 가입·로그인·비밀번호 재설정과 인증번호·강도 표시 |
| `src/components/HeaderAuth.tsx` | 로그인 상태 헤더, 다크 모드 전환, 서비스 워커 등록 |
| `src/app/api/study/route.ts` | 모든 서버 기능(인증·채점·기록·관리자) |
| `src/lib/server/mail.ts` | 인증번호 메일 발송(Gmail SMTP·Resend) |
| `src/lib/daily.ts`, `src/lib/password-strength.ts`, `src/lib/preview.ts`, `src/lib/progress.ts` | 오늘의 문제·연속 학습, 비밀번호 규칙, 체험 문제 목록, 학습 배지 조건 |
| `src/content/glossary.ts` | 보안 용어 사전 |
| `src/components/LessonContent.tsx` | 개념요약 본문 |
| `src/content/curriculum.ts` | PART·SECTION 목차 |
| `src/content/lessons/` | 단원별 개념요약 |
| `src/content/questions.ts` | 전체 문제은행과 PART 1~6 문항 |
| `src/content/part7-questions.ts` | PART 7 정보보호론 변형 176문항과 법령 근거 |
| `tests/` | 자료·단위·화면·서버 통합 검사 스크립트 |
| `public/sw.js`, `src/app/manifest.ts`, `public/og.png` | PWA 오프라인 지원, 앱 설치 정보, 링크 미리보기 이미지 |
| `public/fonts/pretendard/` | Pretendard 가변 글꼴(SIL OFL, 필요한 글자 조각만 내려받음) |

## 규칙

- `main`에 직접 올리지 않고 개인 브랜치에서 작업한 뒤 PR로 합칩니다.
- 비밀번호, 인증 코드, API 키, Gmail 앱 비밀번호, `.env` 파일은 Git에 올리지 않습니다.
- 작업을 끝내면 해당 기능 파일의 수용 기준 판정과 마일스톤 작업 기록을 갱신합니다.

## XP, 학습 랭킹과 도전과제

로그인 후 대시보드에서 누적 XP와 티어, 주간 상위 10명과 내 순위, 도전과제 진행도를 확인할 수 있습니다. 일반 문제의 첫 정답은 10 XP, 이전에 틀렸거나 확신이 없었던 문제를 한국 날짜 기준 다른 날 맞히면 5 XP를 지급합니다. 두 보상은 각각 문제당 한 번이며 같은 제출에서 함께 받을 수 있습니다. 기존 일반 풀이 기록도 당시 풀이 날짜로 반영합니다.

주간 랭킹은 한국 시간 월요일 0시에 시작하며, 같은 점수는 공동 순위입니다. 누적 XP 기준으로 브론즈(0), 실버(100), 골드(500), 플래티넘(1,500), 다이아(3,500)로 승급합니다. 도전과제는 16종입니다. 서버 4종(첫 정답, 약점 복습, 공식 5과목 학습, 서로 다른 문제 100개 정답)에 학습 배지 12종(문제 수, 10연속 정답, 단원 완료, PART 정복, 3·7·30일 연속 학습, 모의고사)을 더해 진행 링으로 보여 줍니다. XP는 서버 XP 하나만 표시합니다. 보상 규칙은 `npm run test:xp`, 학습 배지는 `npm run test:daily`로 검증합니다.

## AI 보완문제 난이도

문제를 채점한 뒤 AI 튜터에서 **더 쉽게 · 비슷하게 · 더 어렵게** 중 하나를 골라 같은 개념의 새 문제를 만들 수 있습니다. 더 쉽게는 핵심 개념 하나를 묻는 정의·구분형, 더 어렵게는 사례형 적용이나 비슷한 개념 비교 문제로 만듭니다. 오답이면 '더 쉽게', '확실해요'로 맞혔으면 '더 어렵게'를 추천합니다. 한 풀이마다 난이도별 1문항씩 만들 수 있고, 문항마다 하루 AI 사용 횟수(10회)가 1회 줄어듭니다. 이전에 만든 보완문제는 '비슷하게'로 표시됩니다.

PR 미리보기(Preview) 배포에서 AI를 쓰려면 Vercel 환경변수 `GEMINI_API_KEY`·`STUDY_AI_MODEL`을 Preview 환경에도 적용해야 합니다.

## 실시간 1:1 퀴즈 대결

로그인 후 **퀴즈 대결 → 방 만들기**에서 초대 링크나 방 코드를 친구에게 전달합니다. 대기 화면의 **초대 링크 복사** 버튼을 누르면 링크가 클립보드에 복사됩니다. 브라우저가 자동 복사를 막으면(http 접속, 일부 앱 내 브라우저) 링크 전체를 선택해 두고 직접 복사하도록 안내합니다. 두 사람이 입장하면 방장이 시작합니다. 중복 없는 무작위 객관식 5문제를 한 문제씩 함께 풀며, 서버가 먼저 접수한 정답에 1점을 줍니다. 각자 한 번만 답할 수 있고 둘 다 틀리거나 45초가 지나면 무득점입니다. 라운드 사이에는 해설을 읽고 방장이 다음 문제를 엽니다. 마지막에는 승패와 5문제의 내 답·해설을 확인할 수 있습니다. 방 상태는 약 1초 간격으로 갱신하며, 새로고침 후 같은 방으로 돌아올 수 있습니다. 대결 점수는 해당 경기에서만 집계합니다.
