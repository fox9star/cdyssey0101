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
├── screenshots/        # 데스크톱, 모바일, 다크 모드, 폼 검증 오류 화면 캡처
├── .nojekyll            # GitHub Pages 정적 파일 그대로 서빙 설정
└── README.md           # 프로젝트 문서 및 설계 정리
```

**분리 기준**: HTML은 문서 의미와 콘텐츠 구조, CSS는 디자인 토큰과 반응형 시각 표현, JS는 상태 관리와 비동기 데이터·사용자 인터랙션 제어만 담당하도록 관심사를 분리했습니다.

## 시작하기
1. [js/main.js](js/main.js) 상단 `CONFIG`의 `githubUser`, `displayName`을 본인 정보로 수정
2. [index.html](index.html)의 이름/소셜 링크 수정, `images/`에 본인 사진 추가 후 `alt` 수정
3. VS Code + Live Server로 실행

---

## 시맨틱 태그 설계 및 선택 기준 (`index.html`)
단순 `<div>` 남용을 피하고, 스크린 리더와 검색 엔진이 문서 구조와 랜드마크를 정확히 해석할 수 있도록 역할에 맞는 시맨틱 태그를 선택했습니다.

| 태그 | 적용 위치 | 선택 기준 및 역할 |
|---|---|---|
| `<header>` | `#header` 상단 고정 영역 | 사이트 로고와 전역 메뉴를 포함하는 페이지 도입부 랜드마크 |
| `<nav>` | `.nav` (`aria-label="주요 메뉴"`) | 페이지 내 주요 섹션 이동 링크 모음을 명시해 보조기기가 내비게이션으로 바로 이동 가능 |
| `<main>` | Hero ~ Contact 본문 전체 | 반복되는 헤더/푸터를 제외한 문서의 핵심 콘텐츠 영역을 단일 랜드마크로 구분 |
| `<section>` | `hero`, `about`, `skills`, `projects`, `contact` | 각각 독립된 주제를 가지는 구획으로 나누고, `<h1>`/`<h2>` 제목과 짝을 이뤄 문서 아웃라인 형성 |
| `<article>` | `.card` (JS 동적 생성 프로젝트 카드) | 개별 저장소 카드가 독립적으로 배포·재사용 가능한 콘텐츠 단위이므로 `<div>` 대신 사용 |
| `<footer>` | `.footer` 하단 영역 | 저작권 표기 및 GitHub/LinkedIn 외부 링크 등 문서 끝 부가 정보 영역 정의 |

---

## CSS 설계 (`css/style.css`)

### 1. 모바일 퍼스트 채택 이유
좁은 화면(모바일)에 필요한 1열 레이아웃과 햄버거 메뉴를 기본 스타일로 먼저 정의한 뒤, 화면이 넓어질 때만 `min-width` 조건으로 규칙을 덧붙이는 **점진적 확장(Progressive Enhancement)** 방식을 택했습니다. 데스크톱 스타일을 모바일에서 다시 덮어쓰는 중복 CSS를 줄여 가독성과 렌더링 성능을 높일 수 있습니다.

### 2. 디자인 변수 그룹화 (`:root`, `[data-theme="dark"]`)
전역 CSS 변수는 주석으로 **색상**, **그림자**, **타이포그래피**, **간격 / 레이아웃** 묶음으로 구분해 관리합니다. 다크 모드에서는 `[data-theme="dark"]` 선택자에서 색상과 그림자 변수만 재정의해 전체 테마가 일괄 전환됩니다.

### 3. 섹션별 Flexbox / Grid 선택 이유
| 레이아웃 기법 | 적용 선택자 | 선택 이유 |
|---|---|---|
| **Flexbox** (1차원 정렬) | `.nav`, `.nav__actions`, `.hero__cta`, `.about__content`, `.skills__list`, `.filters`, `.card`, `.card__meta`, `.contact__form`, `.footer__inner` | 가로 또는 세로 **한 방향**으로 요소를 정렬하고 `justify-content: space-between`, `gap`, `flex-wrap`으로 간격과 줄바꿈을 제어하기에 적합 |
| **Grid** (2차원 격자) | `.projects__grid` | `repeat(auto-fit, minmax(240px, 1fr))`를 통해 최소 카드 너비(`240px`)를 유지하면서 뷰포트 너비에 맞춰 행·열 개수를 자동으로 배치하기 위해 사용 |

