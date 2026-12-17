# 나를 소개하는 포트폴리오 웹사이트

순수 HTML / CSS / JavaScript만으로 만든 반응형 포트폴리오입니다. (외부 라이브러리 없음, Google Fonts만 사용)

- **배포 URL**: https://fox9star.github.io/cdyssey0101/
- **저장소**: https://github.com/fox9star/cdyssey0101

## 사용 기술
HTML5 시맨틱 태그, CSS3 (변수, Flexbox, Grid, 미디어쿼리), JavaScript ES6+ (`const`/`let`, 화살표 함수, 구조분해, 템플릿 리터럴, `map`/`filter`/`forEach`, `fetch` + `async`/`await`, `IntersectionObserver`, `localStorage`)

## 폴더 구조 및 파일별 책임
```text
.
├── index.html          # 시맨틱 HTML5 문서 구조, 메타 태그, 접근성 속성(aria-*), 섹션 마크업
├── css/
│   └── style.css       # 디자인 토큰(:root, 다크 모드), 모바일 퍼스트 레이아웃, 미디어쿼리, 전환 효과
├── js/
│   └── main.js         # 상태 객체, addEventListener 이벤트 처리, GitHub API 연동, 동적 DOM 렌더링, 폼 검증
├── images/
│   ├── profile.svg     # About 섹션 프로필 일러스트
│   └── favicon.svg     # 브라우저 탭 파비콘
├── screenshots/        # 브레이크포인트·인터랙션·API 상태·폼 검증 실행 캡처
├── .nojekyll            # GitHub Pages 정적 파일 그대로 서빙 설정
└── README.md           # 프로젝트 문서 및 설계 정리
```

**분리 기준 및 경계 사례**:
- **HTML (`index.html`)**: 인라인 이벤트(`onclick`)나 인라인 스타일을 두지 않고 문서 의미와 접근성 속성(`aria-label`, `aria-live`, `aria-expanded`)만 정의합니다.
- **CSS (`css/style.css`)**: 데이터 로직 없이 `[data-theme="dark"]`, `.active`, `.scrolled`, `.visible`, `.invalid` 같은 **상태 클래스·속성에 따른 시각 표현**만 담당합니다.
- **JS (`js/main.js`)**: 인라인 스타일을 직접 계산·대입하지 않고 상태 객체 갱신 후 상태 클래스 토글과 데이터 기반 DOM 렌더링만 수행합니다.

## 시작하기
1. [js/main.js](js/main.js) 상단 `CONFIG`의 `githubUser`, `displayName`을 본인 정보로 수정
2. [index.html](index.html)의 이름/소셜 링크 수정, `images/`에 본인 사진 추가 후 `alt` 수정
3. VS Code + Live Server로 실행

---

## 시맨틱 태그 설계 및 선택 기준 (`index.html`)
단순 `<div>` 남용을 피하고, 스크린 리더와 검색 엔진이 문서 구조와 랜드마크를 정확히 해석할 수 있도록 역할에 맞는 시맨틱 태그를 선택했습니다.

| 태그 | 적용 위치 | 랜드마크 / 역할 및 선택 기준 |
|---|---|---|
| `<header>` | `#header` 상단 고정 영역 | 배너 랜드마크: 사이트 로고와 전역 메뉴를 묶는 페이지 도입부 |
| `<nav>` | `.nav` (`aria-label="주요 메뉴"`) | 내비게이션 랜드마크: 주요 섹션 이동 링크 모음을 명시해 보조기기 바로 이동 지원 |
| `<main>` | Hero ~ Contact 본문 전체 | 메인 랜드마크: 반복되는 헤더/푸터를 제외한 핵심 콘텐츠 영역을 단일 구획으로 구분 |
| `<section>` | `hero`, `about`, `skills`, `projects`, `contact` | 독립된 주제를 가지는 섹션 구획으로 나누고 `<h1>`/`<h2>` 제목과 짝을 이뤄 문서 아웃라인 형성 |
| `<article>` | `.card` (JS 동적 생성 프로젝트 카드) | 개별 저장소 카드가 독립적으로 배포·재사용 가능한 콘텐츠 단위이므로 `<div>` 대신 `<article>` 선택 |
| `<footer>` | `.footer` 하단 영역 | 콘텐츠 정보(contentinfo) 랜드마크: 저작권 표기 및 GitHub/LinkedIn 외부 링크 정의 |

---

## CSS 설계 (`css/style.css`)

