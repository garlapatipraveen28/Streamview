/* ============================================================
   StreamView – Shared JavaScript (ES6)
   Handles: navbar scroll, mobile menu, toast, movie data, card rendering
   ============================================================ */

/* ── 1. MOVIE DATABASE ────────────────────────────────────── */
const MOVIES = [
  { id: 1, title: "Inception", year: 2010, rating: 8.8, genre: "Sci-Fi", platform: "Netflix", emoji: "🌀", badge: "TOP", colors: "#1a1a4e,#4e1a4e", image: "images/inception.png" },
  { id: 2, title: "Avengers: Endgame", year: 2019, rating: 8.4, genre: "Action", platform: "Prime Video", emoji: "⚡", badge: "HOT", colors: "#1a0a2e,#8B0000", image: "images/endgame.png" },
  { id: 3, title: "The Dark Knight", year: 2008, rating: 9.0, genre: "Action", platform: "JioCinema", emoji: "🦇", badge: "TOP", colors: "#0a0a1a,#1a1a2e", image: "images/dark_knight.png" },
  { id: 4, title: "Interstellar", year: 2014, rating: 8.6, genre: "Sci-Fi", platform: "Netflix", emoji: "🌌", badge: "", colors: "#0d0d2e,#1a3a4e", image: "images/interstellar.png" },
  { id: 5, title: "Parasite", year: 2019, rating: 8.5, genre: "Thriller", platform: "ZEE5", emoji: "🏚", badge: "NEW", colors: "#1a2e1a,#2e1a1a", image: "images/parasite.png" },
  { id: 6, title: "Dune", year: 2021, rating: 8.0, genre: "Sci-Fi", platform: "Prime Video", emoji: "🏜", badge: "NEW", colors: "#3a2a0a,#1a1a0a", image: "images/dune.png" },
  { id: 7, title: "Top Gun: Maverick", year: 2022, rating: 8.3, genre: "Action", platform: "Netflix", emoji: "✈️", badge: "HOT", colors: "#0a1a3a,#1a0a1a", image: "images/top_gun.png" },
  { id: 8, title: "Everything Everywhere", year: 2022, rating: 7.8, genre: "Comedy", platform: "YouTube", emoji: "🥢", badge: "NEW", colors: "#2a1a3a,#1a2a1a", image: "images/eeaao.png" },
  { id: 9, title: "The Batman", year: 2022, rating: 7.8, genre: "Action", platform: "JioCinema", emoji: "🦇", badge: "", colors: "#0d0d1a,#1a0d0d", image: "images/the_batman.png" },
  { id: 10, title: "RRR", year: 2022, rating: 7.8, genre: "Action", platform: "Netflix", emoji: "🔥", badge: "HOT", colors: "#3a1a0a,#1a0a0a", image: "images/rrr.png" },
  { id: 11, title: "KGF Chapter 2", year: 2022, rating: 8.4, genre: "Action", platform: "Prime Video", emoji: "⛏", badge: "TOP", colors: "#1a1a0a,#3a2a0a", image: "images/kgf.png" },
  { id: 12, title: "Pushpa", year: 2021, rating: 7.6, genre: "Action", platform: "ZEE5", emoji: "🌿", badge: "", colors: "#1a2a0a,#2a1a0a", image: "images/pushpa.png" },
  { id: 13, title: "Spider-Man: NWH", year: 2021, rating: 8.2, genre: "Action", platform: "Netflix", emoji: "🕷", badge: "HOT", colors: "#1a0a3a,#0a2a1a", image: "images/spiderman.png" },
  { id: 14, title: "Tenet", year: 2020, rating: 7.4, genre: "Sci-Fi", platform: "Prime Video", emoji: "⏳", badge: "", colors: "#0a2a2a,#2a0a2a", image: "images/interstellar.png" },
  { id: 15, title: "1917", year: 2019, rating: 8.3, genre: "Drama", platform: "ZEE5", emoji: "⚔️", badge: "TOP", colors: "#1a1a0a,#0a1a0a", image: "images/dune.png" },
  { id: 16, title: "Joker", year: 2019, rating: 8.4, genre: "Drama", platform: "JioCinema", emoji: "🃏", badge: "TOP", colors: "#2a1a0a,#1a0a0a", image: "images/the_batman.png" },
];

