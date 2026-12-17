// ===== 설정 (본인 정보로 수정) =====
const CONFIG = {
  githubUser: 'fox9star',     // GitHub 아이디 (Projects 섹션의 저장소 목록 출처)
  displayName: 'fox9star',    // Hero 타이핑 효과에 표시되는 이름
  navScrollThreshold: 60,     // 네비게이션 배경 변경 기준 (px)
  scrollTopThreshold: 300,    // 스크롤 탑 버튼 표시 기준 (px)
  observerThreshold: 0.2,     // Intersection Observer threshold
  maxRepos: 12,
};

// ===== 공통 DOM =====
const header = document.querySelector('#header');
const hamburger = document.querySelector('#hamburger');
const navMenu = document.querySelector('#nav-menu');
const themeToggle = document.querySelector('#theme-toggle');
const scrollTopBtn = document.querySelector('#scroll-top');

// ===== 1. 다크 모드: 이벤트 → state.theme → 렌더 =====
const THEME_KEY = 'theme';
const themeState = { theme: 'light' };

const renderTheme = () => {
  document.documentElement.setAttribute('data-theme', themeState.theme);
  const isDark = themeState.theme === 'dark';
  themeToggle.textContent = isDark ? '☀️' : '🌙';
  themeToggle.setAttribute('aria-label', isDark ? '라이트 모드 전환' : '다크 모드 전환');
};

const setTheme = (theme) => {
  themeState.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  renderTheme();
};

const initTheme = () => {
  const saved = localStorage.getItem(THEME_KEY);
  // 저장값이 없으면 시스템 설정 감지 (보너스)
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  themeState.theme = saved ?? (prefersDark ? 'dark' : 'light');
  renderTheme();
};

themeToggle.addEventListener('click', () => {
  setTheme(themeState.theme === 'dark' ? 'light' : 'dark');
});

// ===== 2. 햄버거 메뉴 =====
const closeMenu = () => {
  navMenu.classList.remove('active');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
};

hamburger.addEventListener('click', () => {
  const isOpen = navMenu.classList.toggle('active');
  hamburger.classList.toggle('active', isOpen);
  hamburger.setAttribute('aria-expanded', String(isOpen));
});

// 부드러운 스크롤은 CSS(scroll-behavior)가 처리, 메뉴 클릭 시 메뉴만 닫는다
document.querySelectorAll('.nav__link').forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// ===== 3. 스크롤: 네비 배경 / 스크롤 탑 버튼 =====
const onScroll = () => {
  const { scrollY } = window;
  header.classList.toggle('scrolled', scrollY > CONFIG.navScrollThreshold);
  scrollTopBtn.classList.toggle('visible', scrollY > CONFIG.scrollTopThreshold);
};
window.addEventListener('scroll', onScroll, { passive: true });
scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== 4. 스크롤 애니메이션 (Intersection Observer) =====
const initReveal = () => {
  const targets = document.querySelectorAll('.reveal');
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: CONFIG.observerThreshold });
  targets.forEach((el) => observer.observe(el));
};

// ===== 5. 타이핑 효과 (보너스) =====
const initTyping = () => {
  const el = document.querySelector('#typing');
  const text = CONFIG.displayName;
  let i = 0;
  const tick = () => {
    el.textContent = text.slice(0, ++i);
    if (i < text.length) setTimeout(tick, 150);
  };
  tick();
};

// ===== 6. GitHub API: 로딩/성공/에러/빈 상태 =====
const grid = document.querySelector('#projects-grid');
const statusBox = document.querySelector('#projects-status');
const filtersBox = document.querySelector('#filters');

const projectState = {
  status: 'idle',   // idle | loading | success | error | empty
  repos: [],
  filter: 'All',
  errorMessage: '',
};

