/* 기본 업무 용어집 — 원자력 계측제어·품질·형상관리·소프트웨어 시험. 한 줄에 「한국어 = 영어」, 두 방향에 다 쓴다.
 * 넣는 기준: 업무에서 옮기는 말이 하나로 정해진 용어만. 일상에서 뜻이 갈리는 낱말(trip, 설정값 등)은 홀로 넣지 않는다. */
(function (root) {
  "use strict";

  const BUILTIN_GLOSSARY = `
# 계측제어·원자력
계측제어 = instrumentation and control
원자로보호계통 = reactor protection system
원자로냉각재계통 = reactor coolant system
원자로 냉각재 = reactor coolant
원자로 트립 = reactor trip
공학적안전설비 = engineered safety features
주제어실 = main control room
가압기 = pressurizer
증기발생기 = steam generator
제어봉 = control rod
트립 설정값 = trip setpoint
압력 전송기 = pressure transmitter
온도 전송기 = temperature transmitter
수위 전송기 = level transmitter
유량 전송기 = flow transmitter
교정 = calibration
조정 전 값 = as-found
조정 후 값 = as-left
정기점검시험 = surveillance test

# 안전 설계
안전 등급 = safety class
단일고장기준 = single failure criterion
공통원인고장 = common cause failure
다중성 = redundancy
다양성 = diversity
고장 안전 = fail-safe
자가진단 = self-diagnostic
격리 장치 = isolation device
인터록 = interlock

# 품질·형상관리
품질보증 = quality assurance
부적합 사항 = nonconformance
부적합 보고서 = nonconformance report
시정 조치 = corrective action
편차 기록부 = deviation log
형상관리 = configuration management
형상 항목 = configuration item
형상통제위원회 = configuration control board
변경통제위원회 = change control board
기준선 = baseline
변경 요청서 = change request
개정 이력 = revision history

# 소프트웨어 개발·시험
확인 및 검증 = verification and validation
요구사항 명세서 = requirements specification
설계 기술서 = design description
버전 기술 문서 = version description document
추적성 매트릭스 = traceability matrix
위해도 분석 = hazard analysis
시험 = test
시험 절차서 = test procedure
시험 계획서 = test plan
시험 사례 = test case
시험 책임자 = test supervisor
단위시험 = unit test
통합시험 = integration test
인수시험 = acceptance test
`;

  root.DT = Object.assign(root.DT || {}, { builtinGlossary: BUILTIN_GLOSSARY });
  if (typeof module !== "undefined" && module.exports) module.exports = BUILTIN_GLOSSARY;
})(typeof globalThis !== "undefined" ? globalThis : this);
