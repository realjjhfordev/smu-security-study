import type { Question } from './questions';

// Supplied information security theory questions. Legal sources checked on 2026-11-30.
export const part7Questions: Question[] = [
  {
    "id": "Q528",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형",
    "question": "내부 점검에서 발견한 권한 회수 지연의 원인을 제거하고 절차를 개정했다. PDCA의 어느 단계인가?",
    "options": [
      { "number": 1, "text": "Do" },
      { "number": 2, "text": "Plan" },
      { "number": 3, "text": "Act" },
      { "number": 4, "text": "Check" }
    ],
    "answer": 3,
    "explanation": "점검 결과를 반영해 원인을 시정하고 관리체계를 개선하는 활동은 Act에 해당한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q529",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형",
    "question": "서버실의 물리적 보안 통제를 점검한다. 이 점검의 범위에서 가장 벗어난 것은?",
    "options": [
      { "number": 1, "text": "반출 장비의 승인 확인" },
      { "number": 2, "text": "정전 대비 전원 보호" },
      { "number": 3, "text": "출입구의 방문자 확인" },
      { "number": 4, "text": "운영 프로그램 변경 승인" }
    ],
    "answer": 4,
    "explanation": "변경 승인은 시스템 변경을 관리하는 통제다. 출입, 전원과 장비 반출은 시설·장비의 물리적 보호에 해당한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q530",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형",
    "question": "상위 보안정책을 이행하려고 모든 부서가 따라야 할 최소 암호화 사양을 정했다. 이 문서의 성격은?",
    "options": [
      { "number": 1, "text": "작업 절차서" },
      { "number": 2, "text": "정책 선언문" },
      { "number": 3, "text": "권고 지침" },
      { "number": 4, "text": "표준" }
    ],
    "answer": 4,
    "explanation": "표준은 정책을 구현할 의무 기준을 구체화한다. 절차서는 실제 작업 순서를 설명한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q531",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형",
    "question": "신규 서버라면 업무 중요도와 관계없이 적용할 최소 보안 설정 묶음을 무엇이라 하는가?",
    "options": [
      { "number": 1, "text": "보안정책 선언문" },
      { "number": 2, "text": "업무별 상세 절차서" },
      { "number": 3, "text": "위험 수용 기준" },
      { "number": 4, "text": "베이스라인" }
    ],
    "answer": 4,
    "explanation": "베이스라인은 대상 시스템들이 공통으로 충족해야 하는 출발 수준을 정한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q532",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "(가) 핵심 업무에 쓰이는 시스템을 찾아 보안성 상실 시 업무 영향을 따졌다. (나) 그 자산의 위협·취약점·기존 통제를 고려해 위험 수준을 판정했다. 각 활동을 순서대로 고르면?",
    "options": [
      { "number": 1, "text": "위험 수용 → 위협 식별" },
      { "number": 2, "text": "자산 식별·가치 평가 → 위험 평가" },
      { "number": 3, "text": "보호대책 선정 → 자산 분류" },
      { "number": 4, "text": "취약점 분석 → 위험 이전" }
    ],
    "answer": 2,
    "explanation": "(가)는 무엇을 보호해야 하며 그 가치가 얼마인지 판단하는 활동이다. (나)는 자산과 위협·취약점 분석 결과를 종합해 위험 수준을 판단하는 활동이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q533",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "단전이 발생하면 무정전전원장치가 없는 서버실의 정산 서버가 꺼질 수 있다. 이 사례에서 취약성에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "외부 전력 공급 중단" },
      { "number": 2, "text": "예비 전원 부재" },
      { "number": 3, "text": "정산 서버" },
      { "number": 4, "text": "예상 매출 손실" }
    ],
    "answer": 2,
    "explanation": "자산은 정산 서버, 위협 사건은 단전이다. 피해를 가능하게 한 약점은 예비 전원이 없다는 점이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q534",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "전사 공통 통제를 먼저 적용하고 핵심 결제 시스템에는 별도로 상세 분석을 수행했다. 어떤 접근법인가?",
    "options": [
      { "number": 1, "text": "기준 접근법만 적용" },
      { "number": 2, "text": "비정형 접근법만 적용" },
      { "number": 3, "text": "복합 접근법" },
      { "number": 4, "text": "전 자산 상세 분석법" }
    ],
    "answer": 3,
    "explanation": "공통 기준의 신속성과 중요 자산에 대한 상세 분석을 결합했다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q535",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "기관이 처음으로 정보자산 대장을 만든다. 자산 식별 과정에서 누락을 줄이는 작업 순서는?",
    "options": [
      { "number": 1, "text": "자산 목록 확정 → 조사 범위 확정 → 자산 조사" },
      { "number": 2, "text": "자산 중요도 등급 확정 → 자산 목록 작성 → 조사 범위 확정" },
      { "number": 3, "text": "조사 범위 확정 → 범위 안의 자산 조사 → 조사 결과로 자산 목록 작성" },
      { "number": 4, "text": "조사 범위 확정 → 자산 목록 확정 → 실제 자산 조사" }
    ],
    "answer": 3,
    "explanation": "먼저 대상 업무와 조직 경계를 정하고 그 안에서 자산을 조사한다. 확인된 자산으로 목록을 작성해야 조사 범위와 대장이 일치한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q536",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "다음 중 손실 규모를 금액으로 추정하는 데 가장 직접적으로 활용할 자료는?",
    "options": [
      { "number": 1, "text": "워크숍의 중요도 색상표" },
      { "number": 2, "text": "위협 간 상대 순위" },
      { "number": 3, "text": "과거 사고별 손실액과 연간 발생 횟수" },
      { "number": 4, "text": "전문가의 상·중·하 평정" }
    ],
    "answer": 3,
    "explanation": "사고 비용과 빈도는 정량 분석에 쓰인다. 나머지는 상대적 등급이나 순위를 중심으로 판단한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q537",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "정산 마감일에 전산실이 정전된다는 조건을 주고 업무별 파급 효과를 토의했다. 이 분석 방법은?",
    "options": [
      { "number": 1, "text": "시나리오법" },
      { "number": 2, "text": "과거 손실액 평균법" },
      { "number": 3, "text": "수학적 기대손실 계산" },
      { "number": 4, "text": "델파이법" }
    ],
    "answer": 1,
    "explanation": "가정한 사건의 전개와 결과를 추론하므로 시나리오 분석이다. 델파이법은 전문가의 익명·반복 의견 수렴이 특징이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q538",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "팀 A는 익명 전문가 설문을 반복했고 팀 B는 지난 5년간 기록된 사고 비용을 분석했다. 순서대로 옳은 것은?",
    "options": [
      { "number": 1, "text": "과거자료 분석법·시나리오법" },
      { "number": 2, "text": "시나리오법·델파이법" },
      { "number": 3, "text": "델파이법·과거자료 분석법" },
      { "number": 4, "text": "비용편익법·순위결정법" }
    ],
    "answer": 3,
    "explanation": "반복적인 전문가 합의는 델파이법, 관측한 사건 기록을 토대로 손실을 예측하는 방법은 과거자료 분석법이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q539",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "위험관리 담당자가 사이버 보험을 제안했다. 이 조치의 효과를 가장 정확히 설명한 것은?",
    "options": [
      { "number": 1, "text": "사고가 발생할 가능성을 0으로 만든다." },
      { "number": 2, "text": "보험 가입으로 모든 관리 책임이 이전된다." },
      { "number": 3, "text": "계약 범위 내 사고의 금전적 부담을 이전한다." },
      { "number": 4, "text": "위험을 유발하는 업무 자체를 중단한다." }
    ],
    "answer": 3,
    "explanation": "보험은 손실의 일부를 전가한다. 사고 원인이나 조직의 관리 책임까지 없어지는 것은 아니다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q540",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "소액 손실은 승인받아 감수하고, 다른 고위험 서비스는 제공을 종료했다. 두 대응의 순서는?",
    "options": [
      { "number": 1, "text": "회피·감소" },
      { "number": 2, "text": "감소·전가" },
      { "number": 3, "text": "수용·회피" },
      { "number": 4, "text": "전가·수용" }
    ],
    "answer": 3,
    "explanation": "잔여 위험을 감수하기로 결정하면 수용이고, 원인이 되는 활동을 없애면 회피다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q541",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "계정 도용의 가능성을 낮추기 위해 다중 인증을 적용했다. 이 대응은?",
    "options": [
      { "number": 1, "text": "위험 전가" },
      { "number": 2, "text": "위험 회피" },
      { "number": 3, "text": "위험 수용" },
      { "number": 4, "text": "위험 감소" }
    ],
    "answer": 4,
    "explanation": "업무는 계속하면서 통제로 발생 가능성을 낮추므로 위험 감소다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q542",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "장애 한 번의 예상 손실이 1,200만 원이고 평균적으로 4년에 한 번 발생한다. 연간 예상 손실액은?",
    "options": [
      { "number": 1, "text": "300만 원" },
      { "number": 2, "text": "1,200만 원" },
      { "number": 3, "text": "4,800만 원" },
      { "number": 4, "text": "48만 원" }
    ],
    "answer": 1,
    "explanation": "연간 예상 손실액(ALE)은 단일 예상 손실액(SLE)과 연간 발생률(ARO)의 곱이다. 1,200만 원에 0.25를 곱한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q543",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "결제 시스템이 멈춘 동안 임시 접수 창구로 주문을 받고 복구 후 대조하기로 했다. 이 절차를 포괄하는 계획은?",
    "options": [
      { "number": 1, "text": "정보시스템 재해복구계획(DRP)" },
      { "number": 2, "text": "보안사고의 기술적 증거 수집 계획" },
      { "number": 3, "text": "업무연속성계획" },
      { "number": 4, "text": "서버 백업매체의 순환 계획" }
    ],
    "answer": 3,
    "explanation": "BCP는 비상시 핵심 업무를 계속하기 위한 인력·업무 절차·대체 자원까지 포함한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q544",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "프로젝트 범위를 정한 뒤 복구 전략을 선택하기 전에 핵심 업무의 중단 영향을 조사하려 한다. 적절한 활동은?",
    "options": [
      { "number": 1, "text": "업무영향분석" },
      { "number": 2, "text": "운영 전환 승인" },
      { "number": 3, "text": "백업 매체 폐기" },
      { "number": 4, "text": "복구 훈련 종료 평가" }
    ],
    "answer": 1,
    "explanation": "업무영향분석으로 우선 복구할 업무와 자원 의존성을 파악한 뒤 필요한 복구 전략을 선택한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q545",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "월요일 전체 백업 후 매일 ‘월요일 전체 백업 이후 변경된 모든 파일’을 저장한다. 목요일 시점 복구에 필요한 조합은?",
    "options": [
      { "number": 1, "text": "목요일 차등본 하나" },
      { "number": 2, "text": "화요일부터 목요일까지의 차등본만" },
      { "number": 3, "text": "월요일 전체본과 목요일 차등본" },
      { "number": 4, "text": "월요일 전체본과 수요일 차등본만" }
    ],
    "answer": 3,
    "explanation": "차등 백업은 마지막 전체 백업 이후의 변경분을 누적하므로 전체본과 복구할 시점의 차등본을 사용한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q546",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "업무가 중단된 뒤 2시간 안에 서비스를 재개하고, 직전 10분까지의 데이터 손실은 허용한다. 지표 연결은?",
    "options": [
      { "number": 1, "text": "RPO 2시간·RTO 10분" },
      { "number": 2, "text": "RTO 2시간·RPO 10분" },
      { "number": 3, "text": "RTO 2시간·MTBF 10분" },
      { "number": 4, "text": "MTBF 2시간·RPO 10분" }
    ],
    "answer": 2,
    "explanation": "RTO는 재개까지 허용하는 목표 시간, RPO는 복구해야 하는 데이터의 목표 시점이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q547",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "대체센터에 전원·냉방·공간만 확보하고 서버와 저장장치는 사고 후 반입한다. 어느 유형인가?",
    "options": [
      { "number": 1, "text": "콜드 사이트" },
      { "number": 2, "text": "웜 사이트" },
      { "number": 3, "text": "핫 사이트" },
      { "number": 4, "text": "미러 사이트" }
    ],
    "answer": 1,
    "explanation": "콜드 사이트는 기반 시설 중심이라 장비 반입과 설치에 시간이 필요하다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q548",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "주센터와 원격센터가 정상 시에도 동시에 서비스를 처리한다. 이 구성을 가장 잘 나타내는 것은?",
    "options": [
      { "number": 1, "text": "수동 장비 반입형 콜드 사이트" },
      { "number": 2, "text": "데이터 복원 후 사용하는 웜 사이트" },
      { "number": 3, "text": "액티브-액티브 미러 사이트" },
      { "number": 4, "text": "백업 테이프 보관소" }
    ],
    "answer": 3,
    "explanation": "두 센터가 동시에 운영되는 미러 구성은 한쪽 장애 때 다른 쪽이 서비스를 이어받을 수 있다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q549",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "업무영향분석 보고서에 가장 직접적으로 필요한 항목은?",
    "options": [
      { "number": 1, "text": "복구센터에 설치할 장비의 상세 배선도" },
      { "number": 2, "text": "업무별 허용 중단시간과 의존 자원" },
      { "number": 3, "text": "개별 백업 매체의 반출입 서명 기록" },
      { "number": 4, "text": "장애조치 스크립트의 개별 실행 명령" }
    ],
    "answer": 2,
    "explanation": "BIA는 중단에 따른 시간별 업무 피해와 복구 우선순위·자원 의존성을 평가한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q550",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "과거 미국의 운영체제 보안 평가기준인 TCSEC에 관한 설명으로 옳은 것은?",
    "options": [
      { "number": 1, "text": "보호 수준을 D·C·B·A 계열로 구분했다." },
      { "number": 2, "text": "조직의 개인정보 생명주기를 인증했다." },
      { "number": 3, "text": "보증 수준을 EAL1~EAL7로 구분했다." },
      { "number": 4, "text": "유럽 각국의 평가기준을 통합했다." }
    ],
    "answer": 1,
    "explanation": "TCSEC는 미국의 기밀성 중심 평가기준이다. EAL은 공통평가기준에서 사용하는 보증등급이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q551",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "서로 다른 평가기준과 용어를 연결한 것 중 맞는 것은?",
    "options": [
      { "number": 1, "text": "TCSEC — B1 레이블 보안" },
      { "number": 2, "text": "CC — C2 통제된 접근 보호" },
      { "number": 3, "text": "ITSEC — A1 검증 설계" },
      { "number": 4, "text": "TCSEC — EAL5" }
    ],
    "answer": 1,
    "explanation": "B1은 TCSEC에서 보안 레이블과 강제적 접근통제를 다루는 등급이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q552",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "TCSEC에서 보안 설계를 형식적으로 검증하는 최상위 등급의 표기는?",
    "options": [
      { "number": 1, "text": "C2" },
      { "number": 2, "text": "D" },
      { "number": 3, "text": "B3" },
      { "number": 4, "text": "A1" }
    ],
    "answer": 4,
    "explanation": "A1은 검증된 설계(Verified Design) 등급이다. B3보다 설계 검증과 보증 요건이 높다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q553",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "유럽 국가들이 각기 다른 보안제품 평가기준을 조화시키려고 마련한 기준은?",
    "options": [
      { "number": 1, "text": "ITSEC" },
      { "number": 2, "text": "COBIT" },
      { "number": 3, "text": "TCSEC" },
      { "number": 4, "text": "ISMS-P" }
    ],
    "answer": 1,
    "explanation": "ITSEC는 유럽의 정보기술 보안평가기준으로 기능과 보증의 구분을 중시했다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q554",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "보호프로파일, 보안목표명세서, 평가대상이라는 용어를 함께 쓰는 국제 제품 평가기준은?",
    "options": [
      { "number": 1, "text": "ISO 22301" },
      { "number": 2, "text": "TCSEC" },
      { "number": 3, "text": "COBIT" },
      { "number": 4, "text": "Common Criteria" }
    ],
    "answer": 4,
    "explanation": "공통평가기준(CC)은 PP·ST·TOE를 사용하며 ISO/IEC 15408 시리즈로 표준화되었다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q555",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "같은 기능을 구현한 두 제품에서 EAL의 차이로 직접 비교할 수 있는 것은?",
    "options": [
      { "number": 1, "text": "제품이 지원하는 보안 기능의 개수" },
      { "number": 2, "text": "실제 환경에서의 사고 발생 확률" },
      { "number": 3, "text": "명시된 보안 요구사항에 대한 보증의 엄격성" },
      { "number": 4, "text": "암호키의 최소 길이" }
    ],
    "answer": 3,
    "explanation": "EAL은 평가 보증 수준이다. 더 높은 등급만으로 기능 수나 모든 환경에서의 안전성을 단정할 수 없다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q556",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "아직 공급자를 정하지 않은 기관이 제품군에 공통인 보안 요구사항을 구현 방식과 독립적으로 적었다. 해당 CC 문서는?",
    "options": [
      { "number": 1, "text": "시험 성적서" },
      { "number": 2, "text": "보안목표명세서(ST)" },
      { "number": 3, "text": "평가대상(TOE)" },
      { "number": 4, "text": "보호프로파일(PP)" }
    ],
    "answer": 4,
    "explanation": "PP는 제품 유형에 공통인 보안 요구사항을 제시한다. ST는 구체적인 평가대상을 기술한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q557",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "이미 평가된 PP에 부합한다고 주장하는 제품을 평가한다. 대상 제품과 보안 요구를 명시해 제품 평가의 기준으로 사용하는 문서는?",
    "options": [
      { "number": 1, "text": "평가대상(TOE)" },
      { "number": 2, "text": "보호프로파일(PP)" },
      { "number": 3, "text": "보안목표명세서(ST)" },
      { "number": 4, "text": "보증등급(EAL)" }
    ],
    "answer": 3,
    "explanation": "ST에서 TOE와 보안 요구사항, PP에 대한 적합성 주장을 확인하고 제품의 충족 여부를 평가한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q558",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "ISMS-P 인증의 법정 수행 주체를 구분하려 한다. 별도로 지정받은 인증기관 외에 인증 자체를 수행하는 기관으로 고시에 명시된 곳은?",
    "options": [
      { "number": 1, "text": "중앙전파관리소" },
      { "number": 2, "text": "한국인터넷진흥원" },
      { "number": 3, "text": "한국지능정보사회진흥원" },
      { "number": 4, "text": "개인정보 분쟁조정위원회" }
    ],
    "answer": 2,
    "explanation": "고시는 한국인터넷진흥원 또는 인증기관이 인증기준 적합성을 증명하는 것으로 인증을 정의한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제2조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000244750"
      }
    ]
  },
  {
    "id": "Q559",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "위험을 식별하고 보호대책을 선정한 다음 이 대책을 구현하고 운영 현황을 관리한다. 뒤의 활동은 어떤 단계인가?",
    "options": [
      { "number": 1, "text": "관리체계 점검 및 개선" },
      { "number": 2, "text": "위험 관리" },
      { "number": 3, "text": "관리체계 운영" },
      { "number": 4, "text": "관리체계 기반 마련" }
    ],
    "answer": 3,
    "explanation": "선정한 보호대책의 구현·공유와 운영 현황 관리는 관리체계 운영에 속한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q560",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "인증을 준비하면서 자산별 위협과 취약성을 파악하고 위험을 평가해 대응 대책을 고른다. 해당 분야는?",
    "options": [
      { "number": 1, "text": "위험 관리" },
      { "number": 2, "text": "관리체계 기반 마련" },
      { "number": 3, "text": "접근통제" },
      { "number": 4, "text": "물리 보안" }
    ],
    "answer": 1,
    "explanation": "인증기준은 자산 식별, 현황·흐름 분석, 위험 평가 및 보호대책 선정을 위험 관리로 묶는다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q561",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "ISMS-P 심사에서 ‘인증 및 권한관리’의 증적으로 적절한 것은?",
    "options": [
      { "number": 1, "text": "반출 장비의 물리 봉인 목록" },
      { "number": 2, "text": "보호구역의 소화설비 점검표" },
      { "number": 3, "text": "서버실 온습도 기록" },
      { "number": 4, "text": "임직원 계정별 권한을 주기적으로 검토한 기록" }
    ],
    "answer": 4,
    "explanation": "계정 생성·변경·회수와 접근권한 검토 기록은 인증 및 권한관리의 통제 증적이다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q562",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "웹서비스에 대량 트래픽이 몰렸다. 공격 트래픽을 우회·정제해 정상 요청을 전달하는 지원 방식은?",
    "options": [
      { "number": 1, "text": "웹 소스 취약점 점검" },
      { "number": 2, "text": "웹셸 파일 탐지" },
      { "number": 3, "text": "디스크 무결성 검사" },
      { "number": 4, "text": "DDoS 사이버대피소" }
    ],
    "answer": 4,
    "explanation": "사이버대피소는 트래픽을 우회해 공격성 트래픽을 걸러 내고 정상 트래픽을 서비스로 전달한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q563",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "유지보수 협력사가 업무를 종료한다. ISMS-P의 외부자 보안에서 확인할 사항은?",
    "options": [
      { "number": 1, "text": "신규 개발 프로젝트의 테스트·운영 환경 분리 여부" },
      { "number": 2, "text": "협력사의 계정 회수와 자료 반환 여부" },
      { "number": 3, "text": "전산실 비상 전원에 대한 부하 시험 결과" },
      { "number": 4, "text": "일반 직원의 정기 보안 교육 참여율" }
    ],
    "answer": 2,
    "explanation": "계약 종료 시 접근권한을 회수하고 자산과 정보를 반환·폐기했는지 확인해야 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q564",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "일반 ISMS-P 인증 심사에서 개인정보의 수집부터 파기까지 고유한 요구사항을 확인하는 영역은?",
    "options": [
      { "number": 1, "text": "관리체계 기반 마련" },
      { "number": 2, "text": "재해 복구" },
      { "number": 3, "text": "개인정보 처리 단계별 요구사항" },
      { "number": 4, "text": "인증 및 권한관리" }
    ],
    "answer": 3,
    "explanation": "ISMS-P는 관리체계 수립·운영과 보호대책에 더해 개인정보 처리 단계별 보호조치도 평가한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q565",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "정보보호 관리체계 인증을 2026년에 취득했다. 원칙적으로 인증의 유효기간은 얼마인가?",
    "options": [
      { "number": 1, "text": "1년" },
      { "number": 2, "text": "5년" },
      { "number": 3, "text": "2년" },
      { "number": 4, "text": "3년" }
    ],
    "answer": 4,
    "explanation": "정보통신망법은 정보보호 관리체계 인증의 유효기간을 3년으로 정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제47조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J47:0"
      }
    ]
  },
  {
    "id": "Q566",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "사이버 위기경보를 관심에서 심각으로 순차 상향한다. ‘주의’ 바로 다음 단계는?",
    "options": [
      { "number": 1, "text": "심각" },
      { "number": 2, "text": "관심" },
      { "number": 3, "text": "경계" },
      { "number": 4, "text": "예비" }
    ],
    "answer": 3,
    "explanation": "4단계는 관심·주의·경계·심각 순이다. 경계는 주의와 심각 사이 단계다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q567",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "재단이 업무 목적으로 기부자 정보를 이름순으로 정리해 검색한다. 법에서 말하는 ‘개인정보파일’에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "자료 처리를 지시한 업무 담당자" },
      { "number": 2, "text": "재단 자체의 법인등록번호 하나" },
      { "number": 3, "text": "정보주체인 기부자 개인" },
      { "number": 4, "text": "검색이 가능하게 일정한 규칙으로 구성한 기부자 정보 집합" }
    ],
    "answer": 4,
    "explanation": "개인정보파일의 판단 기준은 저장 매체가 아니라 개인정보를 검색하기 쉽게 체계적으로 구성했는지다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제2조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J2:0"
      }
    ]
  },
  {
    "id": "Q568",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "연구자료에서 환자번호를 임의의 코드로 바꾸고 대응표를 따로 두었다. 대응표 없이는 환자를 알아볼 수 없다면 어떤 처리인가?",
    "options": [
      { "number": 1, "text": "영구 파기" },
      { "number": 2, "text": "가명처리" },
      { "number": 3, "text": "정보주체 인증" },
      { "number": 4, "text": "완전한 익명처리" }
    ],
    "answer": 2,
    "explanation": "별도의 추가 정보를 사용하면 개인을 알아볼 수 있으므로 가명처리에 해당한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제2조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J2:0"
      }
    ]
  },
  {
    "id": "Q569",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "OECD 개인정보 가이드라인에서 ‘목적에 맞고 정확하며 필요한 경우 최신인 정보’를 요구하는 원칙은?",
    "options": [
      { "number": 1, "text": "정보의 질 원칙" },
      { "number": 2, "text": "공개 원칙" },
      { "number": 3, "text": "안전성 확보 원칙" },
      { "number": 4, "text": "책임 원칙" }
    ],
    "answer": 1,
    "explanation": "정보의 질 원칙은 이용 목적과의 관련성 및 그 목적에 필요한 정확성·완전성·최신성을 다룬다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q570",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "회원의 전화번호를 정정 요청에 따라 갱신하고 오래된 번호를 연락용 목록에서 제거했다. 가장 직접적으로 구현한 원칙은?",
    "options": [
      { "number": 1, "text": "광고성 정보 발송 동의" },
      { "number": 2, "text": "처리 목적에 필요한 범위의 정확성·완전성·최신성 보장" },
      { "number": 3, "text": "개인정보 국외이전" },
      { "number": 4, "text": "처리위탁 고지" }
    ],
    "answer": 2,
    "explanation": "연락처를 올바르게 유지하는 조치는 개인정보의 정보 품질에 관한 보호 원칙에 해당한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제3조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J3:0"
      }
    ]
  },
  {
    "id": "Q571",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "정보주체가 개인정보 처리 내용을 확인하고자 한다. 법률이 명시한 권리는?",
    "options": [
      { "number": 1, "text": "모든 처리자의 영업비밀을 공개받을 권리" },
      { "number": 2, "text": "자신의 개인정보 처리 여부를 확인하고 열람을 요구할 권리" },
      { "number": 3, "text": "감독기관의 위원을 직접 선임할 권리" },
      { "number": 4, "text": "다른 회원의 구매 내역을 일괄 열람할 권리" }
    ],
    "answer": 2,
    "explanation": "정보주체는 자신의 개인정보 처리 여부를 확인하고 그 정보의 열람 등을 요구할 수 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제4조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J4:0"
      }
    ]
  },
  {
    "id": "Q572",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 보호위원회 위원장과 부위원장의 지위에 관한 설명으로 옳은 것은?",
    "options": [
      { "number": 1, "text": "두 사람 모두 상임위원이다." },
      { "number": 2, "text": "두 사람 모두 국회의장이 임명한다." },
      { "number": 3, "text": "위원장은 비상임위원이다." },
      { "number": 4, "text": "부위원장은 위원 총수에서 제외된다." }
    ],
    "answer": 1,
    "explanation": "법은 위원장과 부위원장 각 1명을 상임위원으로 포함한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제7조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J7:2"
      }
    ]
  },
  {
    "id": "Q573",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 보호에 관한 독립적 사무를 수행하는 보호위원회의 소속과 위원 수를 짝지으면?",
    "options": [
      { "number": 1, "text": "국무총리 소속·9명" },
      { "number": 2, "text": "행정안전부 소속·30명" },
      { "number": 3, "text": "국무총리 소속·30명" },
      { "number": 4, "text": "대통령 소속·9명" }
    ],
    "answer": 1,
    "explanation": "국무총리 소속 중앙행정기관으로 보며 위원 수는 상임위원 2명을 포함해 9명이다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제7조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J7:0"
      },
      {
        "label": "개인정보 보호법 제7조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J7:2"
      }
    ]
  },
  {
    "id": "Q574",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "쇼핑몰이 고객에게 수집·이용 동의를 받으려 한다. 수집 목적·항목·보유기간 외에 고지할 사항은?",
    "options": [
      { "number": 1, "text": "이용자가 보유 기간을 연장할 수 있는 최대 횟수" },
      { "number": 2, "text": "동의 거부권과 거부 시 불이익이 있다면 그 내용" },
      { "number": 3, "text": "최초 수집 시점의 전사 개인정보 보유 총량" },
      { "number": 4, "text": "동의를 철회하려면 드는 위약금의 법정 상한" }
    ],
    "answer": 2,
    "explanation": "수집·이용에 동의하지 않을 수 있다는 점과 불이익이 있는 경우 그 내용을 알려야 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제15조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J15:0"
      }
    ]
  },
  {
    "id": "Q575",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "배송 계약을 이행하는 데 고객 주소 수집이 필요한 상황이다. 적용할 수 있는 수집·이용 근거는?",
    "options": [
      { "number": 1, "text": "정보주체와 체결한 계약의 이행에 필요함" },
      { "number": 2, "text": "배송업체의 마케팅 실적 향상" },
      { "number": 3, "text": "동종업계의 관행만 존재함" },
      { "number": 4, "text": "다른 회원이 대신 동의함" }
    ],
    "answer": 1,
    "explanation": "정보주체와의 계약 이행을 위해 필요한 경우 법이 수집·이용 근거를 둔다. 목적에 필요한 범위로 제한한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제15조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J15:0"
      }
    ]
  },
  {
    "id": "Q576",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "수집 목적을 달성했지만 다른 법령이 거래자료의 보존을 요구한다. 개인정보를 처리하는 방법은?",
    "options": [
      { "number": 1, "text": "모든 회원 자료를 홍보용으로 무기한 활용한다." },
      { "number": 2, "text": "보존 대상만 다른 개인정보와 분리해 저장·관리한다." },
      { "number": 3, "text": "나머지 고객정보의 보유기간도 일괄 연장한다." },
      { "number": 4, "text": "거래자료까지 즉시 복구 불가능하게 삭제한다." }
    ],
    "answer": 2,
    "explanation": "다른 법령의 보존 의무가 있으면 해당 정보는 파기 예외가 되며 다른 개인정보와 분리한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제21조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J21:0"
      }
    ]
  },
  {
    "id": "Q577",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "다음 중 시행령에서 민감정보로 정한 것은?",
    "options": [
      { "number": 1, "text": "제품의 일련번호" },
      { "number": 2, "text": "법인의 사업장 우편번호" },
      { "number": 3, "text": "업무 안내용 대표전화 번호" },
      { "number": 4, "text": "개인의 유전자검사 결과로 얻은 유전정보" }
    ],
    "answer": 4,
    "explanation": "유전자검사 등의 결과로 얻은 유전정보는 민감정보에 포함된다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 시행령 제18조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J18:0"
      }
    ]
  },
  {
    "id": "Q578",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "살아 있는 직원의 다음 기록 중 개인정보 보호법이 민감정보로 명시하는 것은?",
    "options": [
      { "number": 1, "text": "사원번호" },
      { "number": 2, "text": "입사일" },
      { "number": 3, "text": "사내 연락처" },
      { "number": 4, "text": "노동조합 가입 여부" }
    ],
    "answer": 4,
    "explanation": "노동조합·정당의 가입이나 탈퇴에 관한 정보는 민감정보로서 별도의 처리 제한을 받는다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제23조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J23:0"
      }
    ]
  },
  {
    "id": "Q579",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "민감정보와 시행령상 고유식별정보를 차례로 연결한 것은?",
    "options": [
      { "number": 1, "text": "개인의 건강정보·여권번호" },
      { "number": 2, "text": "사원번호·이메일 주소" },
      { "number": 3, "text": "여권번호·건강정보" },
      { "number": 4, "text": "휴대전화 번호·근무 부서" }
    ],
    "answer": 1,
    "explanation": "건강에 관한 정보는 민감정보이고 여권번호는 시행령에 열거된 고유식별정보다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제23조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J23:0"
      },
      {
        "label": "개인정보 보호법 시행령 제19조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J19:0"
      }
    ]
  },
  {
    "id": "Q580",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "업무용 인사시스템의 한 필드를 고유식별정보로 분류하려 한다. 시행령의 열거 대상은?",
    "options": [
      { "number": 1, "text": "직원 채용번호" },
      { "number": 2, "text": "외국인등록번호" },
      { "number": 3, "text": "내부 고객번호" },
      { "number": 4, "text": "사내 자산관리번호" }
    ],
    "answer": 2,
    "explanation": "시행령에는 주민등록번호·여권번호·운전면허번호·외국인등록번호가 열거되어 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 시행령 제19조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J19:0"
      }
    ]
  },
  {
    "id": "Q581",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "회원이 일반 가입 절차에서 주민등록번호 제공에 동의했다. 별도의 법정 예외가 없는 경우 옳은 판단은?",
    "options": [
      { "number": 1, "text": "동의만으로는 주민등록번호를 처리할 수 없다." },
      { "number": 2, "text": "암호화할 예정이면 처리 근거가 생긴다." },
      { "number": 3, "text": "서면 동의면 기간 제한 없이 처리할 수 있다." },
      { "number": 4, "text": "일반정보 동의에 포함하면 처리할 수 있다." }
    ],
    "answer": 1,
    "explanation": "주민등록번호에는 특별한 제한이 있어 구체적인 법령 근거 등 법에서 정한 예외가 필요하다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제24조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J24:2"
      }
    ]
  },
  {
    "id": "Q582",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공개된 광장에 고정형 카메라를 설치하려 한다. 법이 명시한 허용 사유에 해당하는 목적은?",
    "options": [
      { "number": 1, "text": "범죄 예방을 위해 필요한 경우" },
      { "number": 2, "text": "안내판 설치만을 전제로 한 영상 판매" },
      { "number": 3, "text": "행인의 복장에 따른 광고 분류" },
      { "number": 4, "text": "직원의 휴식 모습을 상시 홍보" }
    ],
    "answer": 1,
    "explanation": "공개된 장소의 고정형 영상정보처리기기 설치는 제한되며 범죄 예방·수사의 필요는 열거된 예외에 속한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제25조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J25:0"
      }
    ]
  },
  {
    "id": "Q583",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "배송 업무를 위탁받은 회사가 고객 주소록을 자체 상품 광고에 이용하려 한다. 수탁자로서 옳은 처리는?",
    "options": [
      { "number": 1, "text": "추가 비용을 부담하면 이용한다." },
      { "number": 2, "text": "계약 기간 중이면 자유롭게 이용한다." },
      { "number": 3, "text": "위탁받은 업무 범위를 넘는 이용을 중단한다." },
      { "number": 4, "text": "이용 뒤에 위탁자에게 통보하면 된다." }
    ],
    "answer": 3,
    "explanation": "수탁자는 위탁받은 업무 범위를 초과해 개인정보를 이용하거나 제3자에게 제공할 수 없다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제26조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J26:0"
      }
    ]
  },
  {
    "id": "Q584",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "데이터 이용자가 합리적인 시간·비용·기술을 고려해 다른 정보를 사용해도 개인을 알아볼 수 없다. 법의 적용에 관한 판단은?",
    "options": [
      { "number": 1, "text": "개인정보파일 등록을 마친 뒤에만 법 적용을 제외한다." },
      { "number": 2, "text": "제58조의2의 요건을 충족하면 개인정보 보호법을 적용하지 않는다." },
      { "number": 3, "text": "국내에서 처리하면 식별 가능성과 무관하게 민감정보다." },
      { "number": 4, "text": "개인을 식별할 수 없어도 가명정보 특례만 적용한다." }
    ],
    "answer": 2,
    "explanation": "익명 상태의 판단에는 합리적으로 다른 정보를 사용해도 식별할 수 있는지를 고려한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제58조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J58:2"
      }
    ]
  },
  {
    "id": "Q585",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "서비스의 개인정보 처리방침에서 이용자가 자신의 권리 행사 절차를 찾으려 한다. 포함되어야 할 내용은?",
    "options": [
      { "number": 1, "text": "서버 관리자의 인증 비밀값" },
      { "number": 2, "text": "모든 회원의 동의서 원문" },
      { "number": 3, "text": "임직원 전체의 인사평가 결과" },
      { "number": 4, "text": "정보주체와 법정대리인의 권리·의무 및 행사 방법" }
    ],
    "answer": 4,
    "explanation": "처리방침에는 정보주체와 법정대리인이 권리를 행사하는 방법 등을 명시한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제30조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J30:0"
      }
    ]
  },
  {
    "id": "Q586",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보파일의 보호·관리와 개인정보 보호 교육계획을 총괄하는 법정 직무를 맡았다. 해당 역할은?",
    "options": [
      { "number": 1, "text": "분쟁조정위원장" },
      { "number": 2, "text": "정보주체 대리인" },
      { "number": 3, "text": "개인정보 보호책임자" },
      { "number": 4, "text": "인증심사원" }
    ],
    "answer": 3,
    "explanation": "개인정보 보호책임자의 업무에는 교육계획 수립·시행과 개인정보파일의 보호 및 관리·감독이 포함된다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제31조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J31:0"
      }
    ]
  },
  {
    "id": "Q587",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 보호책임자의 법정 업무에 속하는 예산 관련 활동은?",
    "options": [
      { "number": 1, "text": "개인정보 감독기관의 예산안 최종 의결" },
      { "number": 2, "text": "개인정보 보호에 필요한 전문 인력 관리와 예산 확보" },
      { "number": 3, "text": "다른 처리자에게 부과할 과징금 확정" },
      { "number": 4, "text": "처리자가 속한 산업의 보호 예산 일괄 배분" }
    ],
    "answer": 2,
    "explanation": "제31조제4항은 전문 인력 관리와 예산 확보를 보호책임자의 업무로 명시한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제31조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J31:0"
      }
    ]
  },
  {
    "id": "Q588",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공공기관이 의무 영향평가를 마쳤다. 법에서 결과를 제출하도록 정한 곳은?",
    "options": [
      { "number": 1, "text": "국회도서관" },
      { "number": 2, "text": "개인정보 보호위원회" },
      { "number": 3, "text": "정보시스템 납품사" },
      { "number": 4, "text": "분쟁조정 신청인" }
    ],
    "answer": 2,
    "explanation": "의무 영향평가의 책임 주체는 공공기관의 장이고 결과는 보호위원회에 제출한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      }
    ]
  },
  {
    "id": "Q589",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공공기관의 개인정보 영향평가에서 법률이 명시적으로 고려하도록 한 요소는?",
    "options": [
      { "number": 1, "text": "평가기관과 맺은 용역 계약의 낙찰률" },
      { "number": 2, "text": "파일의 보존 매체를 구입한 회계연도" },
      { "number": 3, "text": "정보주체의 권리를 해칠 가능성과 그 위험 정도" },
      { "number": 4, "text": "유지보수 계약서에 기재된 장비 잔존가액" }
    ],
    "answer": 3,
    "explanation": "처리하는 개인정보의 수, 제3자 제공 여부와 함께 권리 침해 가능성·위험 정도를 고려한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      }
    ]
  },
  {
    "id": "Q590",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공공기관이 전자적으로 처리할 파일을 신설한다. 다른 요건은 같을 때 민감정보가 수반되는 파일의 영향평가 규모 기준은?",
    "options": [
      { "number": 1, "text": "정보주체 5천 명 이상" },
      { "number": 2, "text": "정보주체 5만 명 이상" },
      { "number": 3, "text": "정보주체 50만 명 초과" },
      { "number": 4, "text": "정보주체 100만 명 초과" }
    ],
    "answer": 2,
    "explanation": "구축·운용 또는 변경하려는 파일에서 5만 명 이상의 민감정보 또는 고유식별정보를 처리하면 해당 기준에 든다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 시행령 제35조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J35:0"
      }
    ]
  },
  {
    "id": "Q591",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 유출 통지문을 검토 중이다. 2026년 9월 시행 개정법이 제34조제1항제6호에 명시한 내용은?",
    "options": [
      { "number": 1, "text": "사고 대응 업체들의 입찰 순위" },
      { "number": 2, "text": "다른 피해자의 성명과 주소" },
      { "number": 3, "text": "손해배상 청구·분쟁조정 등 피해자의 법적 권리와 행사 방법" },
      { "number": 4, "text": "유출된 개인정보의 이전 판매가격" }
    ],
    "answer": 3,
    "explanation": "피해자가 배상 청구나 분쟁조정 등 법적 권리를 실제 행사할 수 있도록 관련 정보를 통지한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제34조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J34:0"
      }
    ]
  },
  {
    "id": "Q592",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "고객이 자신의 개인정보가 어떻게 처리되는지 확인하고, 법이 정한 절차에 따라 처리정지를 요구했다. 이 사례와 가장 가까운 개념은?",
    "options": [
      { "number": 1, "text": "인증기관의 감독권" },
      { "number": 2, "text": "개인정보 자기결정권" },
      { "number": 3, "text": "사업자의 자유로운 정보 처분권" },
      { "number": 4, "text": "데이터베이스 소유권" }
    ],
    "answer": 2,
    "explanation": "정보주체의 열람·처리정지 등 권리는 자신의 개인정보 처리에 관여하는 자기결정권을 구체화한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제4조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J4:0"
      }
    ]
  },
  {
    "id": "Q593",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "만 13세 아동의 법정대리인이 그 아동의 개인정보 열람을 요구한다. 개인정보처리자의 적절한 대응은?",
    "options": [
      { "number": 1, "text": "법정대리인도 법원 판결이 있어야 접수한다." },
      { "number": 2, "text": "아동이 성인이 된 후에만 접수한다." },
      { "number": 3, "text": "열람 절차를 임의로 더 복잡하게 만든다." },
      { "number": 4, "text": "대리 관계를 확인해 법정 절차로 처리한다." }
    ],
    "answer": 4,
    "explanation": "만 14세 미만 아동의 법정대리인은 해당 아동의 개인정보 열람 등 요구를 할 수 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제38조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J38:0"
      }
    ]
  },
  {
    "id": "Q594",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 분쟁조정위원회의 법정 위원 수 상한은 위원장을 포함해 몇 명인가?",
    "options": [
      { "number": 1, "text": "30명" },
      { "number": 2, "text": "9명" },
      { "number": 3, "text": "40명" },
      { "number": 4, "text": "20명" }
    ],
    "answer": 1,
    "explanation": "분쟁조정위원회는 위원장 1명을 포함해 30명 이내로 구성한다. 감독기관인 개인정보 보호위원회의 구성과 구별한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제40조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J40:0"
      }
    ]
  },
  {
    "id": "Q595",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "연령 47세를 ‘40대’로 바꾸고 상세 주소를 시·군 수준으로 넓혔다. 주된 기법은?",
    "options": [
      { "number": 1, "text": "키 교환" },
      { "number": 2, "text": "전자서명" },
      { "number": 3, "text": "범주화·일반화" },
      { "number": 4, "text": "동형암호" }
    ],
    "answer": 3,
    "explanation": "세밀한 값을 더 넓은 범주로 바꿔 정확한 개인 특성을 알아보기 어렵게 한다. 이것만으로 익명성이 보장되지는 않는다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q596",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "행정업무를 전자적으로 처리하는 기본원칙과 전자정부 구현을 직접 목적으로 하는 법은?",
    "options": [
      { "number": 1, "text": "개인정보 보호법" },
      { "number": 2, "text": "전자서명법" },
      { "number": 3, "text": "전자정부법" },
      { "number": 4, "text": "정보통신기반 보호법" }
    ],
    "answer": 3,
    "explanation": "전자정부법은 행정업무 전자화의 기본원칙·절차·추진방법을 정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "전자정부법 제1조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283701#J1:0"
      }
    ]
  },
  {
    "id": "Q597",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "소관 중앙행정기관이 시설 간 상호연계성과 침해 피해 범위를 고려해 주요 기반시설 지정을 검토한다. 이 지정의 직접적인 근거법은?",
    "options": [
      { "number": 1, "text": "지능정보화 기본법" },
      { "number": 2, "text": "정보보호산업의 진흥에 관한 법률" },
      { "number": 3, "text": "정보통신기반 보호법" },
      { "number": 4, "text": "정보통신망 이용촉진 및 정보보호 등에 관한 법률" }
    ],
    "answer": 3,
    "explanation": "기반시설의 지정 기준과 절차는 정보통신기반 보호법 제8조에서 규정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제8조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J8:0"
      }
    ]
  },
  {
    "id": "Q598",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법상 ISMS와 개인정보 보호법상 개인정보보호 인증을 통합 운영할 때 적용하는 고시는?",
    "options": [
      { "number": 1, "text": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시" },
      { "number": 2, "text": "개인정보의 안전성 확보조치 기준" },
      { "number": 3, "text": "전자서명인증업무 운영기준" },
      { "number": 4, "text": "개인정보 영향평가에 관한 고시" }
    ],
    "answer": 1,
    "explanation": "인증 고시의 목적 조항에서 두 법에 따른 인증을 통합 운영하는 근거를 확인할 수 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제1조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000244750"
      }
    ]
  },
  {
    "id": "Q599",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "영리를 목적으로 전기통신사업자의 역무를 이용해 온라인 정보 제공을 매개하는 자는 정보통신망법상 어디에 해당하는가?",
    "options": [
      { "number": 1, "text": "개인정보 분쟁조정위원" },
      { "number": 2, "text": "정보통신서비스 제공자" },
      { "number": 3, "text": "전자서명 평가기관" },
      { "number": 4, "text": "정보통신기반보호위원" }
    ],
    "answer": 2,
    "explanation": "정보통신서비스 제공자에는 전기통신사업자 외에도 영리 목적으로 그 역무를 이용해 정보를 제공·매개하는 자가 포함된다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제2조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J2:0"
      }
    ]
  },
  {
    "id": "Q600",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "주민등록번호 대체수단을 제공할 본인확인기관을 지정할 때 물리·기술·관리적 보호조치와 수행 능력을 심사하는 기관은?",
    "options": [
      { "number": 1, "text": "개인정보 분쟁조정위원회" },
      { "number": 2, "text": "국무조정실" },
      { "number": 3, "text": "중앙전파관리소" },
      { "number": 4, "text": "방송미디어통신위원회" }
    ],
    "answer": 4,
    "explanation": "현행 정보통신망법은 본인확인기관 지정 권한을 방송미디어통신위원회에 둔다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제23조의3",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J23:3"
      }
    ]
  },
  {
    "id": "Q601",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "본인확인기관이 거짓 자료로 지정을 받았음이 밝혀졌다. 정보통신망법상 처분은?",
    "options": [
      { "number": 1, "text": "다음 정기심사까지 처분을 유예해야 한다." },
      { "number": 2, "text": "휴지 기간만 연장해야 한다." },
      { "number": 3, "text": "주의 통지로만 종결해야 한다." },
      { "number": 4, "text": "지정을 취소해야 한다." }
    ],
    "answer": 4,
    "explanation": "거짓이나 부정한 방법으로 지정받은 경우는 임의 업무정지에 그칠 수 없는 필요적 지정취소 사유다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제23조의4",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J23:4"
      }
    ]
  },
  {
    "id": "Q602",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법의 불법정보 유형에 해당하는 사례는?",
    "options": [
      { "number": 1, "text": "서비스가 예약 변경 사실을 한 번 알린다." },
      { "number": 2, "text": "동의한 회원에게 정상적인 로그인 안내를 보낸다." },
      { "number": 3, "text": "상대방에게 공포심을 유발하는 문언을 반복 도달시킨다." },
      { "number": 4, "text": "공공기관이 재난 대응 지침을 게시한다." }
    ],
    "answer": 3,
    "explanation": "공포심이나 불안감을 유발하는 내용을 반복적으로 상대방에게 도달하게 하는 정보가 법에 열거되어 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제44조의7",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J44:7"
      }
    ]
  },
  {
    "id": "Q603",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "대화형 정보처리 시스템이 아동에게 부적절한 내용을 제공하지 않도록 노력할 의무와 관련해 정보통신망법이 정한 연령은?",
    "options": [
      { "number": 1, "text": "만 16세 미만" },
      { "number": 2, "text": "만 19세 미만" },
      { "number": 3, "text": "만 18세 미만" },
      { "number": 4, "text": "만 14세 미만" }
    ],
    "answer": 4,
    "explanation": "제44조의8은 문자·음성으로 사람과 대화하는 시스템 기반 서비스를 만 14세 미만 아동에게 제공하는 경우를 다룬다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제44조의8",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J44:8"
      }
    ]
  },
  {
    "id": "Q604",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법상 정보보호지침을 작성한다. 취지에 맞는 항목은?",
    "options": [
      { "number": 1, "text": "불법 접근을 차단하기 위한 기술적·물리적 보호조치" },
      { "number": 2, "text": "침해사고 손해배상 청구의 소멸시효" },
      { "number": 3, "text": "전자서명인증사업자의 법정 결격 사유" },
      { "number": 4, "text": "정보보호 전문서비스 기업 지정 수수료" }
    ],
    "answer": 1,
    "explanation": "제45조의 정보보호지침은 망의 안정성과 정보 신뢰성을 위한 기술적·물리적 및 관리적 보호조치 등을 다룬다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제45조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J45:0"
      }
    ]
  },
  {
    "id": "Q605",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신서비스 제공자가 법령상 신고 대상인 정보보호 최고책임자를 지정했다. 신고 상대방은?",
    "options": [
      { "number": 1, "text": "국무조정실장" },
      { "number": 2, "text": "행정안전부장관" },
      { "number": 3, "text": "과학기술정보통신부장관" },
      { "number": 4, "text": "개인정보 분쟁조정위원장" }
    ],
    "answer": 3,
    "explanation": "제45조의3은 원칙적으로 대통령령상 기준에 맞는 임원 등을 CISO로 지정하고 과학기술정보통신부장관에게 신고하도록 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제45조의3",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J45:3"
      }
    ]
  },
  {
    "id": "Q606",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "CISO가 법정 총괄업무를 정리하고 있다. 현행 규정에 명시된 항목은?",
    "options": [
      { "number": 1, "text": "국가기관을 대신한 침해사고 행정처분 결정" },
      { "number": 2, "text": "타사 보안책임자의 법정 신고 수리" },
      { "number": 3, "text": "협력업체의 ISMS 인증 적합성에 대한 법정 심의" },
      { "number": 4, "text": "정보보호 인력 관리 및 예산 편성" }
    ],
    "answer": 4,
    "explanation": "정보보호 계획과 위험 평가, 교육·훈련뿐 아니라 필요한 인력 관리와 예산 편성도 CISO의 총괄업무다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제45조의3",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J45:3"
      }
    ]
  },
  {
    "id": "Q607",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "주요정보통신기반시설 보호를 심의하는 위원회의 위원장을 맡는 직위는?",
    "options": [
      { "number": 1, "text": "국무조정실장" },
      { "number": 2, "text": "국가정보원장" },
      { "number": 3, "text": "행정안전부장관" },
      { "number": 4, "text": "한국인터넷진흥원장" }
    ],
    "answer": 1,
    "explanation": "위원회는 국무총리 소속이고 위원장은 국무조정실장이다. 소속과 위원장 직위를 구분한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제3조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J3:0"
      }
    ]
  },
  {
    "id": "Q608",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신기반보호위원회 운영 방식으로 옳은 것은?",
    "options": [
      { "number": 1, "text": "법정 위원 수의 상한은 9명이다." },
      { "number": 2, "text": "위원장은 위원 정수에서 제외한다." },
      { "number": 3, "text": "공공분야와 민간분야를 각각 담당하는 실무위원회를 둔다." },
      { "number": 4, "text": "법은 민간분야 실무위원회만 둔다." }
    ],
    "answer": 3,
    "explanation": "위원장 포함 25명 이내로 구성하고 공공분야와 민간분야 실무위원회를 둔다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제3조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J3:0"
      }
    ]
  },
  {
    "id": "Q609",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "여러 관리기관의 보호대책을 종합·조정하여 소관 분야 보호계획을 수립하는 사람은?",
    "options": [
      { "number": 1, "text": "관계 중앙행정기관의 장" },
      { "number": 2, "text": "각 관리기관의 정보보호책임자" },
      { "number": 3, "text": "정보통신기반보호위원회 실무위원장" },
      { "number": 4, "text": "소관 시설을 평가한 정보보호 전문서비스 기업의 장" }
    ],
    "answer": 1,
    "explanation": "관리기관의 보호대책을 모아 분야별 보호계획으로 수립·시행하는 책임은 관계 중앙행정기관의 장에게 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제6조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J6:0"
      }
    ]
  },
  {
    "id": "Q610",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "개인정보가 저장되지 않은 주요 전력시설이 국가안전보장에 중대한 영향을 미친다. 관리기관의 장이 정보통신기반 보호법 제7조제2항에 따라 기술 지원을 요청할 때 우선 요청할 대상은?",
    "options": [
      { "number": 1, "text": "중앙선거관리위원장" },
      { "number": 2, "text": "국가정보원장" },
      { "number": 3, "text": "한국전력거래소 이사장" },
      { "number": 4, "text": "개인정보 보호위원장" }
    ],
    "answer": 2,
    "explanation": "국가안전보장에 중대한 영향을 미치는 에너지 시설 등은 국가정보원장에게 우선 지원을 요청한다. 같은 조 제3항은 개인정보가 저장된 시설에 대해서는 국가정보원장의 기술 지원을 금지한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제7조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J7:0"
      }
    ]
  },
  {
    "id": "Q611",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "시설을 주요정보통신기반시설로 지정할지 심사한다. 법이 요구하는 고려 요소는?",
    "options": [
      { "number": 1, "text": "다른 정보통신기반시설과의 상호연계성" },
      { "number": 2, "text": "장비 조달 때 국내 사업자와 체결한 계약 비율" },
      { "number": 3, "text": "운영 기관이 보유한 정보보호 관련 특허 건수" },
      { "number": 4, "text": "운영 기관의 최근 정보보호 인증 갱신 횟수" }
    ],
    "answer": 1,
    "explanation": "중요 업무의 의존도, 다른 시설과의 연계성, 침해 피해의 규모·범위 등이 지정 기준이다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제8조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J8:0"
      }
    ]
  },
  {
    "id": "Q612",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "관리기관이 소관 주요정보통신기반시설의 취약점 분석·평가를 맡길 수 있도록 법에 명시된 기관은?",
    "options": [
      { "number": 1, "text": "국가기록원" },
      { "number": 2, "text": "한국전자통신연구원" },
      { "number": 3, "text": "한국소비자원" },
      { "number": 4, "text": "중앙선거관리위원회" }
    ],
    "answer": 2,
    "explanation": "법 제9조제4항에는 한국인터넷진흥원, 일정 기준의 정보공유·분석센터, 지정 전문서비스 기업 및 한국전자통신연구원이 열거된다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제9조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J9:0"
      }
    ]
  },
  {
    "id": "Q613",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "중앙행정기관의 장이 원칙적인 절차에 따라 소관 시설을 주요정보통신기반시설로 지정한다. 사전에 필요한 절차는?",
    "options": [
      { "number": 1, "text": "정보통신기반보호위원회 심의" },
      { "number": 2, "text": "보호대책 수립 대행기관 대표의 의결" },
      { "number": 3, "text": "관리기관이 선정한 인증심사팀의 적합 판정" },
      { "number": 4, "text": "소관 분야 정보공유·분석센터의 지정 승인" }
    ],
    "answer": 1,
    "explanation": "지정 및 지정 취소는 원칙적으로 위원회 심의를 거친다. 이는 관리기관의 기술 점검과 다른 절차다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제8조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J8:0"
      }
    ]
  },
  {
    "id": "Q614",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "클라우드 이용자가 자신의 정보가 저장되는 국가의 명칭을 확인하고자 한다. 법이 인정하는 방법은?",
    "options": [
      { "number": 1, "text": "자신이 저장한 자료를 먼저 삭제해야 정보 공개를 요청할 수 있다." },
      { "number": 2, "text": "서비스 제공자에게 저장 국가의 명칭을 알려 달라고 요구한다." },
      { "number": 3, "text": "침해사고 신고가 접수된 경우에만 제공자에게 공개를 요청한다." },
      { "number": 4, "text": "클라우드 제공자가 국외에 있을 때만 감독기관에 통지를 청구한다." }
    ],
    "answer": 2,
    "explanation": "클라우드컴퓨팅법은 이용자가 자신의 정보가 저장되는 국가 명칭의 공개를 제공자에게 요구할 수 있게 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률 제26조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=277387#J26:0"
      }
    ]
  },
  {
    "id": "Q615",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "당사자가 전자서명을 자신의 서명 방식으로 선택했다. 그 효력을 판단할 때 옳은 설명은?",
    "options": [
      { "number": 1, "text": "전자적 형태라는 이유만으로 서명의 효력을 부인하지 않는다." },
      { "number": 2, "text": "항상 인감증명서를 추가해야 효력이 생긴다." },
      { "number": 3, "text": "모든 민간 전자서명은 단순 참고자료다." },
      { "number": 4, "text": "반드시 단일 국가 인증기관이 발급해야 한다." }
    ],
    "answer": 1,
    "explanation": "전자서명법은 전자적 형태만을 이유로 효력을 부인하지 않으며 법령이나 약정에 따라 선택한 전자서명의 효력을 규정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "전자서명법 제3조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=236201#J3:0"
      }
    ]
  },
  {
    "id": "Q616",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "종이 신청서를 스캔해 정보시스템에서 처리 가능한 형태로 바꾸었다. 전자정부법이 이 변환 결과에 붙이는 명칭은?",
    "options": [
      { "number": 1, "text": "전자화문서" },
      { "number": 2, "text": "행정전자서명" },
      { "number": 3, "text": "행정정보자원" },
      { "number": 4, "text": "전자정부서비스" }
    ],
    "answer": 1,
    "explanation": "본래 전자문서가 아닌 문서를 시스템에서 처리할 수 있는 형태로 변환하면 전자화문서에 해당한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "전자정부법 제2조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283701#J2:0"
      }
    ]
  },
  {
    "id": "Q617",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형",
    "question": "이사회가 조직 목표와 IT 통제 목표의 연결 관계를 점검하려 한다. ISACA가 제공하는 거버넌스·관리 프레임워크는?",
    "options": [
      { "number": 1, "text": "COBIT" },
      { "number": 2, "text": "ITSEC" },
      { "number": 3, "text": "TCSEC" },
      { "number": 4, "text": "CVSS" }
    ],
    "answer": 1,
    "explanation": "COBIT은 기업 정보·기술의 거버넌스와 관리를 지원한다. ITSEC와 TCSEC는 제품 보안 평가, CVSS는 취약점 심각도 평가에 쓰인다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q618",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형",
    "question": "보안 통제 지침에 따라 직원의 퇴직 절차를 설계한다. 인력과 관련된 통제로 가장 적절한 조치는?",
    "options": [
      { "number": 1, "text": "복구 서버의 설치 공간을 늘린다." },
      { "number": 2, "text": "방화벽 장비의 처리량을 측정한다." },
      { "number": 3, "text": "백업 테이프의 장기 보관 온도를 정한다." },
      { "number": 4, "text": "퇴직 후에도 적용되는 비밀유지 의무를 확인한다." }
    ],
    "answer": 4,
    "explanation": "ISO/IEC 27002는 사람과 관련된 통제에서 고용 종료·변경 이후에도 적용되는 책임을 다룬다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q619",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "ISO 31000에서 위험평가(risk assessment)를 구성하는 활동의 순서로 옳은 것은?",
    "options": [
      { "number": 1, "text": "위험 식별 → 평가 → 분석" },
      { "number": 2, "text": "위험 분석 → 평가 → 식별" },
      { "number": 3, "text": "위험 식별 → 분석 → 평가(evaluation)" },
      { "number": 4, "text": "위험 평가 → 식별 → 분석" }
    ],
    "answer": 3,
    "explanation": "위험평가는 무엇이 발생할 수 있는지를 식별하고 위험을 분석한 뒤 기준에 비추어 평가하는 활동을 포괄한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q620",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "세부 평가를 기다리기 어려워 전 시스템에 공통 통제를 적용한 뒤 중요 업무부터 심층 분석한다. 이 방식의 장점은?",
    "options": [
      { "number": 1, "text": "공통 통제만으로 자산별 위험의 차이를 모두 산출할 수 있다." },
      { "number": 2, "text": "초기 보호 수준을 확보하면서 상세 분석 자원을 집중한다." },
      { "number": 3, "text": "상세 평가의 범위를 전체 자산으로 넓혀 기준 통제의 적용을 뒤로 미룬다." },
      { "number": 4, "text": "모든 시스템에 상세 평가를 먼저 마치므로 초기 통제의 선정이 정밀하다." }
    ],
    "answer": 2,
    "explanation": "복합 접근은 기준 접근과 상세 위험분석을 병행해 시간·비용을 조절한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q621",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "공인 실무 지침의 통제 목록과 현재 설정을 대조해 누락을 찾았다. 위험분석 접근법은?",
    "options": [
      { "number": 1, "text": "상세 위험분석법" },
      { "number": 2, "text": "기준 접근법" },
      { "number": 3, "text": "델파이법" },
      { "number": 4, "text": "비정형 접근법" }
    ],
    "answer": 2,
    "explanation": "기준 문서나 모범 실무를 기준선으로 사용해 격차를 파악한다. 개별 자산의 손실을 정밀 산정하는 방식과 구별된다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q622",
    "partId": 7,
    "sectionId": 40,
    "sectionTitle": "정보보호 위험관리",
    "sourceSection": "정보보호론 자료 변형",
    "question": "위험의 우선순위를 정하는 방법 중 정량적 방법에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "위협 쌍을 비교해 상대 순위만 매긴다." },
      { "number": 2, "text": "가상의 사고 전개를 서술한다." },
      { "number": 3, "text": "전문가가 위험을 상·중·하로 분류한다." },
      { "number": 4, "text": "빈도와 손실 추정치를 수학적 모형에 대입한다." }
    ],
    "answer": 4,
    "explanation": "금액과 확률·빈도를 수치 모형으로 결합하는 방식은 정량 분석이다. 상대 순위만으로는 예상 손실액을 산출할 수 없다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q623",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "디스크 두 개를 RAID 0으로 구성한 서비스의 복구계획을 검토한다. 올바른 판단은?",
    "options": [
      { "number": 1, "text": "스트라이핑을 사용하고 한 디스크 고장도 자체 복구할 중복성이 없다." },
      { "number": 2, "text": "두 디스크에는 항상 같은 내용이 저장된다." },
      { "number": 3, "text": "삭제한 파일은 RAID만으로 과거 시점 복구가 된다." },
      { "number": 4, "text": "패리티로 디스크 한 개를 복원한다." }
    ],
    "answer": 1,
    "explanation": "RAID 0에는 미러나 패리티가 없다. 성능을 높일 수 있지만 별도의 백업·복구 대책이 필요하다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q624",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "복구센터에 주요 장비는 갖추었으나 정상 운영 전에 최신 백업을 복원하고 설정을 완료해야 한다. 어느 유형에 가장 가까운가?",
    "options": [
      { "number": 1, "text": "액티브-액티브 미러 사이트" },
      { "number": 2, "text": "단순 문서 보관소" },
      { "number": 3, "text": "웜 사이트" },
      { "number": 4, "text": "콜드 사이트" }
    ],
    "answer": 3,
    "explanation": "웜 사이트는 일부 또는 주요 환경을 미리 갖춰 두고 추가 복원·설정을 거쳐 가동한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q625",
    "partId": 7,
    "sectionId": 41,
    "sectionTitle": "BCP/DRP",
    "sourceSection": "정보보호론 자료 변형",
    "question": "핫 사이트와 콜드 사이트를 비교했다. 가장 타당한 설명은?",
    "options": [
      { "number": 1, "text": "핫 사이트는 사고가 난 뒤에야 장비를 구매한다." },
      { "number": 2, "text": "콜드 사이트는 반드시 RPO가 0이다." },
      { "number": 3, "text": "콜드 사이트는 동기식 복제가 기본이다." },
      { "number": 4, "text": "핫 사이트는 장비와 환경을 미리 갖춰 일반적으로 복구 개시가 빠르다." }
    ],
    "answer": 4,
    "explanation": "핫 사이트는 가동 준비도가 높아 비용이 큰 편이다. 데이터 복구 시점은 실제 복제·백업 설계에 따라 달라진다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q626",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "TCSEC가 평가하던 보안 특성과 가장 가까운 것은?",
    "options": [
      { "number": 1, "text": "개인정보 수집 동의서의 적법성" },
      { "number": 2, "text": "서비스 중단에 따른 연간 매출 손실" },
      { "number": 3, "text": "조직 전체의 경영 연속성" },
      { "number": 4, "text": "등급화된 정보의 기밀성을 지키는 접근통제" }
    ],
    "answer": 4,
    "explanation": "TCSEC는 신뢰할 수 있는 컴퓨터 시스템을 평가하는 기준이며 특히 기밀성 중심의 접근통제 모델을 반영한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q627",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "TCSEC 등급 중 강제적 보호(Mandatory Protection) 계열의 등급만 묶은 것은?",
    "options": [
      { "number": 1, "text": "D·C1·C2" },
      { "number": 2, "text": "B3·A1·EAL7" },
      { "number": 3, "text": "C1·C2·B1" },
      { "number": 4, "text": "B1·B2·B3" }
    ],
    "answer": 4,
    "explanation": "B 계열은 강제적 보호를 다룬다. C 계열은 임의적 보호, A 계열은 검증된 보호다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q628",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "TCSEC에서 개별 사용자 식별·책임추적과 감사가 가능한 ‘통제된 접근 보호’에 해당하는 등급은?",
    "options": [
      { "number": 1, "text": "C2" },
      { "number": 2, "text": "B2" },
      { "number": 3, "text": "C1" },
      { "number": 4, "text": "A1" }
    ],
    "answer": 1,
    "explanation": "C2의 명칭은 Controlled Access Protection이다. C1보다 개인별 행위 추적과 통제 요건이 강화된다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q629",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "TCSEC에서 보호 수준이 낮은 것부터 높은 순서로 정렬한 것은?",
    "options": [
      { "number": 1, "text": "C1 → C2 → B1" },
      { "number": 2, "text": "B1 → C2 → C1" },
      { "number": 3, "text": "C1 → B1 → C2" },
      { "number": 4, "text": "C2 → B1 → C1" }
    ],
    "answer": 1,
    "explanation": "임의적 보호인 C1·C2 다음에 강제적 보호를 도입한 B1이 위치한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q630",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "TCSEC의 세 등급 ‘레이블 보안’, ‘구조화된 보호’, ‘보안 도메인’을 가장 높은 등급부터 나열하면?",
    "options": [
      { "number": 1, "text": "보안 도메인 → 레이블 보안 → 구조화된 보호" },
      { "number": 2, "text": "레이블 보안 → 구조화된 보호 → 보안 도메인" },
      { "number": 3, "text": "구조화된 보호 → 보안 도메인 → 레이블 보안" },
      { "number": 4, "text": "보안 도메인 → 구조화된 보호 → 레이블 보안" }
    ],
    "answer": 4,
    "explanation": "해당 명칭은 각각 B1, B2, B3에 대응한다. 높은 순서는 B3, B2, B1이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q631",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "CC를 이용한 제품 평가에 관해 타당한 해석은?",
    "options": [
      { "number": 1, "text": "인증은 제조사의 모든 차기 제품을 포함한다." },
      { "number": 2, "text": "등급 하나로 모든 운영환경의 안전성을 보장한다." },
      { "number": 3, "text": "정해진 평가대상과 명시된 요구사항에 대해 평가한다." },
      { "number": 4, "text": "인증서는 이후 발견될 결함의 부재를 증명한다." }
    ],
    "answer": 3,
    "explanation": "평가 결과에는 TOE의 범위와 보안목표, 운영 가정이 따른다. 버전이나 환경이 달라지면 적용 범위를 확인해야 한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q632",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "CC 요구사항의 계층에서 패밀리 안에 있으며 보안 요구사항을 선택하는 기본 단위는?",
    "options": [
      { "number": 1, "text": "평가대상" },
      { "number": 2, "text": "클래스" },
      { "number": 3, "text": "컴포넌트" },
      { "number": 4, "text": "패키지" }
    ],
    "answer": 3,
    "explanation": "클래스는 패밀리를, 패밀리는 컴포넌트를 묶는다. 컴포넌트를 구성하는 세부 요구 문장이 엘리먼트다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q633",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "CC에서 요구사항을 SFR과 SAR로 나눈다. ‘제품이 수행하는 사용자 인증 기능’과 ‘그 구현을 평가할 개발 증거’의 순서는?",
    "options": [
      { "number": 1, "text": "둘 다 SAR" },
      { "number": 2, "text": "SAR·SFR" },
      { "number": 3, "text": "SFR·SAR" },
      { "number": 4, "text": "둘 다 SFR" }
    ],
    "answer": 3,
    "explanation": "SFR은 보안 기능의 동작을 규정하고 SAR은 그 동작을 신뢰할 수 있는지 평가할 보증 요구사항을 규정한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q634",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "평가자가 제품의 하드웨어·소프트웨어와 관련 지침 중 평가 범위를 확정했다. CC에서 이 범위를 가리키는 약자는?",
    "options": [
      { "number": 1, "text": "EAL" },
      { "number": 2, "text": "SFR" },
      { "number": 3, "text": "PP" },
      { "number": 4, "text": "TOE" }
    ],
    "answer": 4,
    "explanation": "TOE는 평가대상이다. PP는 제품군 요구사항, EAL은 평가 보증등급, SFR은 기능 요구사항을 뜻한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q635",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "공통평가기준에서 보안 기능 요구사항에 속하는 사례는?",
    "options": [
      { "number": 1, "text": "배포 절차의 보증 증거" },
      { "number": 2, "text": "사용자의 식별과 인증" },
      { "number": 3, "text": "제품 시험 결과의 독립적 검토" },
      { "number": 4, "text": "개발 환경의 보안에 대한 평가 증거" }
    ],
    "answer": 2,
    "explanation": "식별·인증은 제품이 제공하는 보안 기능이다. 나머지는 제품이 요구대로 동작한다는 신뢰를 뒷받침하는 보증 활동이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q636",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "CC 보증 패키지 중 ‘체계적으로 설계·시험·검토됨’에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "EAL2" },
      { "number": 2, "text": "EAL5" },
      { "number": 3, "text": "EAL4" },
      { "number": 4, "text": "EAL3" }
    ],
    "answer": 3,
    "explanation": "EAL4의 명칭은 Methodically Designed, Tested and Reviewed이다. EAL3의 명칭에는 Designed가 포함되지 않는다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q637",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "CC 보증 수준과 대표 설명을 바르게 짝지은 것은?",
    "options": [
      { "number": 1, "text": "EAL4 — 기능 시험만 수행됨" },
      { "number": 2, "text": "EAL7 — 체계적 시험과 점검만 수행됨" },
      { "number": 3, "text": "EAL2 — 구조적으로 시험됨" },
      { "number": 4, "text": "EAL1 — 준정형 설계가 검증됨" }
    ],
    "answer": 3,
    "explanation": "EAL2는 Structurally Tested이다. EAL1은 기능 시험, EAL7은 정형적으로 검증된 설계와 시험에 해당한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q638",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "기존 개발 방식을 크게 변경하기 어려운 팀이 중간 수준의 보증을 위해 체계적인 시험과 점검을 받으려 한다. 어떤 CC 등급 설명에 부합하는가?",
    "options": [
      { "number": 1, "text": "EAL6" },
      { "number": 2, "text": "EAL7" },
      { "number": 3, "text": "EAL1" },
      { "number": 4, "text": "EAL3" }
    ],
    "answer": 4,
    "explanation": "EAL3은 Methodically Tested and Checked로, 기존 개발 관행을 크게 바꾸지 않고 보안 공학을 적용해 보증을 높이는 경우를 상정한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q639",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "두 평가 결과 ‘TCSEC A1’과 ‘CC EAL7’을 비교할 때 타당한 결론은?",
    "options": [
      { "number": 1, "text": "두 인증은 자동으로 상호 대체된다." },
      { "number": 2, "text": "각 기준의 높은 등급이지만 서로 동일한 인증으로 간주할 수 없다." },
      { "number": 3, "text": "두 숫자·문자만으로 제공 기능이 완전히 같음을 알 수 있다." },
      { "number": 4, "text": "EAL7은 TCSEC 용어이고 A1은 CC 용어다." }
    ],
    "answer": 2,
    "explanation": "각 기준은 평가 구조와 보증 요건이 다르다. 등급 명칭만으로 기능이나 인증 효력을 환산할 수 없다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q640",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "ISMS-P 신청 기관의 구축·운영 상태를 인증기준에 따라 확인하는 ‘인증심사’의 방법으로 고시가 제시하는 것은?",
    "options": [
      { "number": 1, "text": "서면심사와 현장심사" },
      { "number": 2, "text": "제품 성능 시험과 매출 심사" },
      { "number": 3, "text": "자체 설문과 신청인 단독 승인" },
      { "number": 4, "text": "개인 자격시험과 논문 심사" }
    ],
    "answer": 1,
    "explanation": "고시는 심사수행기관이 서면과 현장에서 관리체계의 기준 적합성을 확인하는 활동을 인증심사로 정의한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제2조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000244750"
      }
    ]
  },
  {
    "id": "Q641",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "일반 ISMS-P에서 ‘보호대책 요구사항’이 아니라 ‘개인정보 처리 단계별 요구사항’으로 점검할 주제는?",
    "options": [
      { "number": 1, "text": "개인정보 제공 시 보호조치" },
      { "number": 2, "text": "접근통제" },
      { "number": 3, "text": "외부자 보안" },
      { "number": 4, "text": "물리 보안" }
    ],
    "answer": 1,
    "explanation": "제공 단계의 보호는 개인정보 생명주기에 따른 요구사항이다. 나머지는 보호대책 요구사항의 통제 분야다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q642",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "경영진의 참여와 최고책임자 지정, 관리체계 범위 설정을 한 묶음으로 점검한다. 어느 분야인가?",
    "options": [
      { "number": 1, "text": "관리체계 기반 마련" },
      { "number": 2, "text": "관리체계 운영" },
      { "number": 3, "text": "위험 관리" },
      { "number": 4, "text": "관리체계 점검 및 개선" }
    ],
    "answer": 1,
    "explanation": "책임과 범위, 정책, 자원 등 관리체계를 운영하기 위한 전제조건을 갖추는 분야다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q643",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "일반 ISMS 인증과 ISMS-P 인증의 심사 범위를 비교한 설명으로 옳은 것은?",
    "options": [
      { "number": 1, "text": "ISMS에서만 물리 보안을 평가한다." },
      { "number": 2, "text": "ISMS-P에서는 관리체계 운영을 평가하지 않는다." },
      { "number": 3, "text": "두 인증은 명칭만 다르고 적용 영역이 같다." },
      { "number": 4, "text": "ISMS-P에는 개인정보 처리 단계별 요구사항이 추가된다." }
    ],
    "answer": 4,
    "explanation": "일반 ISMS는 별표 7 가·나목을 적용하고 ISMS-P는 다목의 개인정보 처리 단계별 요구사항도 적용한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000244750"
      }
    ]
  },
  {
    "id": "Q644",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "일반 ISMS-P 심사에서 ‘보호대책 요구사항’과 ‘관리체계 수립 및 운영’을 모두 확인했다. 남은 기준 영역은?",
    "options": [
      { "number": 1, "text": "서비스 가용성 등급" },
      { "number": 2, "text": "암호모듈 검증등급" },
      { "number": 3, "text": "평가 보증등급" },
      { "number": 4, "text": "개인정보 처리 단계별 요구사항" }
    ],
    "answer": 4,
    "explanation": "일반 ISMS-P의 세 번째 영역에는 수집·이용·제공·파기 등 개인정보 처리 단계에서의 보호조치가 포함된다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q645",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "개발 테스트를 마친 신규 서비스를 운영 환경으로 이관한다. ISMS-P의 시스템 개발보안에 비추어 적절한 절차는?",
    "options": [
      { "number": 1, "text": "마감이 임박하면 보안 요구사항 확인을 생략한다." },
      { "number": 2, "text": "개발자가 운영 데이터로 임의 테스트한다." },
      { "number": 3, "text": "운영 서버에 시험용 계정을 상시 개방한다." },
      { "number": 4, "text": "시험·운영 환경을 분리하고 이관을 통제한다." }
    ],
    "answer": 4,
    "explanation": "환경 분리와 통제된 이관은 시험 과정의 오류나 권한이 운영 환경으로 넘어갈 위험을 줄인다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q646",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "인증 담당자가 복구 절차를 모의 실행하고 목표 시간 초과 원인을 찾아 계획을 수정했다. 가장 직접적으로 대응하는 통제는?",
    "options": [
      { "number": 1, "text": "사용자 계정 관리" },
      { "number": 2, "text": "외부자 계약 관리" },
      { "number": 3, "text": "재해 복구 시험 및 개선" },
      { "number": 4, "text": "정보자산 식별" }
    ],
    "answer": 3,
    "explanation": "백업을 보유하는 것과 실제 복구 가능성을 시험하는 것은 다른 활동이다. 복구 훈련 결과는 계획 개선에 반영한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q647",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "선정한 보호대책을 관련 부서에 전달하고 이행 기록을 주기적으로 취합한다. 관리체계 운영의 어떤 목적에 부합하는가?",
    "options": [
      { "number": 1, "text": "보호대책의 공유와 운영 현황 확인" },
      { "number": 2, "text": "제품 보증등급 결정" },
      { "number": 3, "text": "최초 인증범위 결정만 수행" },
      { "number": 4, "text": "위험 보유자의 법인 설립" }
    ],
    "answer": 1,
    "explanation": "대책을 조직에 구현하고 관계자가 이해하도록 공유하며 운영 사실을 기록하는 활동이 관리체계 운영이다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제23조 별표 7",
        "url": "https://www.law.go.kr/LSW/admRulBylInfoPLinkR.do?bylSeq=3030645&admRulSeq=2100000244750&viewerPopYn=Y"
      }
    ]
  },
  {
    "id": "Q648",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "심사원이 과거에 컨설팅한 기관의 인증심사에 배정되었다. 심사 공정성을 위해 해야 할 일은?",
    "options": [
      { "number": 1, "text": "컨설팅 참여 사실과 이해관계를 사전에 소명한다." },
      { "number": 2, "text": "심사가 종료된 후에만 관계를 알린다." },
      { "number": 3, "text": "신청기관의 동의만 받아 단독 심사한다." },
      { "number": 4, "text": "보수를 받지 않았다면 관계를 감춘다." }
    ],
    "answer": 1,
    "explanation": "인증심사팀 구성 시 컨설팅 참여 등 이해관계를 사전에 소명하도록 규정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호 및 개인정보보호 관리체계 인증 등에 관한 고시 제24조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000244750"
      }
    ]
  },
  {
    "id": "Q649",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "한국 사업자가 EU 안에 있는 사람에게 유료 서비스를 명시적으로 제공하면서 그 제공과 관련해 개인정보를 처리한다. GDPR의 적용 범위에 관해 옳은 것은?",
    "options": [
      { "number": 1, "text": "EU 시민권 보유자에게만 적용된다." },
      { "number": 2, "text": "무료 서비스일 때에만 적용된다." },
      { "number": 3, "text": "사업자의 본점이 반드시 EU에 있어야 한다." },
      { "number": 4, "text": "EU 내 사업장이 없어도 적용될 수 있다." }
    ],
    "answer": 4,
    "explanation": "GDPR 제3조제2항은 EU 내 정보주체에 대한 상품·서비스 제공 등과 관련한 역외 사업자의 처리에도 적용될 수 있도록 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "GDPR 제3조",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng#art_3"
      }
    ]
  },
  {
    "id": "Q650",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "은행이 개인 대출 거절을 전적으로 자동화된 처리로 결정했다. GDPR 제22조의 권리를 설명한 것은?",
    "options": [
      { "number": 1, "text": "사람이 실질적으로 판단한 결정에만 적용된다." },
      { "number": 2, "text": "법적 효과 또는 이에 준하는 중대한 영향이 있는 전적으로 자동화된 결정에 원칙적으로 적용된다." },
      { "number": 3, "text": "자동 맞춤법 검사까지 모든 자동 처리에 대한 거부권이다." },
      { "number": 4, "text": "단순 통계 산출만을 대상으로 한다." }
    ],
    "answer": 2,
    "explanation": "제22조는 전적으로 자동화된 중대한 결정을 대상으로 한다. 계약상 필요, 법률상 허용, 명시적 동의 등 예외와 보호조치도 규정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "GDPR 제22조",
        "url": "https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng#art_22"
      }
    ]
  },
  {
    "id": "Q651",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "OECD의 2002년 정보시스템·네트워크 보안 가이드라인에서 구성원이 보안의 필요성과 자신이 할 수 있는 일을 알아야 한다는 원칙은?",
    "options": [
      { "number": 1, "text": "책임" },
      { "number": 2, "text": "민주주의" },
      { "number": 3, "text": "재평가" },
      { "number": 4, "text": "인식" }
    ],
    "answer": 4,
    "explanation": "인식은 보안의 필요와 개선 방법을 아는 것이다. 재평가는 환경 변화에 따라 보안 정책과 조치를 다시 검토하는 원칙이다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q652",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "OECD의 정보의 질 원칙을 충족하는 관리 지표로 가장 알맞은 것은?",
    "options": [
      { "number": 1, "text": "저장장치의 구매 가격" },
      { "number": 2, "text": "통제 문서의 전체 페이지 수" },
      { "number": 3, "text": "하루 최대 접속자 수" },
      { "number": 4, "text": "이용 목적에 필요한 데이터의 정확성·완전성·최신성" }
    ],
    "answer": 4,
    "explanation": "데이터 품질은 목적에 비추어 판단한다. 처리량이나 장비 가격은 개인에 관한 기록이 정확하고 최신인지 보여 주지 않는다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q653",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "행사 운영팀이 입장권 발급을 위한 개인정보 항목을 정한다. 개인정보 보호 원칙에 가장 잘 맞는 방법은?",
    "options": [
      { "number": 1, "text": "동의서를 먼저 받고 활용 목적은 행사가 끝난 뒤 정한다." },
      { "number": 2, "text": "다른 행사의 수집 양식을 그대로 쓰고 필요성 검토를 생략한다." },
      { "number": 3, "text": "보유 기간이 짧으면 목적과 관계없이 모든 항목을 받는다." },
      { "number": 4, "text": "입장권 발급 목적을 명확히 정하고 그 목적에 필요한 항목만 고른다." }
    ],
    "answer": 4,
    "explanation": "수집 목적을 먼저 명확히 해야 각 항목이 필요한지 판단할 수 있다. 짧은 보유 기간이나 포괄적인 동의가 최소 수집 원칙을 대신하지 않는다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제3조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J3:0"
      },
      {
        "label": "개인정보 보호법 제16조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J16:0"
      }
    ]
  },
  {
    "id": "Q654",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 보호위원회의 소속과 지위를 바르게 짝지은 것은?",
    "options": [
      { "number": 1, "text": "국회 소속 · 독립 심판기관" },
      { "number": 2, "text": "국무총리 소속 · 중앙행정기관" },
      { "number": 3, "text": "행정안전부 소속 · 심의위원회" },
      { "number": 4, "text": "대통령 소속 · 자문위원회" }
    ],
    "answer": 2,
    "explanation": "개인정보 보호법은 보호위원회를 국무총리 소속으로 두고 중앙행정기관으로 본다. 보호위원회는 개인정보 보호에 관한 사무를 독립적으로 수행한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제7조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J7:0"
      }
    ]
  },
  {
    "id": "Q655",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 보호위원회가 개인정보 보호 기본계획을 마련할 때 적용하는 주기와 절차는?",
    "options": [
      { "number": 1, "text": "3년마다 지방의회의 의결을 받는다." },
      { "number": 2, "text": "3년마다 관계 중앙행정기관의 장과 협의한다." },
      { "number": 3, "text": "5년마다 관계 지방자치단체의 장에게 보고한다." },
      { "number": 4, "text": "매년 관계 중앙행정기관의 장의 승인을 받는다." }
    ],
    "answer": 2,
    "explanation": "기본계획은 보호위원회가 3년마다 관계 중앙행정기관의 장과 협의하여 수립한다. 연도별로 세우는 시행계획과 구별한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제9조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J9:0"
      },
      {
        "label": "개인정보 보호법 제10조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J10:0"
      }
    ]
  },
  {
    "id": "Q656",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "다음 기록 중 개인정보 보호법상 ‘살아 있는 개인에 관한 정보’라는 요건을 충족하지 않는 것은?",
    "options": [
      { "number": 1, "text": "살아 있는 저자의 이름과 공개 약력" },
      { "number": 2, "text": "현직 강사의 이름과 강의 일정" },
      { "number": 3, "text": "재학 중인 학생의 이름과 학번" },
      { "number": 4, "text": "생존하는 유족을 알아낼 수 없는 사망자의 생전 취미 기록" }
    ],
    "answer": 4,
    "explanation": "개인정보의 정의는 살아 있는 개인을 전제로 한다. 이미 공개한 약력도 개인을 알아볼 수 있으면 개인정보이며, 사망자 기록이 생존 유족에 관한 정보이기도 한 경우에는 별도로 판단한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제2조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J2:0"
      }
    ]
  },
  {
    "id": "Q657",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "민간 사업자가 정보주체의 별도 동의 없이 개인정보를 수집·이용할 수 있는 법정 사유는?",
    "options": [
      { "number": 1, "text": "고객이 동의 여부를 표시하지 않은 채 안내문을 닫았다." },
      { "number": 2, "text": "같은 업종의 경쟁사도 해당 정보를 수집하고 있다." },
      { "number": 3, "text": "제휴사에 고객 명단을 판매할 수 있어 사업자에게 이익이 된다." },
      { "number": 4, "text": "법령상 의무를 준수하기 위해 해당 개인정보의 처리가 불가피하다." }
    ],
    "answer": 4,
    "explanation": "법령상 의무 준수를 위해 불가피한 경우는 법이 인정하는 수집·이용 근거다. 정보주체의 침묵이나 업계 관행만으로 수집 근거가 성립하지 않는다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제15조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J15:0"
      }
    ]
  },
  {
    "id": "Q658",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "쇼핑몰이 회원 가입 때 필수로 받는 가족 구성원 수에 대해 최소 수집 여부가 다투어졌다. 그 정보가 목적 달성에 필요한 최소한의 정보임을 입증할 주체는?",
    "options": [
      { "number": 1, "text": "불만을 접수한 분쟁조정위원회" },
      { "number": 2, "text": "가입을 거절당한 고객" },
      { "number": 3, "text": "정보를 수집하는 쇼핑몰" },
      { "number": 4, "text": "정보를 저장하는 장비의 제조사" }
    ],
    "answer": 3,
    "explanation": "최소한의 개인정보를 수집한다는 입증책임은 개인정보처리자에게 있다. 정보주체가 해당 항목의 불필요성을 먼저 증명해야 하는 구조가 아니다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제16조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J16:0"
      }
    ]
  },
  {
    "id": "Q659",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "사업자가 원래 수집한 목적과 합리적으로 관련된 범위에서 개인정보를 추가로 이용하려 한다. 시행령상 판단 요소가 아닌 것은?",
    "options": [
      { "number": 1, "text": "추가 이용을 통해 예상되는 광고 매출액" },
      { "number": 2, "text": "가명처리나 암호화 등 안전성 확보조치 여부" },
      { "number": 3, "text": "수집 정황에 비춘 정보주체의 예측 가능성" },
      { "number": 4, "text": "당초 수집 목적과의 관련성" }
    ],
    "answer": 1,
    "explanation": "관련성, 예측 가능성, 정보주체 이익의 부당한 침해 여부, 안전조치 여부를 고려한다. 사업자의 매출 전망은 시행령이 정한 판단 요소가 아니다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제15조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J15:0"
      },
      {
        "label": "개인정보 보호법 시행령 제14조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J14:2"
      }
    ]
  },
  {
    "id": "Q660",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "민간기업이 수집 목적을 벗어나 고객 연락처를 구조대에 제공하려 한다. 별도 동의 없이 제공할 수 있는 근거로 가장 적절한 상황은?",
    "options": [
      { "number": 1, "text": "다음 분기 안전 캠페인의 홍보 효과가 커질 것으로 보인다." },
      { "number": 2, "text": "구조 대상자의 급박한 생명 보호를 위해 명백히 필요하고 타인의 이익을 부당하게 침해할 우려가 없다." },
      { "number": 3, "text": "구조대와 장기 거래 관계이고 내부 결재를 받았다." },
      { "number": 4, "text": "해당 고객이 이전 설문에서 안전에 관심이 있다고 답했다." }
    ],
    "answer": 2,
    "explanation": "급박한 생명·신체·재산의 이익을 위해 명백히 필요한 경우는 법정 예외다. 단순한 공익 홍보나 거래 관계만으로 목적 외 제공의 근거가 생기지는 않는다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제18조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J18:0"
      }
    ]
  },
  {
    "id": "Q661",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "법률에서 구체적으로 주민등록번호 처리를 허용한 기관이 해당 번호를 보관한다. 개인정보 보호법에 따른 조치는?",
    "options": [
      { "number": 1, "text": "암호화 조치를 통해 안전하게 보관한다." },
      { "number": 2, "text": "조회 화면을 내부망에 두면 암호화 여부를 담당자가 임의로 정한다." },
      { "number": 3, "text": "기밀유지 서약을 받으면 평문으로 보관한다." },
      { "number": 4, "text": "번호 뒤의 한 자리만 가리면 원본은 평문으로 보관한다." }
    ],
    "answer": 1,
    "explanation": "처리가 허용되는 근거와 보관 중의 보호 의무는 별개다. 법은 주민등록번호가 유출되지 않도록 암호화 조치를 통해 안전하게 보관하도록 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제24조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J24:2"
      }
    ]
  },
  {
    "id": "Q662",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "일반 체육시설 사업자가 도난 예방을 이유로 고정형 카메라를 설치하려 한다. 장소 자체의 사생활 침해 우려 때문에 내부 촬영이 법으로 금지되는 곳은?",
    "options": [
      { "number": 1, "text": "불특정 다수가 이용하는 탈의실 내부" },
      { "number": 2, "text": "공개된 매표소 앞 통행로" },
      { "number": 3, "text": "체육관 외벽의 비상 출입문 앞" },
      { "number": 4, "text": "건물 외부 주차장 진입로" }
    ],
    "answer": 1,
    "explanation": "탈의실·목욕실 등의 내부는 불특정 다수의 사생활을 현저히 침해할 수 있다. 안내판이나 도난 예방 목적만으로 이 장소의 내부 촬영이 허용되지 않는다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제25조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J25:0"
      }
    ]
  },
  {
    "id": "Q663",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공개된 장소에서 고정형 영상정보처리기기를 운영할 수 있는 법정 사유에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "설치자가 민원을 접수할 연락처를 공개했으므로 목적에 관계없이 설치한다." },
      { "number": 2, "text": "방문객의 옷차림을 채점하는 행사이므로 설치한다." },
      { "number": 3, "text": "시설 관리권자가 화재 예방을 위해 해당 시설에 설치한다." },
      { "number": 4, "text": "상점이 고객의 동선을 광고업체에 판매하기 위해 설치한다." }
    ],
    "answer": 3,
    "explanation": "시설의 안전·관리와 화재 예방을 위해 정당한 권한을 가진 자가 설치·운영하는 경우는 법에 명시되어 있다. 안내판 부착은 설치 근거와 별개의 조치다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제25조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J25:0"
      }
    ]
  },
  {
    "id": "Q664",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공개된 주차장의 고정형 카메라 안내판에 ‘설치 목적 및 장소’와 ‘촬영 범위 및 시간’을 적었다. 법이 명시한 나머지 항목은?",
    "options": [
      { "number": 1, "text": "영상 열람을 신청한 사람의 성명" },
      { "number": 2, "text": "관리책임자의 연락처" },
      { "number": 3, "text": "저장장치의 구입 가격" },
      { "number": 4, "text": "카메라 제조사의 사업자등록번호" }
    ],
    "answer": 2,
    "explanation": "정보주체가 촬영 사실을 알고 문의할 수 있도록 관리책임자의 연락처를 표시한다. 장비의 구매 정보는 법이 열거한 필수 항목이 아니다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제25조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J25:0"
      }
    ]
  },
  {
    "id": "Q665",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "학원이 영업 전부를 양도하면서 수강생의 개인정보도 이전한다. 양도인이 수강생에게 미리 알려야 하는 사항은?",
    "options": [
      { "number": 1, "text": "영업양도 계약 금액, 수강생 평균 연령, 광고 계획" },
      { "number": 2, "text": "양수자의 상호, 수강생 전체 명단, 마케팅 예산" },
      { "number": 3, "text": "이전 사실, 양도인의 매출액, 양수자의 자산 규모" },
      { "number": 4, "text": "이전 사실, 양수자의 연락 정보, 이전을 원하지 않을 때 취할 방법과 절차" }
    ],
    "answer": 4,
    "explanation": "정보주체가 이전 사실과 새 관리 주체를 알고 대응할 수 있어야 한다. 양수자는 원칙적으로 이전 당시의 본래 목적으로만 정보를 이용하거나 제공할 수 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제27조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J27:0"
      }
    ]
  },
  {
    "id": "Q666",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "서로 다른 두 개인정보처리자가 과학적 연구를 위해 각자 보유한 가명정보를 결합하려 한다. 법정 결합 절차에 맞는 것은?",
    "options": [
      { "number": 1, "text": "분석 결과를 공개하지 않는 조건이면 연구자 개인이 원자료를 결합한다." },
      { "number": 2, "text": "가명처리 사실만 홈페이지에 공지한 뒤 두 기관이 직접 결합한다." },
      { "number": 3, "text": "보호위원회 또는 관계 중앙행정기관의 장이 지정한 전문기관이 결합한다." },
      { "number": 4, "text": "양측이 비밀유지계약을 체결하면 한쪽의 영업 부서가 결합한다." }
    ],
    "answer": 3,
    "explanation": "서로 다른 처리자 간 가명정보 결합은 지정 전문기관이 수행한다. 결합 결과를 외부로 반출하는 경우에도 별도의 처리 및 승인 절차가 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제28조의3",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J28:3"
      }
    ]
  },
  {
    "id": "Q667",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "회원 자료의 보유 기간이 끝나면 파기하되 일부는 다른 법령에 따라 보존하는 사업자가 있다. 개인정보 처리방침에 넣어야 할 내용은?",
    "options": [
      { "number": 1, "text": "파기 절차와 방법, 별도 보존의 근거와 보존 항목" },
      { "number": 2, "text": "위탁업체가 파기하면 처리방침의 파기 방법과 별도 보존 근거는 모두 생략한다." },
      { "number": 3, "text": "일반적인 보유 기간만 적고, 예외 보존 근거는 파기 시점에 정한다." },
      { "number": 4, "text": "파기 절차만 공개하고 법령상 보존 항목은 내부 문서에만 기록한다." }
    ],
    "answer": 1,
    "explanation": "법은 처리방침에 파기 절차와 방법을 정하도록 하며, 법령에 따라 보존하는 경우에는 보존 근거와 항목도 포함하도록 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제30조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J30:0"
      }
    ]
  },
  {
    "id": "Q668",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공공기관이 법정 영향평가를 마친 개인정보파일을 등록한다. 등록 단계에서 평가 결과를 어떻게 처리해야 하는가?",
    "options": [
      { "number": 1, "text": "파일을 처음 변경하는 시점까지 결과 첨부를 유예한다." },
      { "number": 2, "text": "평가 결과는 내부 감사 때만 제출하고 등록 때는 폐기한다." },
      { "number": 3, "text": "평가기관의 지정서만 첨부하고 평가 결과는 생략한다." },
      { "number": 4, "text": "개인정보파일을 등록할 때 영향평가 결과를 함께 첨부한다." }
    ],
    "answer": 4,
    "explanation": "공공기관은 영향평가 결과를 보호위원회에 제출한다. 평가를 받은 파일을 등록할 때에는 그 결과를 함께 첨부할 의무도 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      }
    ]
  },
  {
    "id": "Q669",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "공공기관의 법정 개인정보 영향평가에서 평가기관을 지정하는 주체와 그 기관에 평가를 의뢰하는 주체를 순서대로 고르면?",
    "options": [
      { "number": 1, "text": "행정안전부장관 · 개인정보 분쟁조정위원장" },
      { "number": 2, "text": "대상 공공기관의 장 · 개인정보 보호위원회" },
      { "number": 3, "text": "평가기관 대표 · 대상 공공기관의 개인정보취급자" },
      { "number": 4, "text": "개인정보 보호위원회 · 대상 공공기관의 장" }
    ],
    "answer": 4,
    "explanation": "보호위원회는 인력·설비 등의 요건을 갖춘 자를 평가기관으로 지정할 수 있다. 의무평가 대상인 공공기관의 장은 지정 평가기관에 평가를 의뢰한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      }
    ]
  },
  {
    "id": "Q670",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "대학병원 A가 공공기관으로서 법정 기준에 해당하는 개인정보파일을 연계하려 하고, 보호위원회가 지정한 법인 B가 영향평가를 수행한다. A와 B의 역할은?",
    "options": [
      { "number": 1, "text": "A와 B 모두 영향평가기관을 지정하는 감독기관이다." },
      { "number": 2, "text": "A와 B 모두 개인정보파일을 구축하는 대상기관이다." },
      { "number": 3, "text": "A는 대상기관, B는 평가기관이다." },
      { "number": 4, "text": "A는 평가기관, B는 대상기관이다." }
    ],
    "answer": 3,
    "explanation": "대상기관은 평가 대상 파일을 구축·운용하거나 변경·연계하려는 공공기관이다. 평가기관은 지정받아 해당 기관의 영향평가를 수행한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      },
      {
        "label": "개인정보 영향평가에 관한 고시 제2조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000263712"
      }
    ]
  },
  {
    "id": "Q671",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "영향평가팀이 ‘보호조치의 수준과 그에 따른 개인정보 침해 가능성’을 평가하려 한다. 이 기준에 맞는 점검은?",
    "options": [
      { "number": 1, "text": "화면별 이용자 만족도를 평균 내어 편의성을 평가한다." },
      { "number": 2, "text": "해당 사업의 낙찰가와 직전 사업의 낙찰가를 비교한다." },
      { "number": 3, "text": "진료기록이 늘 때 추가로 발생할 저장장치 구매비만 계산한다." },
      { "number": 4, "text": "진료기록에 대한 접근권한과 접근통제가 정보 노출 위험을 얼마나 줄이는지 확인한다." }
    ],
    "answer": 4,
    "explanation": "시행령의 평가기준에는 안전성 확보조치의 수준과 이에 따른 침해 가능성이 포함된다. 개인정보 처리와 연결된 통제와 잔여 위험을 함께 살펴야 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      },
      {
        "label": "개인정보 보호법 시행령 제38조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J38:0"
      }
    ]
  },
  {
    "id": "Q672",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "20명의 건강정보가 유출된 사실을 월요일 10시에 알았다. 회수되지 않았고 지연·면제 사유도 없다. 정보주체 통지와 관계 기관 신고는 어떻게 하는가?",
    "options": [
      { "number": 1, "text": "1천 명 미만이므로 통지만 하고 신고는 생략한다." },
      { "number": 2, "text": "알게 된 때부터 72시간 이내에 통지하고 신고한다." },
      { "number": 3, "text": "민감정보이므로 신고만 하고 개인별 통지는 생략한다." },
      { "number": 4, "text": "월말에 피해 규모를 확정한 뒤 통지와 신고를 시작한다." }
    ],
    "answer": 2,
    "explanation": "민감정보 유출은 인원수와 별도로 신고 사유가 된다. 통지와 신고는 별개의 의무이며, 이 사례에서 두 기한은 유출을 알게 된 때부터 각각 72시간 이내다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제34조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J34:0"
      },
      {
        "label": "개인정보 보호법 시행령 제39조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J39:0"
      },
      {
        "label": "개인정보 보호법 시행령 제40조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=291731#J40:0"
      }
    ]
  },
  {
    "id": "Q673",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "본인 정보를 열람한 사람이 한 항목의 삭제를 요구했지만, 다른 법령이 바로 그 항목을 수집 대상으로 명시한다. 법에 맞는 대응은?",
    "options": [
      { "number": 1, "text": "본인 대신 제3자가 요청하면 예외를 적용하지 않고 삭제한다." },
      { "number": 2, "text": "해당 항목은 삭제 요구의 예외임을 지체 없이 알린다." },
      { "number": 3, "text": "요구를 받는 즉시 법정 수집 항목도 삭제한다." },
      { "number": 4, "text": "삭제할 수 없으므로 같은 사람의 정정 요구도 앞으로 거절한다." }
    ],
    "answer": 2,
    "explanation": "다른 법령에서 그 개인정보를 수집 대상으로 명시하면 정보주체는 해당 항목의 삭제를 요구할 수 없다. 처리자는 이에 해당한다는 내용을 지체 없이 알려야 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제36조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J36:0"
      }
    ]
  },
  {
    "id": "Q674",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "처리자의 중대한 과실에 따른 개인정보 유출로 손해가 발생했다. 법원이 가중된 손해배상액을 정할 때 적용하는 설명으로 옳은 것은?",
    "options": [
      { "number": 1, "text": "피해 회수나 구제 노력은 법정 고려사항에서 제외된다." },
      { "number": 2, "text": "처리자가 얻은 이익은 고려할 수 없고 벌금액만 본다." },
      { "number": 3, "text": "피해 규모와 위법행위로 얻은 경제적 이익 등을 고려해 손해액의 5배 이내에서 정할 수 있다." },
      { "number": 4, "text": "실제 피해 규모와 무관하게 항상 손해액의 5배를 정한다." }
    ],
    "answer": 3,
    "explanation": "5배는 법정 상한이다. 피해 규모, 위법행위로 얻은 이익, 회수 및 피해구제 노력 등 여러 사정을 고려하여 법원이 금액을 정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제39조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J39:0"
      }
    ]
  },
  {
    "id": "Q675",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 분쟁조정위원회가 위원을 구성하려 한다. 법에서 허용하는 구성은?",
    "options": [
      { "number": 1, "text": "위원장을 포함해 30명 이내이며 당연직위원과 위촉위원으로 구성한다." },
      { "number": 2, "text": "위원 수의 상한 없이 사건마다 당사자가 전원을 선출한다." },
      { "number": 3, "text": "위원장을 포함해 9명으로 고정하고 모두 상임위원으로 둔다." },
      { "number": 4, "text": "위원장을 제외하고 정확히 30명의 위촉위원만 둔다." }
    ],
    "answer": 1,
    "explanation": "개인정보 분쟁조정위원회의 정원 상한은 위원장을 포함한 30명이다. 보호위원회 자체의 구성과 혼동하지 않아야 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제40조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J40:0"
      }
    ]
  },
  {
    "id": "Q676",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "개인정보 분쟁조정위원장을 정하는 방식과 임기를 바르게 설명한 것은?",
    "options": [
      { "number": 1, "text": "조정사건 당사자들이 선출하며 임기는 사건 종결 때까지다." },
      { "number": 2, "text": "공무원이 아닌 위원 중 보호위원회 위원장이 위촉하며 임기는 2년이고 한 차례 연임할 수 있다." },
      { "number": 3, "text": "현직 공무원 중에서 국무총리가 임명하며 임기는 3년 단임이다." },
      { "number": 4, "text": "보호위원회 위원장이 당연히 겸직하고 임기 제한이 없다." }
    ],
    "answer": 2,
    "explanation": "분쟁조정위원장은 위원 중 공무원이 아닌 사람으로 위촉한다. 위원장과 위촉위원은 2년 임기에 한 번 연임할 수 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보 보호법 제40조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J40:0"
      }
    ]
  },
  {
    "id": "Q677",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "병원의 암호화된 검사 수치들을 외부 서버에서 그대로 더했다. 결과를 복호화하면 원래 수치의 합을 얻도록 설계된 기술은?",
    "options": [
      { "number": 1, "text": "덧셈을 지원하는 동형암호" },
      { "number": 2, "text": "순서보존암호" },
      { "number": 3, "text": "키 없는 일방향 해시" },
      { "number": 4, "text": "형태보존암호" }
    ],
    "answer": 1,
    "explanation": "동형암호는 지원하는 연산을 암호문 상태에서 수행할 수 있게 한다. 형태나 정렬 순서를 보존한다는 성질만으로 덧셈 결과까지 보존되지는 않는다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q678",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "암호화된 급여 열에서 복호화 없이 범위 검색을 하기 위해 순서보존암호를 쓴다. 반드시 고려할 특성은?",
    "options": [
      { "number": 1, "text": "암호문을 더한 값을 복호화하면 언제나 급여 합계가 된다." },
      { "number": 2, "text": "평문의 대소 관계가 암호문에도 나타난다." },
      { "number": 3, "text": "동일한 키로 처리해도 범위 검색에는 모든 값을 복호화해야 한다." },
      { "number": 4, "text": "암호문의 길이만 같으면 대소 관계는 모두 숨겨진다." }
    ],
    "answer": 2,
    "explanation": "순서보존암호는 대소 관계를 유지하므로 정렬이나 범위 검색에 유리하다. 그만큼 누가 더 큰 값을 갖는지와 같은 정보도 드러날 수 있다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q679",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "연락처의 가운데 네 자리를 별표로 바꿔 상담 화면에 표시했다. 이 변환을 가장 구체적으로 가리키는 기법은?",
    "options": [
      { "number": 1, "text": "그룹별 평균 집계" },
      { "number": 2, "text": "레코드 순서 섞기" },
      { "number": 3, "text": "수치의 구간화" },
      { "number": 4, "text": "데이터 마스킹" }
    ],
    "answer": 4,
    "explanation": "마스킹은 일부 또는 전체를 가림 문자 등으로 대체한다. 평균 집계는 집단의 통계량을, 구간화는 개별 값 대신 범위를 제시한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q680",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 개인정보 보호",
    "question": "이름을 뺀 지역 주민 조사자료의 재식별 위험을 평가한다. 데이터 자체의 특성 때문에 위험을 높이는 요인은?",
    "options": [
      { "number": 1, "text": "이용 계약에 제3자 재제공 금지 조항이 있다." },
      { "number": 2, "text": "특정 지역에 단 한 명만 있는 직업이 정확한 나이와 함께 남아 있다." },
      { "number": 3, "text": "자료 열람자가 사전에 보안 교육을 받았다." },
      { "number": 4, "text": "분석실이 외부망과 분리되어 있다." }
    ],
    "answer": 2,
    "explanation": "드문 직업·지역·나이처럼 개별적으로 약한 단서도 조합하면 한 사람을 구별할 수 있다. 나머지는 데이터 자체가 아닌 처리 환경의 통제에 해당한다.",
    "reviewStatus": "source_adapted"
  },
  {
    "id": "Q681",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규 · 개인정보 보호",
    "question": "인사 이동으로 상담원이 더 이상 고객정보를 다루지 않는다. 안전성 확보조치 기준에 맞는 권한 관리는?",
    "options": [
      { "number": 1, "text": "지체 없이 권한을 변경하거나 말소하고 그 내역을 기록한다." },
      { "number": 2, "text": "계정 이름만 바꾸고 기존 권한은 그대로 둔다." },
      { "number": 3, "text": "인사 이동 공지만 올리고 권한은 본인이 반납할 때까지 둔다." },
      { "number": 4, "text": "마지막 접속일로부터 1년이 되면 일괄 변경한다." }
    ],
    "answer": 1,
    "explanation": "개인정보취급자나 업무가 바뀌면 개인정보처리시스템 접근권한도 지체 없이 조정해야 한다. 권한 부여·변경·말소 내역을 기록하면 사후 확인도 가능하다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "개인정보의 안전성 확보조치 기준 제5조",
        "url": "https://www.law.go.kr/LSW/admRulLsInfoP.do?admRulSeq=2100000281400"
      },
      {
        "label": "개인정보 보호법 제29조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J29:0"
      }
    ]
  },
  {
    "id": "Q682",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "중요 기반시설을 전자적 침해로부터 보호하는 대책을 세워 시설의 안정적 운영을 보장하는 것이 직접적인 목적인 법률은?",
    "options": [
      { "number": 1, "text": "정보보호산업의 진흥에 관한 법률" },
      { "number": 2, "text": "정보통신기반 보호법" },
      { "number": 3, "text": "전자정부법" },
      { "number": 4, "text": "전자서명법" }
    ],
    "answer": 2,
    "explanation": "정보통신기반 보호법은 주요정보통신기반시설의 안정적 운용을 보호한다. 전자서명법은 전자서명에, 정보보호산업법은 산업 진흥에 초점을 둔다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제1조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J1:0"
      },
      {
        "label": "전자서명법 제1조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=236201#J1:0"
      },
      {
        "label": "정보보호산업의 진흥에 관한 법률 제1조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=258523#J1:0"
      }
    ]
  },
  {
    "id": "Q683",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "다음 중 정보통신망법이 직접 규정하는 제도는?",
    "options": [
      { "number": 1, "text": "전자서명인증업무 운영기준 준수사실의 인정" },
      { "number": 2, "text": "정보통신망의 안정성·신뢰성 확보를 위한 정보보호 관리체계 인증" },
      { "number": 3, "text": "클라우드컴퓨팅서비스 보안인증" },
      { "number": 4, "text": "공공기관 개인정보파일에 대한 개인정보 영향평가" }
    ],
    "answer": 2,
    "explanation": "네 제도는 모두 보안과 관련되지만 각각 근거법이 다르다. 정보보호 관리체계 인증의 근거는 정보통신망법 제47조다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제47조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J47:0"
      },
      {
        "label": "개인정보 보호법 제33조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J33:0"
      },
      {
        "label": "전자서명법 제8조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=236201#J8:0"
      },
      {
        "label": "클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률 제23조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=277387#J23:2"
      }
    ]
  },
  {
    "id": "Q684",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법에서 전기통신역무와 이를 이용해 정보를 제공하거나 정보 제공을 매개하는 것을 합쳐 무엇이라 하는가?",
    "options": [
      { "number": 1, "text": "정보통신서비스" },
      { "number": 2, "text": "집적정보통신시설" },
      { "number": 3, "text": "정보보호산업" },
      { "number": 4, "text": "정보통신망" }
    ],
    "answer": 1,
    "explanation": "정보통신서비스는 역무와 그 역무를 이용한 정보 제공·매개 활동을 가리킨다. 정보통신망은 정보를 수집·가공·저장·검색·송수신하는 체제다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제2조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J2:0"
      }
    ]
  },
  {
    "id": "Q685",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "버스 시간표 앱이 선택 기능인 사진 첨부에만 카메라 접근권한을 사용한다. 이용자가 카메라 권한을 거부하면 어떻게 해야 하는가?",
    "options": [
      { "number": 1, "text": "선택 권한이므로 이유를 알리지 않고 다음 실행 때 자동 허용한다." },
      { "number": 2, "text": "카메라 권한을 허용할 때까지 시간표 조회도 막는다." },
      { "number": 3, "text": "거부할 수 있음을 알리고 시간표 조회 서비스는 계속 제공한다." },
      { "number": 4, "text": "한 번 거부하면 이후에는 필수 접근권한으로 전환한다." }
    ],
    "answer": 3,
    "explanation": "서비스 제공에 반드시 필요하지 않은 접근권한에는 항목과 이유, 거부할 수 있다는 사실을 알려야 한다. 선택 권한 거부를 이유로 해당 서비스 제공을 거부할 수 없다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제22조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J22:2"
      }
    ]
  },
  {
    "id": "Q686",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법 제23조의2에 따라 이용자의 주민등록번호를 수집·이용할 수 있는 경우로 법에 명시된 것은?",
    "options": [
      { "number": 1, "text": "게시판 운영자가 자체적으로 실명 확인 정책을 정한 경우" },
      { "number": 2, "text": "정보통신서비스 제공자가 일반 회원의 동의만 받은 경우" },
      { "number": 3, "text": "정보통신서비스 제공자가 법정 본인확인기관으로 지정받은 경우" },
      { "number": 4, "text": "쇼핑몰 운영자가 동명이인 고객을 구분하려는 경우" }
    ],
    "answer": 3,
    "explanation": "정보통신망법은 지정 본인확인기관 등 특정 예외만 열거한다. 약관이나 개별 동의만으로 이 제한을 해제할 수 없다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제23조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J23:2"
      }
    ]
  },
  {
    "id": "Q687",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법상 침해사고 대응을 위해 과학기술정보통신부장관이 수행하며 한국인터넷진흥원이 전부 또는 일부 맡을 수 있는 업무는?",
    "options": [
      { "number": 1, "text": "전자적 침해행위에 대한 형사 선고" },
      { "number": 2, "text": "모든 정보통신망 운영자의 예산안 의결" },
      { "number": 3, "text": "침해사고 정보 수집·전파 및 예보·경보·통지" },
      { "number": 4, "text": "개인정보 분쟁 당사자 사이의 손해액 확정 판결" }
    ],
    "answer": 3,
    "explanation": "침해사고 정보의 수집·전파, 예보·경보·통지와 긴급조치는 침해사고 대응 업무다. 법원이나 조직 의사결정기구의 권한과 구분한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제48조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J48:2"
      }
    ]
  },
  {
    "id": "Q688",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "다음 중 정보통신망법 제47조제2항에서 매출액·이용자 수 기준과 별개의 유형으로 명시한 ISMS 의무 대상은?",
    "options": [
      { "number": 1, "text": "직원용 인트라넷만 운영하는 모든 사업장" },
      { "number": 2, "text": "집적정보통신시설 사업자" },
      { "number": 3, "text": "온라인 수업을 한 번이라도 개설한 모든 학원" },
      { "number": 4, "text": "전자우편으로 주문을 받는 모든 소상공인" }
    ],
    "answer": 2,
    "explanation": "집적정보통신시설 사업자는 주요정보통신서비스 제공자와 함께 법에 별도로 열거된 유형이다. 매출액·이용자 수와 시행령 기준을 검토하는 유형은 따로 규정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제47조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J47:0"
      }
    ]
  },
  {
    "id": "Q689",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "정보통신망법상 정보보호 관리체계와 개인정보 보호법상 개인정보 보호 인증에 대해 각 인증 조항 제1항에서 정한 인증 권한을 가진 주체를 순서대로 고르면?",
    "options": [
      { "number": 1, "text": "한국인터넷진흥원장 · 국가정보원장" },
      { "number": 2, "text": "과학기술정보통신부장관 · 개인정보 보호위원회" },
      { "number": 3, "text": "행정안전부장관 · 한국인터넷진흥원장" },
      { "number": 4, "text": "개인정보 보호위원회 · 과학기술정보통신부장관" }
    ],
    "answer": 2,
    "explanation": "정보통신망법 제47조와 개인정보 보호법 제32조의2는 인증 권한의 주체를 각각 정한다. 지정된 기관이 인증 업무를 수행할 수 있는 것과는 구별한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제47조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J47:0"
      },
      {
        "label": "개인정보 보호법 제32조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=283839#J32:2"
      }
    ]
  },
  {
    "id": "Q690",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망 운영자가 실제 침해사고를 확인했다. 원인 분석에 이어 정보통신망법이 요구하는 조치는?",
    "options": [
      { "number": 1, "text": "원인 분석 결과를 기록하면 복구나 확산 방지는 임의로 정한다." },
      { "number": 2, "text": "손해배상 청구가 접수될 때까지 모든 조치를 유보한다." },
      { "number": 3, "text": "분석 결과에 따라 사고 대응, 복구 및 재발 방지에 필요한 조치를 한다." },
      { "number": 4, "text": "운영 중인 서비스를 재개한 시점부터 원인 분석을 생략한다." }
    ],
    "answer": 3,
    "explanation": "법은 사고 발생 여부와 원인을 분석하고 그 결과에 따라 피해 확산을 막는 데 필요한 대응·복구·재발 방지 조치를 하도록 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제48조의4",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J48:4"
      }
    ]
  },
  {
    "id": "Q691",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망법 제44조의7의 불법정보에 해당하는 것으로 법에 명시된 내용은?",
    "options": [
      { "number": 1, "text": "적법하게 운영하는 동호회의 행사 일정" },
      { "number": 2, "text": "법령에 따라 금지되는 사행행위에 해당하는 정보" },
      { "number": 3, "text": "공개적인 정책에 대한 근거 있는 비판" },
      { "number": 4, "text": "공식 발표 자료를 인용한 보안 업데이트 공지" }
    ],
    "answer": 2,
    "explanation": "불법정보 여부는 법이 정한 유형에 해당하는지로 판단한다. 법령에서 금지한 사행행위에 해당하는 내용은 열거된 유형 중 하나다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제44조의7",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J44:7"
      }
    ]
  },
  {
    "id": "Q692",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신망의 고도화·안전한 이용 촉진과 정보보호 관련 사업을 효율적으로 추진하기 위해 정보통신망법 제52조가 설립 근거를 둔 기관은?",
    "options": [
      { "number": 1, "text": "개인정보 분쟁조정위원회" },
      { "number": 2, "text": "한국인터넷진흥원" },
      { "number": 3, "text": "한국전자통신연구원" },
      { "number": 4, "text": "한국지능정보사회진흥원" }
    ],
    "answer": 2,
    "explanation": "한국인터넷진흥원의 설립 근거는 정보통신망법 제52조다. 비슷한 이름의 정보기술 연구기관이나 지능정보화 지원기관과 구별한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신망 이용촉진 및 정보보호 등에 관한 법률 제52조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=290001#J52:0"
      }
    ]
  },
  {
    "id": "Q693",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "정보통신기반보호위원회에 상정할 안건으로 법정 심의사항에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "개별 서비스 이용자의 개인정보 삭제 신청 처리" },
      { "number": 2, "text": "관계 중앙행정기관이 추진하는 주요정보통신기반시설 보호정책의 조정" },
      { "number": 3, "text": "민간 데이터센터의 다음 분기 요금 결정" },
      { "number": 4, "text": "전자서명인증사업자의 전자서명 발급 대행" }
    ],
    "answer": 2,
    "explanation": "위원회는 여러 중앙행정기관의 기반시설 보호정책을 조정하고 보호계획 등 법에 정한 사항을 심의한다. 개별 사업자의 영업이나 일반 민원 처리와 역할이 다르다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제3조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J3:0"
      },
      {
        "label": "정보통신기반 보호법 제4조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J4:0"
      }
    ]
  },
  {
    "id": "Q694",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "기반시설 관리기관과 관계 중앙행정기관이 작성하는 문서를 바르게 짝지은 것은?",
    "options": [
      { "number": 1, "text": "두 기관 모두 보호계획만 작성하고 취약점 평가 결과는 반영하지 않는다." },
      { "number": 2, "text": "관리기관은 국가 차원의 보호계획, 관계 중앙행정기관은 개별 시설 복구일지를 작성한다." },
      { "number": 3, "text": "두 기관 모두 위원회가 개별 보호대책을 작성할 때까지 기다린다." },
      { "number": 4, "text": "관리기관은 개별 시설의 보호대책, 관계 중앙행정기관은 소관 분야의 보호계획을 수립한다." }
    ],
    "answer": 4,
    "explanation": "관리기관의 장은 취약점 분석·평가 결과에 따라 보호대책을 수립한다. 관계 중앙행정기관의 장은 제출받은 대책을 종합·조정하여 소관 분야의 보호계획을 수립한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제5조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J5:0"
      },
      {
        "label": "정보통신기반 보호법 제6조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J6:0"
      }
    ]
  },
  {
    "id": "Q695",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "관리기관이 주요정보통신기반시설의 취약점 분석·평가를 외부 민간기업에 맡기려 한다. 법에 열거된 자격은?",
    "options": [
      { "number": 1, "text": "정보보호 관련 소프트웨어를 한 건이라도 판매한 기업" },
      { "number": 2, "text": "정보보호 관리체계 인증을 받은 모든 기업" },
      { "number": 3, "text": "보안 관련 상표를 등록한 모든 법인" },
      { "number": 4, "text": "정보보호산업법에 따라 지정된 정보보호 전문서비스 기업" }
    ],
    "answer": 4,
    "explanation": "기반시설 보호법은 지정된 정보보호 전문서비스 기업을 분석·평가 수행 가능 기관으로 열거한다. 일반 기업의 ISMS 인증은 이 지정과 별개의 제도다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제9조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J9:0"
      }
    ]
  },
  {
    "id": "Q696",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "관계 중앙행정기관의 장이 소관 분야의 주요정보통신기반시설 보호지침을 제정했다. 현행법상 관리기관에 대한 권한은?",
    "options": [
      { "number": 1, "text": "준수를 명령할 수 있고 명령을 받은 관리기관의 장은 이행해야 한다." },
      { "number": 2, "text": "관리기관이 동의하지 않으면 지침은 법상 자동 폐지된다." },
      { "number": 3, "text": "위원회의 사전 허가 없이는 어떤 지침도 수정할 수 없다." },
      { "number": 4, "text": "준수 권고만 할 수 있고 이행을 명령할 수 없다." }
    ],
    "answer": 1,
    "explanation": "보호지침 준수는 현행 제10조에서 명령할 수 있는 사항이다. 명령을 받은 관리기관의 장에게는 이를 이행할 의무가 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제10조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J10:0"
      }
    ]
  },
  {
    "id": "Q697",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "과학기술정보통신부장관이 특정 시설을 주요정보통신기반시설로 지정할 필요가 있다고 보아 중앙행정기관의 장에게 지정을 권고했다. 이후 절차는?",
    "options": [
      { "number": 1, "text": "시설 관리자가 사업자등록증을 갱신하면 지정이 확정된다." },
      { "number": 2, "text": "보호위원회 위원장이 단독으로 권고를 추인하면 지정된다." },
      { "number": 3, "text": "권고가 도달한 순간 해당 시설이 자동 지정된다." },
      { "number": 4, "text": "권고를 받은 중앙행정기관의 장이 위원회 심의를 거쳐 지정 여부를 결정한다." }
    ],
    "answer": 4,
    "explanation": "지정 권고와 지정 결정은 서로 다른 절차다. 권고를 받은 중앙행정기관의 장은 정보통신기반보호위원회의 심의를 거쳐 지정 여부를 결정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보통신기반 보호법 제8조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=259005#J8:2"
      }
    ]
  },
  {
    "id": "Q698",
    "partId": 7,
    "sectionId": 42,
    "sectionTitle": "정보보호 인증제도",
    "sourceSection": "정보보호론 자료 변형",
    "question": "한 클라우드 사업자가 서비스 A에 대해서만 보안인증을 받았다. 인증 표시에 관한 설명으로 옳은 것은?",
    "options": [
      { "number": 1, "text": "신청서 접수만 마치면 B가 심사 중이라도 인증 완료 표시를 할 수 있다." },
      { "number": 2, "text": "인증받은 A에는 표시할 수 있으나 미인증 서비스 B에는 유사한 인증 표시도 할 수 없다." },
      { "number": 3, "text": "같은 법인이 운영하는 B에도 동일 인증 표시를 붙일 수 있다." },
      { "number": 4, "text": "인증 갱신을 신청하면 이후에 출시한 모든 서비스도 자동 인증된다." }
    ],
    "answer": 2,
    "explanation": "클라우드 보안인증은 기준에 적합한 서비스에 부여한다. 법은 미인증 서비스에 인증 표시 또는 이와 유사한 표시를 하는 것도 금지한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률 제23조의2",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=277387#J23:2"
      }
    ]
  },
  {
    "id": "Q699",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "클라우드 제공자가 이용자 정보를 서비스 제공 목적 밖으로 이용하려 한다. 이용자의 동의 없이 처리할 수 있는 예외로 이 법에 명시된 근거는?",
    "options": [
      { "number": 1, "text": "법원의 제출명령 또는 법관이 발부한 영장" },
      { "number": 2, "text": "사업 제휴사의 공문" },
      { "number": 3, "text": "서비스 제공자의 내부 심의 결과" },
      { "number": 4, "text": "업계 협회의 마케팅 권고" }
    ],
    "answer": 1,
    "explanation": "클라우드컴퓨팅법은 법원의 제출명령이나 법관이 발부한 영장이 없으면 이용자 동의 없이 제3자 제공 또는 목적 외 이용을 할 수 없도록 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률 제27조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=277387#J27:0"
      }
    ]
  },
  {
    "id": "Q700",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "전자서명법에 따른 전자서명인증업무 운영기준의 내용에 해당하는 것은?",
    "options": [
      { "number": 1, "text": "가입자를 확인하는 방법과 인증업무의 휴지·폐지 절차" },
      { "number": 2, "text": "가입자의 주소에 따른 이동통신 기지국 배치 의무" },
      { "number": 3, "text": "모든 서비스에 동일하게 적용할 월정액 요금" },
      { "number": 4, "text": "전자서명을 사용하는 기업의 주식 상장 기준" }
    ],
    "answer": 1,
    "explanation": "운영기준은 위조·변조 방지, 가입자 확인, 서비스 휴지·폐지, 시설과 자료 보호, 이용자 권익 등을 다룬다. 요금이나 기업 상장 기준을 정하는 절차가 아니다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "전자서명법 제7조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=236201#J7:0"
      }
    ]
  },
  {
    "id": "Q701",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "전자서명인증사업자가 운영기준 준수사실에 대한 인정을 받으려 한다. 평가기관과 인정기관의 순서는?",
    "options": [
      { "number": 1, "text": "이용자 대표의 평가 후 관할 법원에서 인정을 받는다." },
      { "number": 2, "text": "사업자 자체 점검만으로 평가기관과 인정기관의 절차를 대체한다." },
      { "number": 3, "text": "평가기관의 준수 여부 평가를 먼저 받고 인정기관의 인정을 받는다." },
      { "number": 4, "text": "인정기관의 인정을 먼저 받고 평가기관에는 사후 신고한다." }
    ],
    "answer": 3,
    "explanation": "평가기관은 사업자의 운영기준 준수 여부를 평가한다. 인정기관으로부터 준수사실의 인정을 받으려면 그 평가를 먼저 거쳐야 한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "전자서명법 제8조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=236201#J8:0"
      }
    ]
  },
  {
    "id": "Q702",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "지능정보사회 종합계획의 수립 주기와 심의기구를 바르게 짝지은 것은?",
    "options": [
      { "number": 1, "text": "3년 단위 · 정보통신기반보호위원회" },
      { "number": 2, "text": "3년 단위 · 정보통신 전략위원회" },
      { "number": 3, "text": "1년 단위 · 정보통신 전략위원회" },
      { "number": 4, "text": "5년 단위 · 개인정보 보호위원회" }
    ],
    "answer": 2,
    "explanation": "정부는 3년 단위로 종합계획을 수립한다. 과학기술정보통신부장관은 관계 기관의 의견을 듣고 정보통신 전략위원회의 심의를 거쳐 수립·확정한다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "지능정보화 기본법 제6조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=268535#J6:0"
      }
    ]
  },
  {
    "id": "Q703",
    "partId": 7,
    "sectionId": 39,
    "sectionTitle": "정보보호 거버넌스와 관리 체계 수립",
    "sourceSection": "정보보호론 자료 변형 · 정보보호 관련 법규",
    "question": "공공기관의 장이 정보보호산업법에 따라 정보보호기술 등의 구매수요정보를 제출한다. 제출 주기와 수신자는?",
    "options": [
      { "number": 1, "text": "3년마다 · 과학기술정보통신부장관" },
      { "number": 2, "text": "매년 · 개인정보 보호위원회 위원장" },
      { "number": 3, "text": "매년 · 과학기술정보통신부장관" },
      { "number": 4, "text": "3년마다 · 정보통신기반보호위원회 위원장" }
    ],
    "answer": 3,
    "explanation": "공공기관 등의 장은 매년 구매수요정보를 과학기술정보통신부장관에게 제출한다. 장관은 법정 절차에 따라 이 정보를 정보보호기업에 제공할 수 있다.",
    "reviewStatus": "source_adapted",
    "references": [
      {
        "label": "정보보호산업의 진흥에 관한 법률 제6조",
        "url": "https://www.law.go.kr/LSW/lsInfoP.do?lsiSeq=258523#J6:0"
      }
    ]
  }
];
