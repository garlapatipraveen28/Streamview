/* ============================================================
   StreamView – Shared JavaScript (ES6)
   Handles: navbar scroll, mobile menu, toast, movie data, card rendering
   ============================================================ */

/* ── 1. MOVIE DATABASE ────────────────────────────────────── */
const MOVIES = [
  { id:1,  title:"Inception",           year:2010, rating:8.8, genre:"Sci-Fi",   platform:"Netflix",      emoji:"🌀", badge:"TOP",  colors:"#1a1a4e,#4e1a4e", image:"images/inception.png" },
  { id:2,  title:"Avengers: Endgame",   year:2019, rating:8.4, genre:"Action",   platform:"Prime Video",  emoji:"⚡", badge:"HOT",  colors:"#1a0a2e,#8B0000", image:"images/endgame.png" },
  { id:3,  title:"The Dark Knight",     year:2008, rating:9.0, genre:"Action",   platform:"JioCinema",    emoji:"🦇", badge:"TOP",  colors:"#0a0a1a,#1a1a2e", image:"images/dark_knight.png" },
  { id:4,  title:"Interstellar",        year:2014, rating:8.6, genre:"Sci-Fi",   platform:"Netflix",      emoji:"🌌", badge:"",     colors:"#0d0d2e,#1a3a4e", image:"images/interstellar.png" },
  { id:5,  title:"Parasite",            year:2019, rating:8.5, genre:"Thriller", platform:"ZEE5",         emoji:"🏚", badge:"NEW",  colors:"#1a2e1a,#2e1a1a", image:"images/parasite.png" },
  { id:6,  title:"Dune",                year:2021, rating:8.0, genre:"Sci-Fi",   platform:"Prime Video",  emoji:"🏜", badge:"NEW",  colors:"#3a2a0a,#1a1a0a", image:"images/dune.png" },
  { id:7,  title:"Top Gun: Maverick",   year:2022, rating:8.3, genre:"Action",   platform:"Netflix",      emoji:"✈️", badge:"HOT",  colors:"#0a1a3a,#1a0a1a", image:"images/top_gun.png" },
  { id:8,  title:"Everything Everywhere",year:2022, rating:7.8,genre:"Comedy",   platform:"YouTube",      emoji:"🥢", badge:"NEW",  colors:"#2a1a3a,#1a2a1a", image:"images/eeaao.png" },
  { id:9,  title:"The Batman",          year:2022, rating:7.8, genre:"Action",   platform:"JioCinema",    emoji:"🦇", badge:"",     colors:"#0d0d1a,#1a0d0d", image:"images/the_batman.png" },
  { id:10, title:"RRR",                 year:2022, rating:7.8, genre:"Action",   platform:"Netflix",      emoji:"🔥", badge:"HOT",  colors:"#3a1a0a,#1a0a0a", image:"images/rrr.png" },
  { id:11, title:"KGF Chapter 2",       year:2022, rating:8.4, genre:"Action",   platform:"Prime Video",  emoji:"⛏", badge:"TOP",  colors:"#1a1a0a,#3a2a0a", image:"images/kgf.png" },
  { id:12, title:"Pushpa",              year:2021, rating:7.6, genre:"Action",   platform:"ZEE5",         emoji:"🌿", badge:"",     colors:"#1a2a0a,#2a1a0a", image:"images/pushpa.png" },
  { id:13, title:"Spider-Man: NWH",     year:2021, rating:8.2, genre:"Action",   platform:"Netflix",      emoji:"🕷", badge:"HOT",  colors:"#1a0a3a,#0a2a1a", image:"images/spiderman.png" },
  { id:14, title:"Tenet",               year:2020, rating:7.4, genre:"Sci-Fi",   platform:"Prime Video",  emoji:"⏳", badge:"",     colors:"#0a2a2a,#2a0a2a", image:"images/interstellar.png" },
  { id:15, title:"1917",                year:2019, rating:8.3, genre:"Drama",    platform:"ZEE5",         emoji:"⚔️", badge:"TOP",  colors:"#1a1a0a,#0a1a0a", image:"images/dune.png" },
  { id:16, title:"Joker",               year:2019, rating:8.4, genre:"Drama",    platform:"JioCinema",    emoji:"🃏", badge:"TOP",  colors:"#2a1a0a,#1a0a0a", image:"images/the_batman.png" },
];

