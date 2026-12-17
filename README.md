# 나를 소개하는 포트폴리오 웹사이트

순수 HTML / CSS / JavaScript만으로 만든 반응형 포트폴리오입니다. (외부 라이브러리 없음, Google Fonts만 사용)

- 배포 URL: _GitHub Pages 배포 후 기입_ (예: `https://<아이디>.github.io/<저장소>/`)
- 저장소: _저장소 URL 기입_

## 사용 기술
HTML5 시맨틱 태그, CSS3 (변수, Flexbox, Grid, 미디어쿼리), JavaScript ES6+ (const/let, 화살표 함수, 구조분해, 템플릿 리터럴, map/filter/forEach, fetch + async/await, Intersection Observer, localStorage)

## 폴더 구조
```
index.html
css/style.css
js/main.js
images/profile.svg
```

## 시작하기
1. [js/main.js](js/main.js) 상단 `CONFIG`의 `githubUser`, `displayName`을 본인 정보로 수정
2. [index.html](index.html)의 이름/소셜 링크 수정, `images/`에 본인 사진 추가 후 `alt` 수정
3. VS Code + Live Server로 실행

## 기능 및 기준값 (CONFIG에서 변경 가능)
| 기능 | 기준값 |
|---|---|
| 네비게이션 배경 변경 | 스크롤 **60px** 초과 |
| 스크롤 탑 버튼 표시 | 스크롤 **300px** 초과 |
| Intersection Observer threshold | **0.2** |
| 브레이크포인트 | 768px(태블릿), 1024px(데스크톱), 모바일 퍼스트 |

- 햄버거 메뉴 (`classList.toggle('active')`), 부드러운 스크롤(`scroll-behavior`), 스크롤 탑 버튼
- 다크 모드: `[data-theme="dark"]` 변수 전환, localStorage 저장, 저장값이 없으면 시스템 설정 감지
- GitHub API(`/users/{id}/repos`) → 로딩 / 성공 / 에러(403 포함, 재시도 버튼) / 빈 상태
- 언어별 필터(`filter`), Hero 타이핑 효과 (보너스)
- 폼 검증: 필수값, 이메일 형식, 필드별 에러 메시지, `preventDefault` 후 성공 메시지

## 상태 → 렌더링 흐름 (3가지)
1. 다크 모드: 클릭 → `themeState.theme` 변경 → `renderTheme()`
2. 프로젝트: `loadRepos()` → `projectState.status` (loading/success/error/empty) → `renderProjects()`
3. 폼: input/submit → `validateField()` → 에러 메시지 표시/숨김
4. 필터: 버튼 클릭 → `projectState.filter` → `renderProjects()`

## GitHub Pages 배포
저장소 생성 후 push → Settings → Pages → Branch: `main` / root 선택.

## 스크린샷
`screenshots/` 폴더에 데스크톱 / 모바일 / 다크모드 캡처를 추가하고 아래에 링크하세요.