### 1. 모바일 퍼스트 채택 이유
좁은 화면(모바일)에 필요한 1열 레이아웃과 햄버거 메뉴를 기본 규칙으로 먼저 선언하고, 화면이 넓어질 때만 `min-width` 조건으로 규칙을 덧붙이는 **점진적 확장(Progressive Enhancement)** 전략을 사용했습니다.
- 예를 들어 `.nav__menu`는 기본에서 세로 드롭다운 1벌만 정의한 뒤 `768px` 이상에서만 `flex-direction: row`로 확장하므로, 데스크톱 규칙을 모바일에서 `display: block`→`none`으로 다시 덮어쓰는 불필요한 CSS 선언을 줄일 수 있습니다.

### 2. 디자인 변수 그룹화 및 섹션별 활용 (`:root`, `[data-theme="dark"]`)
전역 변수를 주석으로 **색상**, **그림자**, **타이포그래피**, **간격 / 레이아웃**으로 구분해 관리합니다.
- **헤더**: `--header-h`(`64px`), `--color-nav-scrolled`로 고정 높이와 스크롤 반투명 배경 적용
- **카드/섹션**: `--space-3`(`1.5rem`), `--space-5`(`5rem`), `--radius`(`12px`), `--shadow`로 카드 여백·모서리·입체감 통일
- **폼 검증**: `--color-error`, `--color-success`로 오류 테두리·성공 안내 색상 일관 유지

### 3. 섹션별 Flexbox / Grid 선택 이유
| 레이아웃 기법 | 적용 위치 | 선택 이유 |
|---|---|---|
| **Flexbox** (1차원 정렬) | `.nav`(로고·메뉴 양끝 배치), `.nav__actions`(테마·햄버거 버튼), `.hero__cta`, `.about__content`, `.skills__list`, `.filters`, `.card`·`.card__meta`, `.contact__form`, `.footer__inner` | 가로 또는 세로 **단일 축** 정렬과 `justify-content: space-between`, `gap`, `flex-wrap` 줄바꿈 제어에 적합 |
| **Grid** (2차원 격자) | `.projects__grid` (`repeat(auto-fit, minmax(240px, 1fr))`) | 최소 카드 너비(`240px`)를 보장하면서 뷰포트 너비에 따라 열 개수와 행 정렬을 자동으로 구성하기 위해 사용 |

### 4. 미디어쿼리 브레이크포인트별 역할 및 실제 화면
- **기본 (`< 768px`, 모바일)**: 1열 세로 배치, 햄버거 버튼 표시 및 드롭다운 메뉴(`.nav__menu`) 사용
- **`@media (min-width: 768px)` (태블릿)**: 햄버거 버튼 숨김 및 가로 내비게이션 전환, Hero/섹션 제목 확대, About 2열 가로 배치(`.about__content`), Footer 좌우 양끝 정렬
- **`@media (min-width: 1024px)` (데스크톱)**: Hero 제목(`3.8rem`)과 `.container` 좌우 패딩(`--space-3`), 내비게이션 메뉴 간격 확대
- **`@media (prefers-reduced-motion: reduce)` (접근성)**: 동작 최소화 설정 사용자의 애니메이션·전환·부드러운 스크롤을 비활성화하고 `.reveal` 요소를 즉시 표시

| 모바일 (`390px`) | 태블릿 (`768px`) | 데스크톱 (`1280px`) |
|---|---|---|
| ![모바일 화면](screenshots/mobile.png) | ![태블릿 화면](screenshots/tablet.png) | ![데스크톱 화면](screenshots/desktop.png) |

---

## 이벤트 처리 설계 (`addEventListener` & 이벤트 위임)

### 1. 인라인(`onclick`) 대신 `addEventListener`를 사용한 이유
- **관심사 분리**: HTML에 JS 코드를 섞지 않아 마크업과 동작 로직을 독립적으로 유지보수할 수 있습니다.
- **다중 리스너 및 성능 옵션**: 동일 요소에 여러 핸들러를 충돌 없이 연결하고, `{ passive: true }`로 스크롤 성능을 개선할 수 있습니다.
- **스코프 보호**: 전역 함수 노출을 피하고 지역 스코프의 핸들러를 직접 바인딩할 수 있습니다.

### 2. 이벤트 위임(`filtersBox.addEventListener`)을 사용한 이유
- **동적 요소 재등록 불필요**: API 응답으로 `.filter-btn`이 재렌더링되어도 부모 `#filters`에 한 번만 등록된 리스너가 계속 동작합니다.
- **메모리 효율**: 버튼 개수만큼 리스너를 만들지 않고 `e.target.closest('.filter-btn')`으로 클릭 대상을 판별합니다.