const TV_SHOWS = [
  { id:17, title:"Breaking Bad",   year:2008, rating:9.5, genre:"Drama",   platform:"Netflix",      emoji:"⚗️", badge:"TOP",  colors:"#1a2a0a,#0a0a1a", image:"images/parasite.png" },
  { id:18, title:"Money Heist",    year:2017, rating:8.2, genre:"Thriller",platform:"Netflix",      emoji:"🔴", badge:"HOT",  colors:"#8B0000,#1a0a0a", image:"images/rrr.png" },
  { id:19, title:"Sacred Games",   year:2018, rating:8.5, genre:"Crime",   platform:"Netflix",      emoji:"🔱", badge:"TOP",  colors:"#1a1a2e,#2e1a1a", image:"images/pushpa.png" },
  { id:20, title:"Mirzapur",       year:2018, rating:8.4, genre:"Crime",   platform:"Prime Video",  emoji:"🗡", badge:"HOT",  colors:"#2a1a0a,#1a0a0a", image:"images/kgf.png" },
  { id:21, title:"The Family Man", year:2019, rating:8.7, genre:"Thriller",platform:"Prime Video",  emoji:"🕵️", badge:"TOP",  colors:"#0a1a2a,#2a1a0a", image:"images/spiderman.png" },
  { id:22, title:"Scam 1992",      year:2020, rating:9.3, genre:"Drama",   platform:"ZEE5",         emoji:"📈", badge:"TOP",  colors:"#1a0a2e,#0a1a1a", image:"images/top_gun.png" },
  { id:23, title:"Panchayat",      year:2020, rating:8.9, genre:"Comedy",  platform:"Prime Video",  emoji:"🏘", badge:"NEW",  colors:"#1a2a1a,#2a2a0a", image:"images/eeaao.png" },
  { id:24, title:"Stranger Things",year:2016, rating:8.7, genre:"Sci-Fi",  platform:"Netflix",      emoji:"🌀", badge:"HOT",  colors:"#0a0a2a,#1a0a2a", image:"images/inception.png" },
  { id:25, title:"Dark",           year:2017, rating:8.7, genre:"Sci-Fi",  platform:"Netflix",      emoji:"🌑", badge:"TOP",  colors:"#05050d,#0a0a1a", image:"images/dark_knight.png" },
  { id:26, title:"Paatal Lok",     year:2020, rating:7.8, genre:"Crime",   platform:"Prime Video",  emoji:"🌑", badge:"",     colors:"#1a1a0a,#0a0a1a", image:"images/the_batman.png" },
  { id:27, title:"Delhi Crime",    year:2019, rating:8.5, genre:"Crime",   platform:"Netflix",      emoji:"🔍", badge:"TOP",  colors:"#0a0a0a,#1a1a0a", image:"images/parasite.png" },
  { id:28, title:"Four More Shots",year:2019, rating:6.8, genre:"Comedy",  platform:"Prime Video",  emoji:"🍸", badge:"NEW",  colors:"#1a0a2a,#2a0a1a", image:"images/eeaao.png" },
];

const ALL_CONTENT = [...MOVIES, ...TV_SHOWS];
const GENRES      = ["All","Action","Sci-Fi","Drama","Thriller","Comedy","Crime","Romance","Horror"];
const PLATFORMS   = ["All","Netflix","Prime Video","ZEE5","JioCinema","YouTube","SonyLiv"];

/* ── 2. CARD BUILDER ──────────────────────────────────────── */
function buildMovieCard(m, isGrid = false) {
  const badgeClass = m.badge === 'NEW' ? 'new' : m.badge === 'TOP' ? 'top' : m.badge === 'HOT' ? 'hot' : '';
  const badgeHTML  = m.badge ? `<div class="card-badge ${badgeClass}">${m.badge}</div>` : '';
  const basePath = window.location.pathname.includes('/pages/') ? '../' : '';
  const posterContent = m.image ? `<img src="${basePath}${m.image}" alt="${m.title}" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" />` : m.emoji;
  return `
    <div class="movie-card ${isGrid ? 'grid-card' : ''}" onclick="showToast('▶ Playing: ${m.title}')">
      <div class="card-poster">
        <div class="card-poster-bg" style="background:linear-gradient(135deg,${m.colors}); padding:0; overflow:hidden;">${posterContent}</div>
        ${badgeHTML}
        <div class="card-overlay"><div class="play-circle">▶</div></div>
      </div>
      <div class="card-body">
        <div class="card-title">${m.title}</div>
        <div class="card-meta">
          <span class="card-year">${m.year}</span>
          <div class="card-rating">⭐ ${m.rating}</div>
        </div>
        <div class="card-genre">${m.genre}</div>
        <div class="card-platform">${m.platform}</div>
      </div>
    </div>`;
}

/* ── 3. NAVBAR SCROLL ─────────────────────────────────────── */
function initNavbar() {
  const nav = document.querySelector('.navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 50);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* ── 4. MOBILE MENU ───────────────────────────────────────── */
function initMobileMenu() {
  const ham   = document.querySelector('.hamburger');
  const menu  = document.querySelector('.mobile-menu');
  const close = document.querySelector('.mobile-menu-close');
  if (!ham || !menu) return;
  ham.addEventListener('click', () => menu.classList.add('open'));
  if (close) close.addEventListener('click', () => menu.classList.remove('open'));
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));
}

/* ── 5. TOAST ─────────────────────────────────────────────── */
function showToast(msg, duration = 2800) {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove('show'), duration);
}

/* ── 6. ACTIVE NAV LINK ───────────────────────────────────── */
function setActiveNavLink() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
}

/* ── 7. INIT ──────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  setActiveNavLink();
});