### 4. 미디어쿼리 브레이크포인트별 역할
- **기본 (`< 768px`, 모바일)**: 1열 세로 배치, 햄버거 버튼 표시 및 드롭다운 메뉴(`.nav__menu`) 사용
- **`@media (min-width: 768px)` (태블릿)**: 햄버거 버튼 숨김 및 가로 내비게이션 전환, Hero/섹션 제목 확대, About 2열 가로 배치(`.about__content`), Footer 좌우 양끝 정렬
- **`@media (min-width: 1024px)` (데스크톱)**: Hero 제목(`3.8rem`)과 `.container` 좌우 패딩(`--space-3`), 내비게이션 메뉴 간격 확대
- **`@media (prefers-reduced-motion: reduce)` (접근성)**: 동작 최소화 설정 사용자의 애니메이션·전환·부드러운 스크롤을 비활성화하고 `.reveal` 요소를 즉시 표시

---

## 이벤트 처리 설계 (`addEventListener` & 이벤트 위임)

### 1. 인라인(`onclick`) 대신 `addEventListener`를 사용한 이유
- **관심사 분리와 유지보수성**: HTML 마크업에 JS 호출 코드를 섞지 않아 구조(`index.html`)와 동작(`js/main.js`)을 독립적으로 수정할 수 있습니다.
- **다중 리스너 및 성능 옵션 지원**: 동일 요소에 여러 핸들러를 충돌 없이 등록할 수 있고, `window.addEventListener('scroll', onScroll, { passive: true })`처럼 스크롤 성능 옵션을 지정할 수 있습니다.
- **전역 스코프 오염 방지**: 인라인 이벤트는 전역 함수 노출을 강제하지만, `addEventListener`는 지역/모듈 스코프의 핸들러를 직접 연결할 수 있습니다.

### 2. 이벤트 위임(`filtersBox.addEventListener`)을 사용한 이유
- 언어 필터 버튼(`.filter-btn`)은 GitHub API 응답 결과에 따라 동적으로 생성되고 상태 변경 시 `innerHTML`로 다시 렌더링됩니다.
- 각 버튼에 개별 리스너를 붙이면 재렌더링할 때마다 리스너를 다시 연결해야 하지만, 변하지 않는 부모 컨테이너 `#filters`에 리스너를 한 번만 등록하고 `e.target.closest('.filter-btn')`으로 클릭된 버튼을 판별하면 동적 DOM 갱신 이후에도 메모리 효율적으로 동작합니다.

---

## 기능 및 인터랙션 구조 (`js/main.js`)

### 설정 기준값 (`CONFIG`)
| 기능 | 기준값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 초과 |
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 초과 |
| Intersection Observer `threshold` | **0.2** |
| 최대 저장소 조회 수 (`maxRepos`) | **12** |

### 섹션별 인터랙션 역할
- **헤더 / 내비게이션**: `#hamburger` 클릭 시 `.nav__menu` 및 버튼의 `.active`와 `aria-expanded`를 토글하고, `.nav__link` 클릭 시 모바일 메뉴를 닫습니다. 스크롤이 `60px`를 초과하면 `#header`에 `.scrolled` 클래스를 적용해 반투명 배경과 그림자를 표시합니다.
- **본문 섹션 (`.reveal`)**: `IntersectionObserver`가 각 `.reveal` 요소의 20%(`threshold: 0.2`)가 뷰포트에 들어오는 순간 `.visible` 클래스를 추가해 등장 애니메이션을 실행하고 `obs.unobserve(entry.target)`으로 감시를 해제합니다.
- **전역 플로팅 버튼 (`#scroll-top`)**: 스크롤이 `300px`를 초과하면 `.visible` 클래스를 부여해 버튼을 노출하고, 클릭 시 `window.scrollTo({ top: 0, behavior: 'smooth' })`로 최상단으로 이동합니다.

### 초기 테마 결정 순서 (`initTheme()`)
1. `localStorage.getItem('theme')`로 사용자가 이전에 저장한 테마를 먼저 조회합니다.
2. 저장된 값이 없으면(`??`) `window.matchMedia('(prefers-color-scheme: dark)').matches`로 OS/브라우저 다크 모드 설정을 감지합니다.
3. 결정된 테마(`'dark'` 또는 `'light'`)를 `themeState.theme`에 반영한 뒤 `renderTheme()`를 호출해 `<html data-theme="...">`, 토글 아이콘(`☀️`/`🌙`), `aria-label`을 동기화합니다.

