# todo

## 완료

- [x] 32가지 유형 데이터를 `lib/learningTypes.ts` 공용 모듈로 분리 (`/types`, `/demo` 공유)
- [x] Milestone 1 개인화 커리큘럼 데이터 정의 (`app/demo/milestone1.ts`)
- [x] 유형별 학습 개인화 데모 페이지 `/demo` 구현
  - [x] 5개 차원 토글 → 커리큘럼 즉시 변경
  - [x] 차원별 비교 뷰 (한 차원만 뒤집었을 때의 차이)
  - [x] 유형별 함정/처방, 예상 소요시간·난이도 자동 계산
  - [x] 섹션별 "원본 커리큘럼 보기" 토글
- [x] 홈 / 퀴즈 결과 화면에서 `/demo` 진입 링크 연결 (`/demo?code=XXXXX`)

## 다음에 할 만한 것

- [ ] Milestone 2(문제 쪼개기) 데이터 추가 — `milestone1.ts` 구조 그대로 재사용, 회차 선택 UI 필요
- [ ] 개인화된 커리큘럼을 이미지/PDF로 내보내기 (멘티에게 전달용)
- [ ] 회차별 완료 체크를 Notion에 저장 (`lib/notion.ts` 확장)