const TV_SHOWS = [
  { id: 17, title: "Breaking Bad", year: 2008, rating: 9.5, genre: "Drama", platform: "Netflix", emoji: "⚗️", badge: "TOP", colors: "#1a2a0a,#0a0a1a", image: "images/parasite.png" },
  { id: 18, title: "Money Heist", year: 2017, rating: 8.2, genre: "Thriller", platform: "Netflix", emoji: "🔴", badge: "HOT", colors: "#8B0000,#1a0a0a", image: "images/rrr.png" },
  { id: 19, title: "Sacred Games", year: 2018, rating: 8.5, genre: "Crime", platform: "Netflix", emoji: "🔱", badge: "TOP", colors: "#1a1a2e,#2e1a1a", image: "images/pushpa.png" },
  { id: 20, title: "Mirzapur", year: 2018, rating: 8.4, genre: "Crime", platform: "Prime Video", emoji: "🗡", badge: "HOT", colors: "#2a1a0a,#1a0a0a", image: "images/kgf.png" },
  { id: 21, title: "The Family Man", year: 2019, rating: 8.7, genre: "Thriller", platform: "Prime Video", emoji: "🕵️", badge: "TOP", colors: "#0a1a2a,#2a1a0a", image: "images/spiderman.png" },
  { id: 22, title: "Scam 1992", year: 2020, rating: 9.3, genre: "Drama", platform: "ZEE5", emoji: "📈", badge: "TOP", colors: "#1a0a2e,#0a1a1a", image: "images/top_gun.png" },
  { id: 23, title: "Panchayat", year: 2020, rating: 8.9, genre: "Comedy", platform: "Prime Video", emoji: "🏘", badge: "NEW", colors: "#1a2a1a,#2a2a0a", image: "images/eeaao.png" },
  { id: 24, title: "Stranger Things", year: 2016, rating: 8.7, genre: "Sci-Fi", platform: "Netflix", emoji: "🌀", badge: "HOT", colors: "#0a0a2a,#1a0a2a", image: "images/inception.png" },
  { id: 25, title: "Dark", year: 2017, rating: 8.7, genre: "Sci-Fi", platform: "Netflix", emoji: "🌑", badge: "TOP", colors: "#05050d,#0a0a1a", image: "images/dark_knight.png" },
  { id: 26, title: "Paatal Lok", year: 2020, rating: 7.8, genre: "Crime", platform: "Prime Video", emoji: "🌑", badge: "", colors: "#1a1a0a,#0a0a1a", image: "images/the_batman.png" },
  { id: 27, title: "Delhi Crime", year: 2019, rating: 8.5, genre: "Crime", platform: "Netflix", emoji: "🔍", badge: "TOP", colors: "#0a0a0a,#1a1a0a", image: "images/parasite.png" },
  { id: 28, title: "Four More Shots", year: 2019, rating: 6.8, genre: "Comedy", platform: "Prime Video", emoji: "🍸", badge: "NEW", colors: "#1a0a2a,#2a0a1a", image: "images/eeaao.png" },
];

const ALL_CONTENT = [...MOVIES, ...TV_SHOWS];
const GENRES = ["All", "Action", "Sci-Fi", "Drama", "Thriller", "Comedy", "Crime", "Romance", "Horror"];
const PLATFORMS = ["All", "Netflix", "Prime Video", "ZEE5", "JioCinema", "YouTube", "SonyLiv"];