### GitHub API 비동기 흐름 및 데이터 → DOM 변환 (`loadRepos()`, `renderProjects()`)
- **`try` / `catch` 화면 변화**:
  1. `loadRepos()` 호출 즉시 `status: 'loading'`으로 전환해 로딩 스피너(`.spinner`)를 표시합니다.
  2. `try` 블록에서 `fetch(url)` 응답이 실패(`!res.ok`)하면 `403`은 요청 한도 초과 문구(`API 요청 한도를 초과했습니다 (403). 잠시 후 다시 시도하세요.`), 그 외 일반 오류(예: `404` 존재하지 않는 사용자, `500` 서버 장애 등)는 `서버 오류 (상태코드)` 예외를 던집니다. 응답이 정상이면 저장소 배열 길이에 따라 `success`(카드 그리드 및 필터 버튼 렌더링) 또는 `empty`('표시할 프로젝트가 없습니다.' 텍스트 표시)로 화면을 바꿉니다.
  3. `catch (err)` 블록에서는 네트워크 오프라인·타임아웃 등 일반 오류를 포함해 `status: 'error'`(`.status--error`)로 전환하고, 에러 메시지와 함께 **다시 시도**(`#retry-btn`) 버튼을 렌더링합니다.
- **`filter` → `map` → 템플릿 → DOM 주입 흐름**:
  1. `repos.filter(({ language }) => filter === 'All' || language === filter)`로 현재 필터 조건에 맞는 저장소만 추려 `visible` 배열을 만듭니다.
  2. `visible.map(repoCard)`로 각 저장소 객체를 구조분해 할당해 `escapeHTML()`로 XSS를 방지한 `<article class="card">` HTML 문자열 배열로 변환합니다.
  3. `.join('')`으로 하나의 문자열로 합친 뒤 `grid.innerHTML`에 한 번에 DOM 주입합니다.

### Contact 폼 검증 및 필드별 오류 예시
`novalidate`와 `e.preventDefault()`로 기본 브라우저 팝업을 막고, `input` 이벤트(실시간)와 `submit` 이벤트(제출 시 전체 검사)마다 `validateField()`가 필드를 검증합니다.

| 필드 | 입력 예시 | 표시되는 오류/성공 메시지 |
|---|---|---|
| 이름 (`#name`) | 빈 값 또는 공백(`"   "`) | `이름을 입력해주세요.` |
| 이메일 (`#email`) | 빈 값 | `이메일을 입력해주세요.` |
| 이메일 (`#email`) | 형식 불일치(예: `invalid-email`) | `올바른 이메일 형식이 아닙니다.` |
| 메시지 (`#message`) | 빈 값 또는 공백 | `메시지를 입력해주세요.` |
| 전체 통과 후 `submit` | 모든 필드 유효 | `메시지가 전송되었습니다. 감사합니다!` + `form.reset()` |

![폼 검증 오류 화면](screenshots/form-errors.png)

---

## 상태 → 렌더링 흐름 및 상태 객체 매핑

### 상태 갱신 순서도 (이벤트 → 상태 → 렌더링)
1. **다크 모드**: `#theme-toggle` 클릭 → `setTheme()`가 `themeState.theme` 갱신 및 `localStorage` 저장 → `renderTheme()`가 `data-theme` 속성·아이콘 반영
2. **프로젝트 조회**: `loadRepos()` 호출(또는 `#retry-btn` 클릭) → `setProjectState()`가 `projectState.status`/`repos`/`errorMessage` 갱신 → `renderProjects()`가 상태별 UI 및 카드 목록 반영
3. **언어 필터**: `#filters` 내 `.filter-btn` 클릭(이벤트 위임) → `setProjectState()`가 `projectState.filter` 갱신 → `renderProjects()`가 필터링된 카드와 활성 버튼(`.active`) 재렌더링
4. **Contact 폼**: `input` / `submit` 발생 → `validateField()`가 `validators`로 유효성 판별 → `showFieldError()` 또는 `#form-success` 문구 표시·초기화
5. **모바일 메뉴**: `#hamburger` 또는 `.nav__link` 클릭 → 열림/닫힘 상태 토글(`closeMenu()`) → `.active` 클래스 및 `aria-expanded` 속성 반영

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

## 스크린샷

| 데스크톱 (라이트 모드) | 다크 모드 |
|---|---|
| ![데스크톱 라이트 모드](screenshots/desktop.png) | ![데스크톱 다크 모드](screenshots/dark-mode.png) |

| 모바일 (390px) | 폼 검증 오류 상태 |
|---|---|
| ![모바일 화면](screenshots/mobile.png) | ![폼 검증 오류 화면](screenshots/form-errors.png) |
