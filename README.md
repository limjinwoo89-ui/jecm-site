# 기업과 공동체 경영연구 — 기업과공동체연구소 홈페이지 시안

정적 HTML 사이트 (외부 CDN·외부 스크립트 없음, 자체 호스팅 웹폰트).
GitHub Pages 등 정적 호스팅에 `jec-site/` 폴더를 그대로 올리면 바로 동작합니다.

## 구조

- `index.html` — 홈 (히어로 · 학술지 소개 · 독립 학술지 섹션 6 · 연구소 소개 · 최근 공지/Call for Papers · 2027 발행 계획)
- `about.html` — 연구소 소개 (미션·비전·핵심가치 · 연구분야 · 연구소장 인사말 · 조직 · 추진 현황)
- `journal.html` — 학술지 소개 (Aims & Scope · 게재 논문 유형 · 발행 정보 · 운영 원칙)
- `editorial-board.html` — 편집위원회
- `ethics-committee.html` — 윤리위원회
- `submission.html` — 원고제출방법 (JAMS 안내) · `#jams`
- `schedule.html` — 발행일정 및 비용
- `regulations.html` — 규정 (문서 6종 + 통합본 + 핵심 규정 요약)
- `archive.html` — 학술지자료실
- `notices.html` — 공지사항 / Call for Papers (`#cfp`, `#board`, `#ethics`, `#rules`)
- `404.html`
- `assets/` — `styles.css`, `app.js`, `jecm-logo-a.png`(헤더 로고 A안 916×136), `favicon.png`·`favicon-192.png`·`apple-touch-icon.png`(공식 나무 심볼 파비콘), `fonts/` (JEC Serif / JEC Sans woff2 subset)
- `docs/` — 창간 규정 세트 문서가 있는 경우 복사되어 내려받기 링크로 연결됩니다.
  (`downloads/jec-launch-pack/`에 문서가 생기면 `python3 work/jec-site/build.py`를 다시 실행)

## 확정 반영 사항 (2027-01-01 기준)

- 학술지명: 《기업과 공동체 경영연구》 / Journal of Enterprise and Community Management / 약칭 JECM
- 발행기관: 사단법인 기업과공동체 부설 기업과공동체연구소
- 발행 주기: 연 2회 — 매년 3월 31일, 9월 30일 · 온라인 오픈액세스(OA) · CC BY 4.0
- 창간호: 제1권 제1호, 2027년 3월 31일 발간 / 제2호: 2027년 9월 30일
- 창간호 투고 마감: 2027년 1월 31일(일) 23:59 (게재 확정 3월 10일)
- 학술지 누리집: https://jecm.bsen.co.kr/ (HTTPS)
- 임시이사회: 2026년 12월 31일 (사)기업과공동체 사무실, 재적이사 2인 중 2인 찬성
- 인선: 초대 연구소장 겸 편집위원장 홍재범 교수 · 편집위원 정현우·임경수·류정란·임진우(부산과학기술대학교 · 편집간사 겸임, 2027-01-01 추가 확정)
- 비고: 편집위원 5인 중 (사)기업과공동체 임원 2인(임경수 이사장·임진우 부이사장) 포함(40%) — 규정 제21조②(임원 1/3 이내)·외부 위원 과반은 외부 위원 추가 위촉(정원 10인 이상) 시 충족 예정. 임진우 위원 편집간사 겸임(본인 투고 논문은 심사위원 배정·심사·판정 회피·제척)
- 심사료·게재료 3단계: 창간호 0원(전액 무료) / 제1권 제2호~KCI 등재후보 선정 전 심사료 60,000원·게재료 100,000원(외부 연구비·사사표기 200,000원) / KCI 등재후보·등재 후 심사료 60,000~90,000원·게재료 200,000~300,000원(사사표기 300,000~400,000원, 추후 편집위원회 의결로 최종 확정)

## 검색 차단

모든 페이지에 `<meta name="robots" content="noindex,nofollow">`, `robots.txt`는 `Disallow: /`.
정식 오픈 시 두 곳을 해제합니다.

## 미확정 자리표시 (지어내지 않고 표시)

- 인물: 연구윤리위원장·윤리위원·연구위원 `[위촉 예정]`, 위원별 소속·전공분야 `[기입 필요]`
- 주소·전화·이메일: `[기입 필요]`
- eISSN / ISSN / DOI: `[발급 예정]` / `[도입 예정]` (eISSN은 2026-12-30 온라인 접수)
- JAMS URL: `[URL 기입 필요]`
- 비용: 면제·감면 기준 `[기입 필요]` (심사료·게재료 금액은 3단계 정책 반영)

## 폰트 재생성

본문 글자가 바뀌면 `python3 work/jec-site/build.py`를 다시 실행하면 사용된 글자만으로
`assets/fonts/jec-serif.woff2`, `jec-sans.woff2`가 다시 서브셋됩니다.
(원본: `work/jec-site/_fonts_src/` Noto Serif KR / Noto Sans KR 가변폰트, SIL OFL)