/* ── 2. CARD BUILDER ──────────────────────────────────────── */
function buildMovieCard(m, isGrid = false) {
  const badgeClass = m.badge === 'NEW' ? 'new' : m.badge === 'TOP' ? 'top' : m.badge === 'HOT' ? 'hot' : '';
  const badgeHTML = m.badge ? `<div class="card-badge ${badgeClass}">${m.badge}</div>` : '';
  const basePath = window.location.pathname.includes('/pages/') ? '../' : '';
  const posterContent = m.image ? `<img src="${basePath}${m.image}" alt="${m.title}" style="width:100%; height:100%; object-fit:cover; border-radius:inherit;" />` : m.emoji;
  return `
    <div class="movie-card ${isGrid ? 'grid-card' : ''}" onclick="showMovieDetails(${m.id})">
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
  const ham = document.querySelector('.hamburger');
  const menu = document.querySelector('.mobile-menu');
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

/* ── 8. MOVIE DETAILS MODAL ───────────────────────────────── */
function showMovieDetails(id) {
  const m = ALL_CONTENT.find(x => x.id === id);
  if (!m) return;

  const modal = document.getElementById('movieModal');
  const inner = document.getElementById('modalContentInner');
  if (!modal || !inner) return;

  const basePath = window.location.pathname.includes('/pages/') ? '../' : '';
  const heroContent = m.image
    ? `<div class="modal-hero" style="background-image: url('${basePath}${m.image}');">
         <div class="modal-hero-overlay"></div>
       </div>`
    : `<div class="modal-hero" style="background: linear-gradient(135deg, ${m.colors});">
         <div class="modal-hero-overlay"></div>
         <div class="modal-hero-emoji">${m.emoji}</div>
       </div>`;

  const duration = m.duration || `${Math.floor(Math.random() * 2) + 1}h ${Math.floor(Math.random() * 40) + 10}m`;
  const ageRating = m.ageRating || (m.genre === 'Crime' || m.genre === 'Thriller' || m.genre === 'Horror' ? 'R' : 'PG-13');
  const director = m.director || "Acclaimed Director";

  const similar = ALL_CONTENT.filter(x => x.genre === m.genre && x.id !== m.id).slice(0, 4);
  const similarHTML = similar.length > 0 ? `
    <div style="margin-top: 32px;">
      <h3 style="font-size: 1.1rem; margin-bottom: 16px; border-bottom: 1px solid var(--border); padding-bottom: 8px; color: #fff;">Similar Titles</h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 12px;">
        ${similar.map(s => {
    const bg = s.image ? `background-image:url('${basePath}${s.image}'); background-size:cover;` : `background:linear-gradient(135deg,${s.colors});`;
    return `
          <div onclick="showMovieDetails(${s.id})" style="cursor:pointer; border-radius:8px; overflow:hidden; background:var(--card); transition:transform 0.2s;" onmouseover="this.style.transform='scale(1.05)'" onmouseout="this.style.transform='scale(1)'">
            <div style="aspect-ratio:2/3; ${bg} display:flex; align-items:center; justify-content:center; font-size:2rem; background-position:center;">
              ${!s.image ? s.emoji : ''}
            </div>
            <div style="padding:10px 8px; font-size:0.75rem; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-weight:600; text-align:center;">${s.title}</div>
          </div>
          `;
  }).join('')}
      </div>
    </div>
  ` : '';

  inner.innerHTML = `
    ${heroContent}
    <div class="modal-body">
      <h2 class="modal-title">${m.title}</h2>
      <div class="modal-meta">
        <span class="rating">⭐ ${m.rating}</span>
        <span>${duration}</span>
        <span style="border: 1px solid var(--border); padding: 1px 6px; border-radius: 4px; font-size: 0.75rem;">${ageRating}</span>
        <span>${m.year}</span>
        <span>${m.genre}</span>
        <span class="badge badge-accent">${m.platform}</span>
      </div>
      <div style="margin-bottom: 15px; font-size: 0.9rem; color: #b0b0c0;">
        <strong>Director:</strong> ${director}
        ${m.cast ? `<br/><strong style="color:#fff;">Cast:</strong> ${m.cast}` : ''}
      </div>
      <p class="modal-desc">
        ${m.desc || `Dive into the world of ${m.title}. This ${m.genre} masterpiece from ${m.year} has captivated audiences worldwide. Experience the thrilling narrative and award-winning performances. Available now on ${m.platform}.`}
      </p>
      <div class="modal-actions">
        <button class="btn btn-primary btn-lg" onclick="showToast('▶ Playing ${m.title}...')">▶ Play Now</button>
        <button class="btn btn-secondary btn-lg" onclick="showToast('▶ Trailer')">▶ Trailer</button>
        <button class="btn btn-secondary btn-lg" onclick="showToast('Added to Watchlist')">+ Watchlist</button>
      </div>
      ${similarHTML}
    </div>
  `;

  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeMovieDetails() {
  const modal = document.getElementById('movieModal');
  if (modal) {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }
}
