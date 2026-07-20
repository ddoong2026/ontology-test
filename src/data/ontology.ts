export interface Triple {
  subject: string;
  predicate: string;
  object: string | string[];
}

export const curriculumOntology: Triple[] = [
  // 1. 수와 연산 (Number and Operations)
  { subject: "자연수의 덧셈과 뺄셈", predicate: "is_taught_in", object: "1~2학년군" },
  { subject: "자연수의 덧셈과 뺄셈", predicate: "includes_method", object: ["하나의 수를 두 수로 분해하기", "두 수를 하나의 수로 합성하기", "여러 가지 방법으로 계산하기"] },
  { subject: "덧셈의 표준 알고리즘", predicate: "is_justified_by", object: ["자릿값 개념", "덧셈의 교환법칙", "덧셈의 결합법칙"] },
  { subject: "자릿값과 위치적 기수법", predicate: "includes_concept", object: ["일", "십", "백", "천의 자릿값"] },
  { subject: "자연수의 곱셈", predicate: "includes_concept", object: ["묶어 세기", "배의 개념", "곱셈구구"] },
  { subject: "자연수의 곱셈", predicate: "applies_property", object: "곱셈의 교환법칙" },

  // 2. 도형과 측정 (Geometry and Measurement)
  { subject: "도형의 정의 방법", predicate: "includes_type", object: ["예시적 정의", "명명적 정의", "공리적 정의", "암묵적 방법", "발생적 방법", "분석적 방법", "종합적 방법"] },
  { subject: "도형 학습 지도 과정", predicate: "includes_step", object: ["수집·관찰", "조작·실험", "이론화"] },
  { subject: "평면도형과 그 구성 요소", predicate: "includes_content", object: ["도형의 기초", "각", "삼각형", "사각형", "다각형", "원", "변환"] },
  { subject: "입체도형", predicate: "includes_content", object: ["입체도형의 모양", "직육면체와 정육면체", "각기둥과 각뿔", "원기둥", "원뿔", "구", "공간 감각"] },
  { subject: "측정 영역", predicate: "includes_content", object: ["길이", "들이", "무게", "시각과 시간", "각도", "둘레와 넓이", "부피"] },
  { subject: "양의 비교", predicate: "uses_method", object: ["직관적인 비교", "직접 비교", "간접 비교"] },
  { subject: "길이의 어림", predicate: "uses_term", object: "약" },
  { subject: "측정 단위", predicate: "includes_concept", object: ["임의 단위", "표준 단위"] },

  // 3. 변화와 관계 (Change and Relationship)
  { subject: "변화와 관계 영역", predicate: "includes_content", object: ["규칙", "동치 관계", "대응 관계", "비와 비율", "비례식과 비례배분"] },
  { subject: "규칙 패턴의 유형", predicate: "includes_type", object: ["반복 패턴", "증가 패턴", "대칭 패턴", "회전 패턴"] },
  { subject: "규칙 찾기", predicate: "is_applied_to", object: ["물체 배열", "무늬 배열", "수 배열", "계산식의 배열"] },
  { subject: "동치 관계", predicate: "is_taught_in", object: "3~4학년군" },
  { subject: "동치 관계", predicate: "uses_symbol", object: "등호(=)" },

  // 4. 자료와 가능성 (Data and Chance)
  { subject: "대푯값", predicate: "includes_type", object: ["평균", "중앙값", "최빈값"] },
  { subject: "평균", predicate: "is_taught_in", object: "5~6학년군" },
  { subject: "평균 구하는 방법", predicate: "includes_method", object: ["자료의 값을 고르게 하여 구하기", "기준 수를 정하여 구하기", "각 자료의 값을 모두 더하여 자료의 수로 나누기"] },
  { subject: "가능성", predicate: "is_expressed_by", object: ["불가능하다", "~아닐 것 같다", "반반이다", "~일 것 같다", "확실하다"] },

  // 5. 수학 교수·학습 이론 (Pedagogy)
  { subject: "브루너(Bruner)의 표상 이론", predicate: "includes_stage", object: ["활동적 표상(E)", "영상적 표상(I)", "기호적 표상(S)"] },
  { subject: "스켐프(Skemp)의 이해", predicate: "includes_concept", object: ["도구적 이해", "관계적 이해"] },
  { subject: "피아제(Piaget)의 인지 발달 이론", predicate: "includes_concept", object: ["경험적 추상화", "반영적 추상화", "의사-경험적 추상화"] },
  { subject: "디에네스(Dienes)의 개념 학습 원리", predicate: "includes_principle", object: ["역동성의 원리", "구성의 원리", "지각적 다양성의 원리", "수학적 다양성의 원리"] },
  { subject: "반 힐레(Van Hiele)의 기하 사고 발달 수준", predicate: "includes_level", object: ["시각적 인식 수준", "분석적 수준", "관계적 수준(비형식적 연역)", "형식적 연역 수준", "엄밀한 수준"] },
  { subject: "프로이덴탈(Freudenthal)의 수학화", predicate: "includes_type", object: ["수평적 수학화", "수직적 수학화", "응용적 수학화"] },
  { subject: "폴리아(Polya)의 문제 해결 과정", predicate: "includes_step", object: ["문제의 이해", "해결 계획의 수립", "해결 계획의 실행", "반성"] },

  // 6. 수학 수업 모형 (Instructional Models)
  { subject: "개념 형성 모형", predicate: "has_step", object: ["범례 제시 및 범례 분류하기", "공통의 성질 추상화하기", "개념 정의하기", "개념 익히기"] },
  { subject: "속성 모형", predicate: "has_step", object: ["개념의 정의", "속성의 제시", "예와 예가 아닌 것 검토", "개념 분석 및 익히기"] },
  { subject: "원리 탐구 학습 모형", predicate: "has_step", object: ["새로운 문제 상황 제시", "수학적 원리의 필요성 인식", "수학적 원리가 내재된 조작 활동", "수학적 원리의 형식화", "수학적 원리 익히기 및 적용하기"] },
  { subject: "귀납 추론 학습 모형", predicate: "is_used_for", object: "수학적 아이디어 발견" },
  { subject: "문제 해결 학습 모형", predicate: "has_step", object: ["문제의 이해", "해결 계획의 수립", "해결 계획의 실행", "반성"] }
];