---

## 기능 및 인터랙션 구조 (`js/main.js`)

### 설정 기준값 (`CONFIG`)
| 기능 | 기준값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 초과 |
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 초과 |
| Intersection Observer `threshold` | **0.2** |
| 최대 저장소 조회 수 (`maxRepos`) | **12** |

### 섹션별 인터랙션 역할 및 실행 증거
- **헤더 / 내비게이션**: `#hamburger` 클릭 시 `.nav__menu`·버튼의 `.active`와 `aria-expanded`를 토글해 드롭다운 메뉴를 열고 닫으며, 스크롤이 `60px`를 초과하면 `#header`에 `.scrolled` 클래스를 적용합니다.
- **본문 섹션 (`.reveal`)**: `IntersectionObserver`가 `.reveal` 요소의 20%(`threshold: 0.2`) 진입 시 `.visible` 클래스를 추가해 등장 애니메이션을 실행하고 `obs.unobserve(entry.target)`으로 감시를 해제합니다.
- **전역 플로팅 버튼 (`#scroll-top`)**: 스크롤이 `300px`를 초과하면 `.visible` 클래스로 버튼을 표시하고, 클릭 시 `window.scrollTo({ top: 0, behavior: 'smooth' })`로 최상단으로 이동합니다.

| 모바일 햄버거 메뉴 열림 (`#hamburger` 클릭) | 스크롤 후 헤더 배경 전환 · 카드 등장 · 맨위로 버튼 (`↑`) |
|---|---|
| ![모바일 햄버거 메뉴 열림](screenshots/mobile-menu.png) | ![스크롤 인터랙션 및 맨위로 버튼](screenshots/scroll-interaction.png) |

### 초기 테마 결정 우선순위 (`initTheme()`)
**우선순위**: `localStorage.getItem('theme')` 저장값 → 저장값이 없으면(`??`) `window.matchMedia('(prefers-color-scheme: dark)').matches` 시스템 설정 → 기본 `'light'` 순으로 결정한 뒤 `renderTheme()`를 실행합니다.

### GitHub API 비동기 흐름 및 데이터 → DOM 변환 (`loadRepos()`, `renderProjects()`)
- **`try` / `catch` 분기 및 화면 변화**:
  1. `loadRepos()` 호출 즉시 `status: 'loading'`으로 전환해 로딩 스피너(`.spinner`)를 표시합니다.
  2. `try` 블록에서 `!res.ok`이면 `403` 한도 초과 메시지와 그 외 일반 HTTP 오류(`404`, `500` 등 `서버 오류 (상태코드)`)를 구분해 예외를 던지고, 정상 응답이면 배열 길이에 따라 `success`(카드 그리드+필터) 또는 `empty`('표시할 프로젝트가 없습니다.')로 화면을 바꿉니다.
  3. `catch (err)` 블록에서는 HTTP 오류·네트워크 단절 시 `status: 'error'`(`.status--error`)로 전환해 오류 문구와 **다시 시도**(`#retry-btn`) 버튼을 렌더링합니다.
- **필터링과 카드 생성 단계 분리 (`renderProjects()`)**:
  1. **필터링 단계**: `repos.filter(({ language }) => filter === 'All' || language === filter)`로 선택된 언어와 일치하는 저장소 배열 `visible` 추출
  2. **카드 템플릿 생성 단계**: `visible.map(repoCard)`로 각 저장소 객체를 구조분해 할당해 `escapeHTML()`이 적용된 `<article class="card">` 문자열 배열 생성
  3. **DOM 주입 단계**: `.join('')`으로 문자열을 결합한 뒤 `grid.innerHTML`에 일괄 반영

| API 성공 (`status: 'success'`, 필터 + 카드 그리드) | API 오류 (`status: 'error'`, 안내 + 다시 시도 버튼) |
|---|---|
| ![GitHub Projects 성공 화면](screenshots/scroll-interaction.png) | ![GitHub Projects 오류 화면](screenshots/projects-error.png) |

### Contact 폼 검증 조건 및 필드별 오류 예시
`novalidate`와 `e.preventDefault()`로 기본 브라우저 팝업을 막고, `input` 이벤트(실시간)와 `submit` 이벤트(제출 시 전체 검사)마다 `validateField()`가 `validators` 규칙을 검사합니다.

