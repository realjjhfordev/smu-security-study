# 기능 색인

작업할 ID를 찾았으면 해당 파일만 읽는다. 모든 기능의 상세를 연속으로 읽을 필요는 없다.

현재 상태는 2026-12-01 기준이다. GitHub `main`의 PR #12 병합본을 기준으로 구현 상태를 적었다. 운영에서 직접 확인한 범위와 로컬 검증 근거는 [검증 기록](../working/quality-results.md)에 있다. 세부 명세의 최초 판정은 이력으로 남기며, 최신 단계별 수용시험 결과는 [시험 색인](../tests/INDEX.md)에서 확인한다.

| ID | 기능 | 담당 | 작업 단계 | 현재 상태 |
| --- | --- | --- | --- | --- |
| [FR-AUTH-01](auth/FR-AUTH-01.md) | 이메일 회원가입 | 안재우 | [M01](../milestones/M01.md) | 운영 핵심 흐름 확인 |
| [FR-AUTH-02](auth/FR-AUTH-02.md) | 로그인 | 안재우 | [M01](../milestones/M01.md) | 운영 핵심 흐름 확인 |
| [FR-AUTH-03](auth/FR-AUTH-03.md) | 로그아웃 | 안재우 | [M01](../milestones/M01.md) | 운영 핵심 흐름 확인 |
| [FR-AUTH-04](auth/FR-AUTH-04.md) | 접근 권한과 로그인 상태 확인 | 안재우 | [M01](../milestones/M01.md) | 구현 · 로컬 계정 격리 확인 |
| [FR-LRN-01](lrn/FR-LRN-01.md) | 단원과 개념요약 조회 | 정재호 | [M02](../milestones/M02.md) | 학습 화면 구현 · 자료 검사 확인 |
| [FR-LRN-02](lrn/FR-LRN-02.md) | 개념 검색과 범위 필터 | 정재호 | [M02](../milestones/M02.md) | 학습 화면 구현 · 자료 검사 확인 |
| [FR-LRN-03](lrn/FR-LRN-03.md) | 관련 기출문제와 개념 연결 | 정재호 | [M02](../milestones/M02.md) | 학습 화면 구현 · 자료 검사 확인 |
| [FR-LRN-04](lrn/FR-LRN-04.md) | 학습 완료 표시 | 정재호 | [M03](../milestones/M03.md) | 계정 기반 구현 · 현장 검수 대기 |
| [FR-QST-01](qst/FR-QST-01.md) | 문제 검색과 범위 선택 | 윤도경 | [M02](../milestones/M02.md) | 학습 화면 구현 · 자료 검사 확인 |
| [FR-QST-02](qst/FR-QST-02.md) | 공통 문제 화면과 답안 선택 | 윤도경 | [M02](../milestones/M02.md) | 구현 · 정답·해설 제출 후 반환 |
| [FR-QST-03](qst/FR-QST-03.md) | 서버 채점과 답안 저장 | 윤도경 및 곽다인 | [M02](../milestones/M02.md) | 운영 핵심 흐름 확인 |
| [FR-QST-04](qst/FR-QST-04.md) | 정답 해설과 재풀이 | 윤도경 | [M02](../milestones/M02.md) | 운영 핵심 흐름 확인 |
| [FR-REV-01](rev/FR-REV-01.md) | 개인 풀이 기록과 복습 목록 | 곽다인 | [M03](../milestones/M03.md) | 계정 기반 구현 · 현장 검수 대기 |
| [FR-REV-02](rev/FR-REV-02.md) | 개념별 첫 풀이 정답률과 취약 판정 | 곽다인 | [M03](../milestones/M03.md) | 계정 기반 구현 · 현장 검수 대기 |
| [FR-REV-03](rev/FR-REV-03.md) | 학습 대시보드 | 곽다인 및 정재호 | [M03](../milestones/M03.md) | 계정 기반 구현 · 현장 검수 대기 |
| [FR-AI-01](ai/FR-AI-01.md) | 선택 답안에 대한 AI 추가 해설 | 정유민 | [M04](../milestones/M04.md) | 운영 Gemini 추가 해설 생성 확인 |
| [FR-AI-02](ai/FR-AI-02.md) | 같은 출제포인트의 보완문제 생성 | 정유민 및 윤도경 | [M04](../milestones/M04.md) | 운영 Gemini로 생성·채점 확인 · 난이도 3종(PR #30) 운영 동작 확인 |
| [FR-AI-03](ai/FR-AI-03.md) | AI 요청 상태와 한도 관리 | 정유민 | [M04](../milestones/M04.md) | 서버 한도·오류 안내 구현 · 전체 한도 검수 대기 |
| [FR-CHL-01](chl/FR-CHL-01.md) | 대결방 생성 | 이재윤 | [M05](../milestones/M05.md) | 구현 · 5라운드 다계정 검사 |
| [FR-CHL-02](chl/FR-CHL-02.md) | 초대 링크·코드와 참가 | 이재윤 | [M05](../milestones/M05.md) | 구현 · 5라운드 다계정 검사 |
| [FR-CHL-03](chl/FR-CHL-03.md) | 라운드 답안과 득점 | 이재윤 및 윤도경 | [M05](../milestones/M05.md) | 구현 · 5라운드 다계정 검사 |
| [FR-CHL-04](chl/FR-CHL-04.md) | 대결 결과와 내 방 목록 | 이재윤 | [M05](../milestones/M05.md) | 구현 · 5라운드 다계정 검사 |
| [FR-COM-01](com/FR-COM-01.md) | 게시글 목록과 상세 조회 | 안재우 | [M06](../milestones/M06.md) | 구현 · 로컬 게시판 통합 검사 확인 |
| [FR-COM-02](com/FR-COM-02.md) | 게시글 작성 | 안재우 | [M06](../milestones/M06.md) | 구현 · 로컬 게시판 통합 검사 확인 |
| [FR-COM-03](com/FR-COM-03.md) | 게시글 수정과 삭제 | 안재우 | [M06](../milestones/M06.md) | 구현 · 로컬 게시판 통합 검사 확인 |
| [FR-COM-04](com/FR-COM-04.md) | 댓글 작성과 조회 | 안재우 | [M06](../milestones/M06.md) | 구현 · 로컬 게시판 통합 검사 확인 |
| [FR-SYS-01](sys/FR-SYS-01.md) | 화면 이동과 주소 상태 복원 | 정재호 및 전원 | [M07](../milestones/M07.md) | 주소 상태 복원 구현 · 실제 기기 검수 대기 |
| [FR-SYS-02](sys/FR-SYS-02.md) | 학습 자료 등록과 연결 검증 | 정재호 | [M02](../milestones/M02.md) | 703문항 검사 및 공개 응답 표본 확인 |
| [FR-PLN-01](pln/FR-PLN-01.md) | 시험 목표와 공부 가능 일정 입력 | 팀에서 배정 | [M08](../milestones/M08.md) | 구현 · 로컬 일정 저장·완료 이력 확인 |
| [FR-PLN-02](pln/FR-PLN-02.md) | 시험과 목표에 맞는 커리큘럼 추천 | 팀에서 배정 | [M08](../milestones/M08.md) | 추천 구현 · KCA 출제기준 매핑 검토 중 |
| [FR-PLN-03](pln/FR-PLN-03.md) | 학습 캘린더 조회와 계획 수정 | 팀에서 배정 | [M08](../milestones/M08.md) | 구현 · 로컬 일정 저장·완료 이력 확인 |
| [FR-MOCK-01](mock/FR-MOCK-01.md) | 기존 문제은행에서 모의고사 생성 | 팀에서 배정 | [M09](../milestones/M09.md) | 구현 · 로컬 모의고사 통합 검사 확인 |
| [FR-MOCK-02](mock/FR-MOCK-02.md) | 모의고사 풀이·일괄 채점과 결과 조회 | 팀에서 배정 | [M09](../milestones/M09.md) | 구현 · 로컬 모의고사 통합 검사 확인 |
| [FR-COM-05](com/FR-COM-05.md) | 스터디그룹 만들기와 참여(C) | 팀에서 배정 | [M06](../milestones/M06.md) | 선택 기능 구현 · 로컬 그룹 권한 검사 확인 |
| [FR-COM-06](com/FR-COM-06.md) | 스터디그룹 채팅(C) | 팀에서 배정 | [M06](../milestones/M06.md) | 선택 기능 구현 · 로컬 그룹 권한 검사 확인 |

## 추가 기능(2026-12-01~02)

교수 피드백 범위 밖에서 팀이 추가한 기능이다. [M10](../milestones/M10.md)에서 관리한다. 상태 근거는 [검증 기록](../working/quality-results.md)에 있다.

| ID | 기능 | 담당 | 작업 단계 | 현재 상태 |
| --- | --- | --- | --- | --- |
| [FR-AUTH-05](auth/FR-AUTH-05.md) | 이메일 인증번호 가입 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 통합 검사 · 운영 SMTP 발송 확인 대기 |
| [FR-AUTH-06](auth/FR-AUTH-06.md) | 비밀번호 재설정 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 통합 검사 확인 |
| [FR-AUTH-07](auth/FR-AUTH-07.md) | 로그인 시도 제한과 비밀번호 강도 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 통합 검사 확인 |
| [FR-REV-04](rev/FR-REV-04.md) | 문제 북마크 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 통합 검사 확인 |
| [FR-REV-05](rev/FR-REV-05.md) | 오답노트 인쇄·PDF | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · PDF 출력 확인 |
| [FR-REV-06](rev/FR-REV-06.md) | 단원별 약점 지도 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 화면 확인 |
| [FR-REV-07](rev/FR-REV-07.md) | 오늘의 문제·연속 학습·시험 D-day | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 단위 검사 확인 |
| [FR-REV-08](rev/FR-REV-08.md) | 학습 XP·티어·주간 랭킹·도전과제 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 XP 하나로 통일 · `test:xp` 확인 |
| [FR-LRN-05](lrn/FR-LRN-05.md) | 보안 용어 사전과 통합 검색 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 용어 설명 검수 대기 |
| [FR-QST-05](qst/FR-QST-05.md) | 문제 오류 신고 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 통합 검사 확인 |
| [FR-QST-06](qst/FR-QST-06.md) | 비회원 체험 문제 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 통합 검사 확인 |
| [FR-SYS-03](sys/FR-SYS-03.md) | 다크 모드와 로딩 표시 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 헤드리스 화면 확인 |
| [FR-SYS-04](sys/FR-SYS-04.md) | 앱 설치(PWA)와 링크 미리보기 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 운영 응답 확인 · 실기기 대기 |
| [FR-ADM-01](adm/FR-ADM-01.md) | 관리자 운영 대시보드 | 팀에서 배정 | [M10](../milestones/M10.md) | 구현 · 서버 권한 검사 확인 |