const escapeHTML = (str = '') => str.replace(/[&<>"']/g, (c) => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));

const repoCard = ({ name, description, html_url, language, stargazers_count }) => `
  <article class="card">
    <h3 class="card__title"><a href="${html_url}" target="_blank" rel="noopener">${escapeHTML(name)}</a></h3>
    <p class="card__desc">${escapeHTML(description ?? '설명이 없습니다.')}</p>
    <div class="card__meta">
      <span>${escapeHTML(language ?? 'N/A')}</span>
      <span>★ ${stargazers_count}</span>
    </div>
  </article>`;

const renderFilters = () => {
  const languages = [...new Set(projectState.repos.map(({ language }) => language).filter(Boolean))];
  const items = ['All', ...languages];
  filtersBox.innerHTML = projectState.status === 'success'
    ? items.map((lang) => `
        <button type="button" class="filter-btn ${lang === projectState.filter ? 'active' : ''}" data-lang="${escapeHTML(lang)}">${escapeHTML(lang)}</button>`).join('')
    : '';
};

const renderProjects = () => {
  const { status, repos, filter, errorMessage } = projectState;
  grid.innerHTML = '';
  statusBox.innerHTML = '';

  if (status === 'loading') {
    statusBox.innerHTML = '<div class="spinner" role="status"></div><p>로딩 중...</p>';
  } else if (status === 'error') {
    statusBox.classList.add('status--error');
    statusBox.innerHTML = `<p>프로젝트를 불러올 수 없습니다.</p><p>${escapeHTML(errorMessage)}</p>
      <button type="button" class="btn btn--primary" id="retry-btn">다시 시도</button>`;
    document.querySelector('#retry-btn').addEventListener('click', loadRepos);
  } else if (status === 'empty') {
    statusBox.textContent = '표시할 프로젝트가 없습니다.';
  } else if (status === 'success') {
    const visible = repos.filter(({ language }) => filter === 'All' || language === filter);
    grid.innerHTML = visible.map(repoCard).join('');
  }
  if (status !== 'error') statusBox.classList.remove('status--error');
  renderFilters();
};

const setProjectState = (patch) => {
  Object.assign(projectState, patch);
  renderProjects();
};

async function loadRepos() {
  // 요청 시작 직후 로딩 스피너를 표시해 대기 상태를 즉시 피드백
  setProjectState({ status: 'loading' });
  try {
    const url = `https://api.github.com/users/${CONFIG.githubUser}/repos?sort=updated&per_page=${CONFIG.maxRepos}`;
    const res = await fetch(url);
    if (!res.ok) {
      // 403 요청 한도 초과와 일반 HTTP 오류(404/500 등)를 구분해 안내 메시지 생성
      throw new Error(res.status === 403 ? 'API 요청 한도를 초과했습니다 (403). 잠시 후 다시 시도하세요.' : `서버 오류 (${res.status})`);
    }
    const repos = await res.json();
    // 응답 배열 길이에 따라 카드 렌더링(success) 또는 빈 상태 안내(empty)로 분기
    setProjectState({ repos, filter: 'All', status: repos.length ? 'success' : 'empty' });
  } catch (err) {
    // HTTP 오류나 네트워크 단절 시 에러 문구와 재시도 버튼을 노출하기 위해 error 상태로 전환
    setProjectState({ status: 'error', errorMessage: err.message });
  }
}

filtersBox.addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-btn');
  if (btn) setProjectState({ filter: btn.dataset.lang });
});

// ===== 7. 폼 검증: 입력 → 유효성 상태 → 에러 표시 =====
const form = document.querySelector('#contact-form');
const successMsg = document.querySelector('#form-success');
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const validators = {
  name: (v) => (v.trim() ? '' : '이름을 입력해주세요.'),
  email: (v) => {
    if (!v.trim()) return '이메일을 입력해주세요.';
    return EMAIL_RE.test(v.trim()) ? '' : '올바른 이메일 형식이 아닙니다.';
  },
  message: (v) => (v.trim() ? '' : '메시지를 입력해주세요.'),
};

const showFieldError = (field, message) => {
  document.querySelector(`#${field}-error`).textContent = message;
  document.querySelector(`#${field}`).closest('.form__group').classList.toggle('invalid', Boolean(message));
};

const validateField = (field) => {
  const message = validators[field](form.elements[field].value);
  showFieldError(field, message);
  return !message;
};

Object.keys(validators).forEach((field) => {
  form.elements[field].addEventListener('input', () => {
    successMsg.textContent = '';
    validateField(field);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const results = Object.keys(validators).map(validateField);
  if (results.every(Boolean)) {
    successMsg.textContent = '메시지가 전송되었습니다. 감사합니다!';
    form.reset();
  } else {
    successMsg.textContent = '';
  }
});

// ===== 초기화 =====
document.querySelector('#year').textContent = new Date().getFullYear();
document.querySelector('#github-link').href = `https://github.com/${CONFIG.githubUser}`;
initTheme();
initReveal();
initTyping();
onScroll();
loadRepos();