| 필드 | 검증 조건 | 입력 예시 | 표시되는 오류/성공 메시지 |
|---|---|---|---|
| 이름 (`#name`) | `v.trim()` 비어 있지 않음 | 빈 값 또는 공백(`"   "`) | `이름을 입력해주세요.` |
| 이메일 (`#email`) | 공백 여부 확인 후 정규식(`EMAIL_RE`) 검사 | 빈 값 | `이메일을 입력해주세요.` |
| 이메일 (`#email`) | 공백 여부 확인 후 정규식(`EMAIL_RE`) 검사 | 형식 불일치(`invalid-email`) | `올바른 이메일 형식이 아닙니다.` |
| 메시지 (`#message`) | `v.trim()` 비어 있지 않음 | 빈 값 또는 공백 | `메시지를 입력해주세요.` |
| 전체 통과 후 `submit` | 모든 `validators`가 `true` 반환 | 모든 필드 유효 | `메시지가 전송되었습니다. 감사합니다!` + `form.reset()` |

![폼 검증 오류 화면](screenshots/form-errors.png)

---

## 상태 → 렌더링 흐름 및 상태 객체 매핑

모든 주요 UI는 DOM을 직접 여기저기서 수정하지 않고 **상태 객체(`themeState`, `projectState`)를 단일 진실 공급원(Single Source of Truth)으로 유지**합니다. 상태를 한 곳에서 변경한 뒤 전용 렌더 함수(`renderTheme()`, `renderProjects()`)만 호출하므로, 어떤 이벤트가 발생하더라도 현재 상태와 화면 표시가 항상 일치하며 오류 발생 시 상태값만 추적해 예측 가능하게 디버깅할 수 있습니다.

### 이벤트 → 상태 → 렌더링 흐름
1. **다크 모드**: `#theme-toggle` 클릭 → `setTheme()`가 `themeState.theme` 갱신·저장 → `renderTheme()`
2. **프로젝트 조회**: `loadRepos()` / `#retry-btn` 클릭 → `setProjectState()`가 `projectState` 갱신 → `renderProjects()`
3. **언어 필터**: `#filters` 클릭(이벤트 위임) → `setProjectState({ filter })` → `renderProjects()` + `renderFilters()`
4. **Contact 폼**: `input` / `submit` → `validateField()`가 `validators` 검사 → `showFieldError()` / `#form-success`
5. **메뉴 / 스크롤**: `#hamburger` 클릭 / `scroll` → `closeMenu()`, `onScroll()` → `.active`, `.scrolled`, `.visible`

### 상태 객체와 렌더 함수 매핑 표
| 상태 객체 / 대상 | 상태 변경 함수 | 주요 관리 필드 | 호출되는 렌더/DOM 반영 함수 | 화면 변화 |
|---|---|---|---|---|
| `themeState` | `initTheme()`, `setTheme()` | `theme` (`'light'` \| `'dark'`) | `renderTheme()` | `<html data-theme>`, 버튼 아이콘(`☀️`/`🌙`), `aria-label` |
| `projectState` | `loadRepos()`, `setProjectState()` | `status`, `repos`, `filter`, `errorMessage` | `renderProjects()` → `renderFilters()` | 스피너 / 카드 그리드 / 에러+재시도 버튼 / 빈 상태, 필터 버튼 |
| 폼 입력 상태 | `validateField()`, `submit` 핸들러 | 필드별 오류 메시지 문자열 | `showFieldError()`, `#form-success` | `.form__group.invalid` 테두리, 필드 하단 오류·성공 메시지 |
| 메뉴 / 스크롤 UI | 햄버거·링크 클릭, `onScroll()` | 메뉴 열림 여부, `window.scrollY` | `closeMenu()`, `classList.toggle()` | 드롭다운 메뉴 표시, `.header.scrolled`, `.scroll-top.visible` |

---

## GitHub Pages 배포
저장소 생성 후 `main` 브랜치에 push → **Settings → Pages → Build and deployment: Deploy from a branch (`main` / `/ (root)`)** 선택.

## 스크린샷 모아보기

| 데스크톱 (라이트 모드) | 다크 모드 |
|---|---|
| ![데스크톱 라이트 모드](screenshots/desktop.png) | ![데스크톱 다크 모드](screenshots/dark-mode.png) |

| 모바일 햄버거 메뉴 | 스크롤 · 맨위로 버튼 · Projects |
|---|---|
| ![모바일 햄버거 메뉴 열림](screenshots/mobile-menu.png) | ![스크롤 인터랙션 화면](screenshots/scroll-interaction.png) |
