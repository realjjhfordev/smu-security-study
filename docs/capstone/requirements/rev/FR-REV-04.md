# FR-REV-04 문제 북마크

- 우선순위: 추가 기능(2026-12-01) · 세부 기준은 A/B/C 등급([등급 정의](../../common/scope.md))
- 담당: 팀에서 배정
- 작업 체크: [M10](../../milestones/M10.md)에서 관리
- 현재 상태(2026-12-01): 구현 · 서버 통합 검사와 화면 확인
- 완료 판정: 아래 A 기준을 모두 충족하면 기능 완료로 체크한다. B·C는 판정 열만 갱신한다.

## 필요한 문서만 읽기

- 선행·관련 요구사항: [FR-QST-02](../qst/FR-QST-02.md), [FR-REV-05](../rev/FR-REV-05.md)

## 시작 조건

로그인 사용자가 문제 화면이나 복습 화면에 있다.

## 입력

문제 ID, 북마크 여부.

## 처리 흐름

1. 문제 카드의 ☆ 버튼으로 북마크를 켜고 끈다.
2. 서버가 문제 ID를 확인하고 계정별 목록을 저장한다.
3. 복습·분석 화면에 북마크 목록과 풀기·해제 버튼을 보여 준다.

## 출력과 저장

`records(kind=bookmark)`에 계정당 문제 ID 배열 하나를 저장한다. 프로필 응답에 포함된다.

## 예외 처리

없는 문제 ID는 거절한다. 저장 실패 시 화면 상태를 되돌리고 안내한다.

## 수용 기준

| 등급 | 기준 | 2026-12-01 판정 |
| --- | --- | --- |
| A | 북마크한 문제가 다시 로그인해도 목록에 남는다. | 충족 |
| A | 다른 계정에는 보이지 않는다. | 충족 |

판정 근거는 `npm run test:server`, `npm run test:daily`, 헤드리스 Chromium 화면 확인이다. [검증 기록](../../working/quality-results.md)

## 구현 위치

src/app/api/study/route.ts(`bookmark`), src/components/StudyTools.tsx(BookmarkList), src/components/QuestionPractice.tsx
