/* =========================================================
   THE ATHENAEUM — Personal Library (v5.0)
   Fable Editorial Light Default + Horizontal Marquee +
   Personalized Rotating Recs + Persisted Tab + Fixed Decors
   ========================================================= */

import { initializeApp } from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js';
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js';
import {
  getFirestore,
  collection,
  doc,
  setDoc,
  deleteDoc,
  onSnapshot
} from 'https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js';

// Your Firebase Configuration
const firebaseConfig = {
  apiKey: "AIzaSyBNZBS4ISN-McZS1s2id6HjhOA5K6qhQp0",
  authDomain: "my-library-5bb3b.firebaseapp.com",
  projectId: "my-library-5bb3b",
  storageBucket: "my-library-5bb3b.firebasestorage.app",
  messagingSenderId: "98282718970",
  appId: "1:98282718970:web:fc3b82e5cd8d0ea5a8eb43"
};

const firebaseApp = initializeApp(firebaseConfig);
const auth = getAuth(firebaseApp);
const fsDb = getFirestore(firebaseApp);

const DB_NAME = 'AthenaeumLibraryDB';
const DB_VERSION = 1;
const CURRENT_YEAR = new Date().getFullYear();
const VALID_VIEWS = ['home', 'shelf', 'catalogue', 'discover', 'stats'];

const SPINE_PALETTE = [
  '#4c2323', '#243a31', '#262e42', '#523821',
  '#3b2334', '#493527', '#1e302c', '#5a2b24'
];

// Realistic Study Objects (unique gradient IDs injected per render to prevent hidden-DOM SVG bugs)
const DECOR_CATALOG = {
  candle: {
    name: 'Beeswax Taper',
    svg: `<svg width="58" height="126" viewBox="0 0 58 126" fill="none">
      <defs>
        <radialGradient id="cHalo" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stop-color="#ffb84d" stop-opacity="0.52"/>
          <stop offset="55%" stop-color="#e88a2a" stop-opacity="0.14"/>
          <stop offset="100%" stop-color="#e88a2a" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="brass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#5c421c"/><stop offset="32%" stop-color="#d6b066"/>
          <stop offset="55%" stop-color="#f2d694"/><stop offset="82%" stop-color="#8b662b"/><stop offset="100%" stop-color="#453013"/>
        </linearGradient>
        <linearGradient id="wax" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#b89f78"/><stop offset="32%" stop-color="#f2e6cf"/>
          <stop offset="70%" stop-color="#dfd0b2"/><stop offset="100%" stop-color="#8f7856"/>
        </linearGradient>
      </defs>
      <circle class="candle-halo" cx="29" cy="28" r="27" fill="url(#cHalo)"/>
      <ellipse cx="29" cy="123" rx="19" ry="3" fill="rgba(0,0,0,0.52)"/>
      <path d="M12 121 C12 116 19 114 29 114 C39 114 46 116 46 121 C46 123 39 124 29 124 C19 124 12 123 12 121Z" fill="url(#brass)"/>
      <path d="M25 96 H33 L36 115 H22 Z" fill="url(#brass)"/>
      <ellipse cx="29" cy="96" rx="11" ry="3" fill="url(#brass)"/>
      <rect x="22" y="42" width="14" height="54" rx="2.5" fill="url(#wax)"/>
      <path d="M22 46 Q25 56 27 51 Q30 62 32 49 Q34 55 36 46" stroke="#f5ebd6" stroke-width="2.5" stroke-linecap="round" fill="none"/>
      <line x1="29" y1="36" x2="29" y2="42" stroke="#1e1612" stroke-width="1.6"/>
      <g class="candle-flame">
        <path d="M29 15 C34 25 34.5 34 29 37 C23.5 34 24 25 29 15Z" fill="#f59e2d"/>
        <path d="M29 22 C31.8 28 32 33 29 35.5 C26 33 26.2 28 29 22Z" fill="#fff6d6"/>
      </g>
    </svg>`
  },
  ivy: {
    name: 'Terracotta Pothos',
    svg: `<svg width="82" height="122" viewBox="0 0 82 122" fill="none">
      <defs>
        <linearGradient id="terra" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#592c1b"/><stop offset="30%" stop-color="#a85c3d"/>
          <stop offset="68%" stop-color="#87452b"/><stop offset="100%" stop-color="#452113"/>
        </linearGradient>
        <linearGradient id="leafHi" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#6ca378"/><stop offset="100%" stop-color="#2c4f37"/>
        </linearGradient>
        <linearGradient id="leafLo" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#487554"/><stop offset="100%" stop-color="#1d3625"/>
        </linearGradient>
      </defs>
      <ellipse cx="41" cy="119" rx="22" ry="3.5" fill="rgba(0,0,0,0.52)"/>
      <path d="M22 76 L28 118 H54 L60 76 Z" fill="url(#terra)"/>
      <rect x="18" y="69" width="46" height="9" rx="3" fill="url(#terra)"/>
      <ellipse cx="41" cy="70" rx="20" ry="3" fill="#2b1b12"/>
      <path d="M41 70 C36 52 24 44 14 26" stroke="#294732" stroke-width="2.2" fill="none"/>
      <path d="M41 70 C47 50 58 40 68 24" stroke="#294732" stroke-width="2.2" fill="none"/>
      <path d="M41 70 C40 50 42 34 41 14" stroke="#203b28" stroke-width="2.2" fill="none"/>
      <path d="M56 72 C65 78 72 90 70 105" stroke="#294732" stroke-width="1.8" fill="none"/>
      <ellipse cx="22" cy="48" rx="11" ry="7" transform="rotate(-24 22 48)" fill="url(#leafLo)"/>
      <ellipse cx="59" cy="46" rx="11" ry="7" transform="rotate(24 59 46)" fill="url(#leafLo)"/>
      <ellipse cx="16" cy="30" rx="10" ry="6.5" transform="rotate(-38 16 30)" fill="url(#leafHi)"/>
      <ellipse cx="66" cy="28" rx="10" ry="6.5" transform="rotate(36 66 28)" fill="url(#leafHi)"/>
      <ellipse cx="41" cy="22" rx="9" ry="12" fill="url(#leafHi)"/>
      <ellipse cx="32" cy="36" rx="9" ry="6.5" transform="rotate(-14 32 36)" fill="url(#leafHi)"/>
      <ellipse cx="51" cy="35" rx="9" ry="6.5" transform="rotate(14 51 35)" fill="url(#leafHi)"/>
      <ellipse cx="69" cy="92" rx="7" ry="5" transform="rotate(42 69 92)" fill="url(#leafHi)"/>
      <ellipse cx="68" cy="106" rx="6" ry="4.5" transform="rotate(20 68 106)" fill="url(#leafLo)"/>
    </svg>`
  },
  stack: {
    name: 'Stacked Volumes',
    svg: `<svg width="112" height="72" viewBox="0 0 112 72" fill="none">
      <defs>
        <linearGradient id="bk1" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#6b3430"/><stop offset="50%" stop-color="#4e2320"/><stop offset="100%" stop-color="#2e1311"/>
        </linearGradient>
        <linearGradient id="bk2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#365244"/><stop offset="50%" stop-color="#24382e"/><stop offset="100%" stop-color="#15241d"/>
        </linearGradient>
        <linearGradient id="bk3" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#5e4934"/><stop offset="50%" stop-color="#423222"/><stop offset="100%" stop-color="#291e14"/>
        </linearGradient>
      </defs>
      <ellipse cx="56" cy="69" rx="52" ry="3" fill="rgba(0,0,0,0.58)"/>
      <rect x="6" y="48" width="100" height="20" rx="3" fill="url(#bk1)"/>
      <rect x="18" y="48" width="2" height="20" fill="rgba(226,192,128,0.45)"/>
      <rect x="92" y="48" width="2" height="20" fill="rgba(226,192,128,0.45)"/>
      <rect x="13" y="29" width="88" height="19" rx="3" fill="url(#bk2)"/>
      <rect x="26" y="29" width="2" height="19" fill="rgba(226,192,128,0.45)"/>
      <rect x="86" y="29" width="2" height="19" fill="rgba(226,192,128,0.45)"/>
      <rect x="44" y="36" width="26" height="4" rx="1" fill="rgba(235,215,175,0.35)"/>
      <rect x="20" y="13" width="74" height="16" rx="2.5" fill="url(#bk3)"/>
      <rect x="30" y="13" width="1.5" height="16" fill="rgba(226,192,128,0.5)"/>
      <rect x="82" y="13" width="1.5" height="16" fill="rgba(226,192,128,0.5)"/>
    </svg>`
  },
  apothecary: {
    name: 'Amber Apothecary',
    svg: `<svg width="56" height="118" viewBox="0 0 56 118" fill="none">
      <defs>
        <linearGradient id="amberG" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#3b1b08"/><stop offset="28%" stop-color="#a85619"/>
          <stop offset="52%" stop-color="#d47b2a"/><stop offset="82%" stop-color="#6b320d"/><stop offset="100%" stop-color="#2b1204"/>
        </linearGradient>
      </defs>
      <ellipse cx="28" cy="115" rx="18" ry="3" fill="rgba(0,0,0,0.52)"/>
      <path d="M28 56 C27 36 22 22 17 10" stroke="#7d6448" stroke-width="1.4" fill="none"/>
      <path d="M28 56 C30 38 35 26 40 14" stroke="#7d6448" stroke-width="1.4" fill="none"/>
      <ellipse cx="17" cy="12" rx="4" ry="7" transform="rotate(-18 17 12)" fill="#c9b18b" opacity="0.88"/>
      <ellipse cx="21" cy="24" rx="3.5" ry="6" transform="rotate(-24 21 24)" fill="#b89d76" opacity="0.85"/>
      <ellipse cx="39" cy="16" rx="4" ry="6.5" transform="rotate(20 39 16)" fill="#c9b18b" opacity="0.88"/>
      <ellipse cx="34" cy="28" rx="3.5" ry="5.5" transform="rotate(24 34 28)" fill="#b89d76" opacity="0.85"/>
      <path d="M22 50 H34 V62 C41 66 44 72 44 80 V112 C44 114 42 115 39 115 H17 C14 115 12 114 12 112 V80 C12 72 15 66 22 62 Z" fill="url(#amberG)"/>
      <rect x="20" y="46" width="16" height="5" rx="2" fill="#8c4514"/>
      <rect x="16" y="80" width="24" height="20" rx="1.5" fill="#e8dcc4" opacity="0.88"/>
      <line x1="20" y1="86" x2="36" y2="86" stroke="#473525" stroke-width="1.2"/>
      <line x1="22" y1="91" x2="34" y2="91" stroke="#6b5642" stroke-width="1"/>
      <rect x="17" y="72" width="3" height="36" rx="1.5" fill="rgba(255,235,200,0.28)"/>
    </svg>`
  },
  teacups: {
    name: 'Porcelain Espresso',
    svg: `<svg width="68" height="74" viewBox="0 0 68 74" fill="none">
      <defs>
        <linearGradient id="porc" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#a89c8a"/><stop offset="32%" stop-color="#f7f0e4"/>
          <stop offset="72%" stop-color="#dfd4c0"/><stop offset="100%" stop-color="#8c8070"/>
        </linearGradient>
      </defs>
      <ellipse cx="32" cy="71" rx="27" ry="3" fill="rgba(0,0,0,0.5)"/>
      <path d="M26 24 C24 18 29 14 27 8" stroke="rgba(255,245,230,0.34)" stroke-width="1.6" stroke-linecap="round" fill="none"/>
      <path d="M36 22 C38 16 33 12 35 6" stroke="rgba(255,245,230,0.26)" stroke-width="1.5" stroke-linecap="round" fill="none"/>
      <ellipse cx="32" cy="67" rx="26" ry="4.5" fill="url(#porc)"/>
      <path d="M49 38 C59 38 59 56 47 56" stroke="#d9ccb8" stroke-width="3.5" fill="none"/>
      <path d="M13 33 H51 L46 65 C46 67 18 67 18 65 Z" fill="url(#porc)"/>
      <rect x="14" y="36" width="36" height="2" fill="#c8a25a"/>
      <ellipse cx="32" cy="33" rx="19" ry="3" fill="#2e1b12"/>
    </svg>`
  },
  hourglass: {
    name: 'Brass Hourglass',
    svg: `<svg width="56" height="114" viewBox="0 0 56 114" fill="none">
      <defs>
        <linearGradient id="hgBrass" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#573e1a"/><stop offset="35%" stop-color="#deb86f"/><stop offset="75%" stop-color="#967032"/><stop offset="100%" stop-color="#452f12"/>
        </linearGradient>
      </defs>
      <ellipse cx="28" cy="111" rx="21" ry="3" fill="rgba(0,0,0,0.52)"/>
      <rect x="8" y="14" width="40" height="7" rx="2" fill="url(#hgBrass)"/>
      <rect x="8" y="102" width="40" height="7" rx="2" fill="url(#hgBrass)"/>
      <rect x="12" y="21" width="2.8" height="81" fill="url(#hgBrass)"/>
      <rect x="41.2" y="21" width="2.8" height="81" fill="url(#hgBrass)"/>
      <path d="M16 21 H40 C40 46 29 54 28 61 C27 54 16 46 16 21 Z" fill="rgba(235,245,255,0.16)" stroke="rgba(240,220,185,0.55)" stroke-width="1.2"/>
      <path d="M16 102 H40 C40 77 29 69 28 62 C27 69 16 77 16 102 Z" fill="rgba(235,245,255,0.16)" stroke="rgba(240,220,185,0.55)" stroke-width="1.2"/>
      <path d="M20 38 H36 C34 49 29 54 28 59 C27 54 22 49 20 38 Z" fill="#d9ba82"/>
      <path d="M18 100 H38 L28 84 Z" fill="#d9ba82"/>
      <line x1="28" y1="60" x2="28" y2="85" stroke="#e8cf9b" stroke-width="1" stroke-dasharray="2 2"/>
    </svg>`
  },
  globe: {
    name: 'Antique Globe',
    svg: `<svg width="78" height="118" viewBox="0 0 78 118" fill="none">
      <defs>
        <radialGradient id="gSphere" cx="35%" cy="32%" r="65%">
          <stop offset="0%" stop-color="#58786a"/><stop offset="60%" stop-color="#2c4239"/><stop offset="100%" stop-color="#14211c"/>
        </radialGradient>
        <linearGradient id="gWood" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#2b170c"/><stop offset="40%" stop-color="#6b3e24"/><stop offset="100%" stop-color="#211108"/>
        </linearGradient>
      </defs>
      <ellipse cx="39" cy="115" rx="20" ry="3.2" fill="rgba(0,0,0,0.55)"/>
      <path d="M21 113 C21 107 28 105 39 105 C50 105 57 107 57 113 Z" fill="url(#gWood)"/>
      <rect x="35.5" y="88" width="7" height="19" fill="url(#gWood)"/>
      <path d="M24 20 A31 31 0 1 1 24 82" stroke="#c8a25a" stroke-width="3.2" fill="none"/>
      <circle cx="39" cy="51" r="25" fill="url(#gSphere)" stroke="rgba(202,164,106,0.5)" stroke-width="1.2"/>
      <path d="M24 44 Q34 34 45 45 Q51 54 41 64 Q28 62 24 44Z" fill="#c7ad78" opacity="0.72"/>
      <path d="M47 35 Q55 39 58 49 Q52 52 47 44Z" fill="#c7ad78" opacity="0.65"/>
    </svg>`
  }
};

let decorSvgUid = 0;
function renderDecorSvg(type) {
  const def = DECOR_CATALOG[type] || DECOR_CATALOG.candle;
  const prefix = `dec${++decorSvgUid}_`;
  return def.svg
    .replace(/id="([^"]+)"/g, `id="${prefix}$1"`)
    .replace(/url\(#([^)]+)\)/g, `url(#${prefix}$1)`);
}

function defaultCropCorners() {
  return {
    tl: { x: 34, y: 8 },
    tr: { x: 66, y: 8 },
    br: { x: 66, y: 92 },
    bl: { x: 34, y: 92 }
  };
}

// App State
const state = {
  user: null,
  authMode: 'signin',
  unsubs: [],
  books: [],
  decorations: [],
  settings: { yearlyGoal: 24 },
  shelfFilter: 'all',
  catStatusFilter: 'all',
  arrangeMode: false,
  currentDiscoverBook: null,
  discoverCache: {},
  activeSubject: 'for_you',
  shuffleSeed: 0,
  personalizedItems: [],
  coverBackfillAttempted: new Set(),
  crop: {
    img: null,
    rotation: 0,
    corners: defaultCropCorners(),
    dragMode: null,
    startPt: null,
    startCorners: null
  }
};

/* ==================== LIGHT (DEFAULT) / DARK THEME ==================== */
function initTheme() {
  const saved = localStorage.getItem('athenaeum_theme');
  applyTheme(saved === 'dark' ? 'dark' : 'light');
}

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('athenaeum_theme', theme);
  const sun = document.getElementById('iconSun');
  const moon = document.getElementById('iconMoon');
  if (sun && moon) {
    sun.classList.toggle('hidden', theme === 'light');
    moon.classList.toggle('hidden', theme === 'dark');
  }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', theme === 'light' ? '#faf7f2' : '#120f0d');
}

/* ==================== PERSIST ACTIVE TAB ACROSS RELOADS ==================== */
function getInitialView() {
  const hashView = window.location.hash.replace('#', '').trim();
  if (VALID_VIEWS.includes(hashView)) return hashView;
  const saved = localStorage.getItem('athenaeum_active_view');
  if (VALID_VIEWS.includes(saved)) return saved;
  return 'home';
}

function switchView(viewName, scrollTop = true) {
  if (!VALID_VIEWS.includes(viewName)) viewName = 'home';
  localStorage.setItem('athenaeum_active_view', viewName);
  if (window.location.hash !== `#${viewName}`) {
    history.replaceState(null, '', `#${viewName}`);
  }
  document.querySelectorAll('.nav-btn, .mnav-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.view === viewName);
  });
  document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
  const target = document.getElementById(`view-${viewName}`);
  if (target) target.classList.add('active');
  if (scrollTop) window.scrollTo({ top: 0, behavior: 'smooth' });
}

/* ==================== LOCAL INDEXEDDB STORAGE ==================== */
let db = null;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains('books')) database.createObjectStore('books', { keyPath: 'id' });
      if (!database.objectStoreNames.contains('decorations')) database.createObjectStore('decorations', { keyPath: 'id' });
      if (!database.objectStoreNames.contains('settings')) database.createObjectStore('settings', { keyPath: 'key' });
    };
    req.onsuccess = (e) => { db = e.target.result; resolve(db); };
    req.onerror = (e) => reject(e.target.error);
  });
}

function dbGetAll(storeName) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readonly');
    const req = tx.objectStore(storeName).getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

function dbPut(storeName, item) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).put(item);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function dbDelete(storeName, id) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).delete(id);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

function dbClear(storeName) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(storeName, 'readwrite');
    tx.objectStore(storeName).clear();
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/* ==================== UNIFIED CLOUD / LOCAL STORAGE ==================== */
async function saveBookRecord(book) {
  if (state.user) {
    await setDoc(doc(fsDb, 'users', state.user.uid, 'books', book.id), book);
  } else {
    await dbPut('books', book);
    const exists = state.books.some(b => b.id === book.id);
    state.books = exists ? state.books.map(b => (b.id === book.id ? book : b)) : [...state.books, book];
    renderAll();
  }
}

async function deleteBookRecord(id) {
  if (state.user) {
    await deleteDoc(doc(fsDb, 'users', state.user.uid, 'books', id));
  } else {
    await dbDelete('books', id);
    state.books = state.books.filter(b => b.id !== id);
    renderAll();
  }
}

async function saveDecorRecord(decor) {
  if (state.user) {
    await setDoc(doc(fsDb, 'users', state.user.uid, 'decorations', decor.id), decor);
  } else {
    await dbPut('decorations', decor);
    const exists = state.decorations.some(d => d.id === decor.id);
    state.decorations = exists ? state.decorations.map(d => (d.id === decor.id ? decor : d)) : [...state.decorations, decor];
    renderBookshelf();
    renderHomeShelfPeek();
  }
}

async function deleteDecorRecord(id) {
  if (state.user) {
    await deleteDoc(doc(fsDb, 'users', state.user.uid, 'decorations', id));
  } else {
    await dbDelete('decorations', id);
    state.decorations = state.decorations.filter(d => d.id !== id);
    renderBookshelf();
    renderHomeShelfPeek();
  }
}

async function saveYearlyGoal(num) {
  state.settings.yearlyGoal = num;
  if (state.user) {
    await setDoc(doc(fsDb, 'users', state.user.uid, 'meta', 'settings'), { yearlyGoal: num }, { merge: true });
  } else {
    await dbPut('settings', { key: 'yearlyGoal', value: num });
    renderGoalRibbon();
  }
}

/* ==================== AUTO-FETCH BOOK COVERS FROM WEB ==================== */
async function fetchWebCoverForBook(title, author) {
  if (!title) return '';
  try {
    const params = new URLSearchParams({ title, limit: '3' });
    if (author && author.toLowerCase() !== 'unknown') params.set('author', author);
    const res = await fetch(`https://openlibrary.org/search.json?${params.toString()}`);
    if (!res.ok) return '';
    const data = await res.json();
    const match = (data.docs || []).find(d => d.cover_i);
    return match ? `https://covers.openlibrary.org/b/id/${match.cover_i}-L.jpg` : '';
  } catch {
    return '';
  }
}

async function backfillMissingCovers() {
  const candidates = state.books.filter(
    b => !b.coverUrl && !b.coverChecked && b.title && !state.coverBackfillAttempted.has(b.id)
  ).slice(0, 6);

  for (const book of candidates) {
    state.coverBackfillAttempted.add(book.id);
    const foundUrl = await fetchWebCoverForBook(book.title, book.author);
    const updated = { ...book, coverChecked: true };
    if (foundUrl) updated.coverUrl = foundUrl;
    await saveBookRecord(updated);
  }
}

/* ==================== FIREBASE AUTH & LIVE SYNC ==================== */
function clearCloudListeners() {
  state.unsubs.forEach(u => u());
  state.unsubs = [];
}

let recsLoadedForTaste = false;

function startCloudSync(user) {
  clearCloudListeners();
  const uidStr = user.uid;

  const unsubBooks = onSnapshot(collection(fsDb, 'users', uidStr, 'books'), (snap) => {
    state.books = snap.docs.map(d => d.data());
    renderAll();
    backfillMissingCovers();
    if (!recsLoadedForTaste) {
      recsLoadedForTaste = true;
      loadPersonalizedRecommendations(false);
    }
  });

  const unsubDecors = onSnapshot(collection(fsDb, 'users', uidStr, 'decorations'), (snap) => {
    state.decorations = snap.docs.map(d => d.data());
    renderBookshelf();
    renderHomeShelfPeek();
  });

  const unsubSettings = onSnapshot(doc(fsDb, 'users', uidStr, 'meta', 'settings'), (snap) => {
    if (snap.exists() && snap.data().yearlyGoal) {
      state.settings.yearlyGoal = Number(snap.data().yearlyGoal) || 24;
      renderGoalRibbon();
    }
  });

  state.unsubs.push(unsubBooks, unsubDecors, unsubSettings);
}

async function loadLocalData() {
  state.books = await dbGetAll('books');
  state.decorations = await dbGetAll('decorations');
  const settingsArr = await dbGetAll('settings');
  const goalObj = settingsArr.find(s => s.key === 'yearlyGoal');
  state.settings.yearlyGoal = goalObj ? (Number(goalObj.value) || 24) : 24;

  const initializedFlag = settingsArr.find(s => s.key === 'initialized');
  if (!initializedFlag && state.books.length === 0 && state.decorations.length === 0) {
    const starter1 = { id: uid(), type: 'candle', shelfOrder: 10 };
    const starter2 = { id: uid(), type: 'ivy', shelfOrder: 20 };
    await dbPut('decorations', starter1);
    await dbPut('decorations', starter2);
    await dbPut('settings', { key: 'initialized', value: true });
    state.decorations.push(starter1, starter2);
  }
  renderAll();
  backfillMissingCovers();
  loadPersonalizedRecommendations(false);
}

async function checkLocalMigrationBanner() {
  const localBooks = await dbGetAll('books');
  const localDecors = await dbGetAll('decorations');
  const box = document.getElementById('localMigrateBox');
  const countEl = document.getElementById('localMigrateCount');
  if (localBooks.length > 0 || localDecors.length > 0) {
    countEl.textContent = `${localBooks.length} book(s) and ${localDecors.length} object(s)`;
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

async function handleMigrateLocalToCloud() {
  if (!state.user) return;
  const statusEl = document.getElementById('migrateStatus');
  statusEl.textContent = 'Uploading to your cloud library...';
  try {
    const localBooks = await dbGetAll('books');
    const localDecors = await dbGetAll('decorations');
    for (const b of localBooks) await setDoc(doc(fsDb, 'users', state.user.uid, 'books', b.id), b);
    for (const d of localDecors) await setDoc(doc(fsDb, 'users', state.user.uid, 'decorations', d.id), d);
    await dbClear('books');
    await dbClear('decorations');
    document.getElementById('localMigrateBox').classList.add('hidden');
    statusEl.textContent = `Uploaded ${localBooks.length} book(s) and ${localDecors.length} object(s).`;
  } catch (err) {
    statusEl.textContent = 'Upload failed: ' + err.message;
  }
}

function updateAuthUI() {
  const dot = document.getElementById('syncDot');
  const label = document.getElementById('syncLabel');
  const signedOutView = document.getElementById('authSignedOutView');
  const signedInView = document.getElementById('authSignedInView');

  if (state.user) {
    dot.className = 'sync-dot online';
    label.textContent = 'Synced';
    signedOutView.classList.add('hidden');
    signedInView.classList.remove('hidden');
    document.getElementById('authUserEmail').textContent = state.user.email;
    checkLocalMigrationBanner();
  } else {
    dot.className = 'sync-dot offline';
    label.textContent = 'Sync';
    signedOutView.classList.remove('hidden');
    signedInView.classList.add('hidden');
  }
}

function friendlyAuthError(code) {
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists. Switch to Sign In.';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') return 'Incorrect email or password.';
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  return 'Authentication error (' + code + ').';
}

/* ==================== HELPERS ==================== */
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function esc(str = '') {
  return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}
function randomSpineColor() { return SPINE_PALETTE[Math.floor(Math.random() * SPINE_PALETTE.length)]; }
function formatStarsText(rating) {
  const r = Number(rating) || 0;
  if (!r) return '';
  const full = Math.floor(r);
  const half = r % 1 >= 0.5 ? '½' : '';
  return '★'.repeat(full) + half;
}
function nextShelfOrder() {
  const all = [...state.books, ...state.decorations];
  if (!all.length) return 100;
  return Math.max(...all.map(i => i.shelfOrder || 0)) + 10;
}
function getDailyOffset(modulus = 30) {
  const dayNumber = Math.floor(Date.now() / 86400000);
  return ((dayNumber * 7) + (state.shuffleSeed * 11)) % modulus;
}
function normalizeTitle(t = '') {
  return String(t).toLowerCase().replace(/[^a-z0-9]/g, '');
}

/* ==================== INITIALIZATION ==================== */
async function init() {
  initTheme();
  renderHomeGreeting();
  switchView(getInitialView(), false);
  await openDB();
  bindEvents();
  buildStarPicker();
  buildDecorPicker();
  renderMarquee();

  onAuthStateChanged(auth, async (user) => {
    state.user = user || null;
    recsLoadedForTaste = false;
    updateAuthUI();
    if (user) startCloudSync(user);
    else {
      clearCloudListeners();
      await loadLocalData();
    }
  });
}

function renderHomeGreeting() {
  const hr = new Date().getHours();
  const part = hr < 12 ? 'Good morning' : hr < 18 ? 'Good afternoon' : 'Good evening';
  const dateEl = document.getElementById('homeDateLabel');
  if (dateEl) {
    const formatted = new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
    dateEl.textContent = `${part} · ${formatted}`;
  }
}

function renderAll() {
  renderGoalRibbon();
  renderCurrentlyReading();
  renderHomeLists();
  renderHomeShelfPeek();
  renderMarquee();
  renderBookshelf();
  renderCatalogue();
  renderStatsView();
}

/* ==================== EVENTS ==================== */
function bindEvents() {
  document.querySelectorAll('.nav-btn, .mnav-btn').forEach(btn => {
    btn.addEventListener('click', () => switchView(btn.dataset.view));
  });

  document.querySelectorAll('[data-goto]').forEach(el => {
    el.addEventListener('click', () => switchView(el.dataset.goto));
  });

  window.addEventListener('hashchange', () => {
    const h = window.location.hash.replace('#', '');
    if (VALID_VIEWS.includes(h)) switchView(h, false);
  });

  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', () => closeModal(el.dataset.close));
  });

  // Theme Toggle
  document.getElementById('btnThemeToggle').addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme') || 'light';
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Auth modal
  document.getElementById('btnAuthStatus').addEventListener('click', () => {
    document.getElementById('authError').classList.add('hidden');
    document.getElementById('migrateStatus').textContent = '';
    if (state.user) checkLocalMigrationBanner();
    openModal('authModal');
  });

  document.getElementById('tabSignIn').addEventListener('click', () => setAuthMode('signin'));
  document.getElementById('tabSignUp').addEventListener('click', () => setAuthMode('signup'));

  document.getElementById('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const email = document.getElementById('authEmail').value.trim();
    const pass = document.getElementById('authPassword').value;
    const errEl = document.getElementById('authError');
    const btn = document.getElementById('btnAuthSubmit');
    errEl.classList.add('hidden');
    btn.disabled = true;

    try {
      if (state.authMode === 'signup') await createUserWithEmailAndPassword(auth, email, pass);
      else await signInWithEmailAndPassword(auth, email, pass);
      document.getElementById('authPassword').value = '';
    } catch (err) {
      errEl.textContent = friendlyAuthError(err.code || err.message);
      errEl.classList.remove('hidden');
    } finally {
      btn.disabled = false;
    }
  });

  document.getElementById('btnMigrateLocal').addEventListener('click', handleMigrateLocalToCloud);
  document.getElementById('btnSignOut').addEventListener('click', async () => {
    await signOut(auth);
    closeModal('authModal');
  });

  // Add Book & Goal
  document.getElementById('btnAddManual').addEventListener('click', () => openBookModal(null));
  document.getElementById('btnEditGoal').addEventListener('click', async () => {
    const val = prompt(`Set your ${CURRENT_YEAR} reading goal (number of books):`, state.settings.yearlyGoal);
    const num = parseInt(val, 10);
    if (num > 0) await saveYearlyGoal(num);
  });

  // Shuffle Personalized Recommendations
  document.getElementById('btnShuffleHomeRecs').addEventListener('click', () => {
    state.shuffleSeed++;
    loadPersonalizedRecommendations(true);
  });

  document.getElementById('btnShuffleDiscover').addEventListener('click', () => {
    state.shuffleSeed++;
    delete state.discoverCache[state.activeSubject];
    if (state.activeSubject === 'for_you') loadPersonalizedRecommendations(true);
    else loadDiscoverSubject(state.activeSubject);
  });

  // Shelf Filter Chips
  document.querySelectorAll('[data-shelf-filter]').forEach(chip => {
    chip.addEventListener('click', () => {
      state.shelfFilter = chip.dataset.shelfFilter;
      document.querySelectorAll('[data-shelf-filter]').forEach(c => c.classList.toggle('active', c === chip));
      renderBookshelf();
    });
  });

  // Shelf Decor & Rearrange
  document.getElementById('btnAddDecor').addEventListener('click', () => openModal('decorModal'));
  document.getElementById('customDecorInput').addEventListener('change', handleCustomDecorUpload);
  document.getElementById('btnArrangeMode').addEventListener('click', () => {
    state.arrangeMode = !state.arrangeMode;
    document.getElementById('btnArrangeMode').classList.toggle('active-toggle', state.arrangeMode);
    document.getElementById('arrangeHint').classList.toggle('hidden', !state.arrangeMode);
    renderBookshelf();
  });

  // Catalogue Filters
  document.querySelectorAll('[data-cat-status]').forEach(chip => {
    chip.addEventListener('click', () => {
      setCatalogueStatusFilter(chip.dataset.catStatus);
    });
  });
  ['catSearch', 'catPossessionFilter', 'catSort'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderCatalogue);
    document.getElementById(id).addEventListener('change', renderCatalogue);
  });

  // Book Form
  document.getElementById('bookForm').addEventListener('submit', handleBookSave);
  document.getElementById('btnDeleteBook').addEventListener('click', handleBookDelete);
  document.getElementById('bookPossession').addEventListener('change', updatePossessionFields);
  document.getElementById('bookIsReread').addEventListener('change', (e) => {
    const countInput = document.getElementById('bookReadCount');
    if (e.target.checked && Number(countInput.value) < 2) countInput.value = 2;
    if (!e.target.checked) countInput.value = 1;
  });
  document.getElementById('btnClearRating').addEventListener('click', () => setStarPickerValue(0));

  // Spine Cropper
  document.getElementById('btnOpenCropper').addEventListener('click', openCropperModal);
  document.getElementById('btnClearSpine').addEventListener('click', () => {
    document.getElementById('bookSpineData').value = '';
    updateVisualPreviews();
  });
  document.getElementById('spineFileInput').addEventListener('change', handleSpineFileSelect);
  document.getElementById('btnRotateSpine').addEventListener('click', () => {
    state.crop.rotation = (state.crop.rotation + 90) % 360;
    state.crop.corners = defaultCropCorners();
    drawCropCanvas();
  });
  document.getElementById('btnResetCrop').addEventListener('click', () => {
    state.crop.corners = defaultCropCorners();
    drawCropCanvas();
  });
  document.getElementById('btnApplyCrop').addEventListener('click', applyCroppedSpine);
  bindCanvasDrag();

  // Discover Search & Suggestions
  document.getElementById('discoverForm').addEventListener('submit', handleDiscoverSearch);
  document.getElementById('btnClearDiscover').addEventListener('click', () => {
    document.getElementById('discoverInput').value = '';
    document.getElementById('discoverSearchArea').classList.add('hidden');
    document.getElementById('discoverSuggestionsArea').classList.remove('hidden');
  });
  document.querySelectorAll('[data-subject]').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('[data-subject]').forEach(c => c.classList.toggle('active', c === chip));
      const subj = chip.dataset.subject;
      state.activeSubject = subj;
      if (subj === 'for_you') {
        if (state.personalizedItems.length) renderDiscoverSuggestions(state.personalizedItems);
        else loadPersonalizedRecommendations(false);
      } else {
        loadDiscoverSubject(subj);
      }
    });
  });
  document.querySelectorAll('[data-add-status]').forEach(btn => {
    btn.addEventListener('click', () => addDiscoverBook(btn.dataset.addStatus));
  });

  // Import / Export
  document.getElementById('csvImportInput').addEventListener('change', handleCsvImport);
  document.getElementById('btnExportJson').addEventListener('click', handleJsonExport);
  document.getElementById('jsonImportInput').addEventListener('change', handleJsonImport);
}

function setCatalogueStatusFilter(status) {
  state.catStatusFilter = status;
  document.querySelectorAll('[data-cat-status]').forEach(c => c.classList.toggle('active', c.dataset.catStatus === status));
  renderCatalogue();
}

function setAuthMode(mode) {
  state.authMode = mode;
  document.getElementById('tabSignIn').classList.toggle('active', mode === 'signin');
  document.getElementById('tabSignUp').classList.toggle('active', mode === 'signup');
  document.getElementById('btnAuthSubmit').textContent = mode === 'signup' ? 'Create Account' : 'Sign In';
  document.getElementById('authError').classList.add('hidden');
}

function openModal(id) { document.getElementById(id).classList.remove('hidden'); }
function closeModal(id) { document.getElementById(id).classList.add('hidden'); }

/* ==================== FABLE HORIZONTAL MOVING MARQUEE ==================== */
function renderMarquee() {
  const track1 = document.getElementById('marqueeTrack1');
  const track2 = document.getElementById('marqueeTrack2');
  if (!track1 || !track2) return;

  // Build Row 1: Mix of user's books + personalized recs + editorial cards
  const userBooks = state.books.slice(0, 6).map(b => ({ kind: 'userBook', book: b }));
  const recBooks = state.personalizedItems.slice(0, 6).map(d => ({ kind: 'recBook', doc: d }));
  const combinedBooks = [...userBooks, ...recBooks];

  const editorialCards = [
    { tone: 'dark-tone', kicker: 'Dark Academia', quote: '“Beauty is terror. Whatever we call beautiful, we quiver before it.”', meta: 'Donna Tartt' },
    { tone: 'sage-tone', kicker: 'Reading Sanctuary', quote: '“A room without books is like a body without a soul.”', meta: 'Cicero' },
    { tone: 'burgundy-tone', kicker: 'Your Archive', quote: `${state.books.length} volumes catalogued & synced across devices.`, meta: 'Athenaeum' }
  ];

  const row1Nodes = [];
  if (combinedBooks.length) {
    combinedBooks.forEach((entry, idx) => {
      if (idx % 3 === 1) {
        const c = editorialCards[Math.floor(idx / 3) % editorialCards.length];
        row1Nodes.push(`
          <div class="mq-card ${c.tone}">
            <div class="mq-card-kicker">${c.kicker}</div>
            <div class="mq-card-quote">${c.quote}</div>
            <div class="mq-card-meta">${c.meta}</div>
          </div>
        `);
      }
      if (entry.kind === 'userBook') {
        const b = entry.book;
        row1Nodes.push(`
          <div class="mq-book" data-mq-book="${b.id}" title="${esc(b.title)}">
            ${b.coverUrl
              ? `<img src="${esc(b.coverUrl)}" alt="${esc(b.title)}" loading="lazy" />`
              : `<div class="mq-book-fallback" style="background:${esc(b.spineColor || '#4c2323')}">${esc(b.title)}</div>`}
          </div>
        `);
      } else {
        const d = entry.doc;
        const cov = d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : '';
        row1Nodes.push(`
          <div class="mq-book" data-mq-rec="${state.personalizedItems.indexOf(d)}" title="${esc(d.title)}">
            ${cov ? `<img src="${cov}" alt="${esc(d.title)}" loading="lazy" />` : `<div class="mq-book-fallback" style="background:#3a2820">${esc(d.title)}</div>`}
          </div>
        `);
      }
    });
  } else {
    editorialCards.forEach(c => {
      row1Nodes.push(`
        <div class="mq-card ${c.tone}">
          <div class="mq-card-kicker">${c.kicker}</div>
          <div class="mq-card-quote">${c.quote}</div>
          <div class="mq-card-meta">${c.meta}</div>
        </div>
      `);
    });
  }

  // Duplicate for seamless infinite loop
  const row1Html = row1Nodes.join('');
  track1.innerHTML = row1Html + row1Html;

  track1.querySelectorAll('[data-mq-book]').forEach(el => {
    el.addEventListener('click', () => openBookModal(el.dataset.mqBook));
  });
  track1.querySelectorAll('[data-mq-rec]').forEach(el => {
    el.addEventListener('click', () => {
      const item = state.personalizedItems[Number(el.dataset.mqRec)];
      if (item) openDiscoverPreview(item);
    });
  });

  // Row 2: Moving mood pills that jump straight into Discover categories
  const moods = [
    { label: 'Dark Academia', subj: 'dark_academia' },
    { label: 'Gothic Fiction', subj: 'gothic_fiction' },
    { label: 'Timeless Classics', subj: 'classics' },
    { label: 'Atmospheric Fantasy', subj: 'fantasy' },
    { label: 'Literary Fiction', subj: 'literary_fiction' },
    { label: 'Candlelit Mystery', subj: 'mystery_and_detective_stories' },
    { label: 'Philosophy & Essays', subj: 'philosophy' },
    { label: 'Picked For You', subj: 'for_you' }
  ];
  const row2Html = moods.map(m => `
    <button type="button" class="mq-pill" data-mq-subject="${m.subj}">
      <span class="mq-pill-dot"></span>${m.label}
    </button>
  `).join('');
  track2.innerHTML = row2Html + row2Html;

  track2.querySelectorAll('[data-mq-subject]').forEach(btn => {
    btn.addEventListener('click', () => {
      const subj = btn.dataset.mqSubject;
      switchView('discover');
      document.querySelectorAll('[data-subject]').forEach(c => c.classList.toggle('active', c.dataset.subject === subj));
      state.activeSubject = subj;
      if (subj === 'for_you') renderDiscoverSuggestions(state.personalizedItems);
      else loadDiscoverSubject(subj);
    });
  });
}

/* ==================== HOME GOAL, CURRENTLY READING, LISTS & PEEK ==================== */
function getYearlyStats() {
  let booksThisYear = 0, pagesThisYear = 0;
  state.books.forEach(b => {
    const finishYear = b.dateFinished ? new Date(b.dateFinished + 'T00:00:00').getFullYear() : null;
    if (b.status === 'finished' && finishYear === CURRENT_YEAR) {
      booksThisYear += 1;
      pagesThisYear += Number(b.totalPages) || 0;
    } else if (b.status === 'reading') {
      pagesThisYear += Number(b.currentPage) || 0;
    }
  });
  return { booksThisYear, pagesThisYear };
}

function renderGoalRibbon() {
  const { booksThisYear, pagesThisYear } = getYearlyStats();
  const goal = state.settings.yearlyGoal || 24;
  const pct = Math.min(1, booksThisYear / goal);
  const circumference = 2 * Math.PI * 37;

  document.getElementById('goalYearLabel').textContent = `${CURRENT_YEAR} Reading Goal`;
  document.getElementById('metricBooksYear').textContent = booksThisYear;
  document.getElementById('ringGoalOf').textContent = `of ${goal}`;
  document.getElementById('metricPagesYear').textContent = pagesThisYear.toLocaleString();
  document.getElementById('metricTotalBooks').textContent = state.books.length;

  const ring = document.getElementById('goalRingFill');
  if (ring) ring.style.strokeDashoffset = (circumference * (1 - pct)).toFixed(2);
}

function renderCurrentlyReading() {
  const reading = state.books.filter(b => b.status === 'reading');
  const list = document.getElementById('currentlyReadingList');

  if (!reading.length) {
    list.innerHTML = `<p class="muted-copy sm" style="margin:0.35rem 0">Nothing on your desk right now — mark any book as <strong>Currently Reading</strong> to track pages here.</p>`;
    return;
  }

  list.innerHTML = reading.map(b => {
    const total = Math.max(1, Number(b.totalPages) || 1);
    const cur = Math.min(total, Number(b.currentPage) || 0);
    const pct = Math.round((cur / total) * 100);
    const thumb = b.coverUrl
      ? `<img class="reading-thumb" src="${esc(b.coverUrl)}" alt="" data-open-book="${b.id}" />`
      : `<div class="reading-thumb" style="background:${esc(b.spineColor || '#4c2323')}" data-open-book="${b.id}"></div>`;

    return `
      <div class="reading-card">
        ${thumb}
        <div class="reading-body">
          <div class="reading-title" data-open-book="${b.id}">${esc(b.title)}</div>
          <div class="reading-meta">${esc(b.author)} · ${pct}%</div>
          <div class="mini-progress"><div style="width:${pct}%"></div></div>
          <div class="reading-quick">
            <input type="number" min="0" max="${total}" value="${cur}" data-page-input="${b.id}" aria-label="Current page" />
            <button class="btn btn-outline btn-sm" data-save-page="${b.id}">Update</button>
          </div>
        </div>
      </div>
    `;
  }).join('');

  list.querySelectorAll('[data-open-book]').forEach(el => {
    el.addEventListener('click', () => openBookModal(el.dataset.openBook));
  });

  list.querySelectorAll('[data-save-page]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.savePage;
      const input = list.querySelector(`[data-page-input="${id}"]`);
      const book = state.books.find(b => b.id === id);
      if (!book) return;
      const updated = { ...book, currentPage: Math.max(0, Number(input.value) || 0) };
      if (updated.totalPages && updated.currentPage >= updated.totalPages) {
        updated.status = 'finished';
        if (!updated.dateFinished) updated.dateFinished = new Date().toISOString().slice(0, 10);
      }
      await saveBookRecord(updated);
    });
  });
}

function renderHomeLists() {
  const grid = document.getElementById('homeListsGrid');
  if (!grid) return;

  const groups = [
    { key: 'reading', title: 'Reading', items: state.books.filter(b => b.status === 'reading') },
    { key: 'tbr', title: 'Want to Read', items: state.books.filter(b => b.status === 'tbr') },
    { key: 'finished', title: 'Finished', items: state.books.filter(b => b.status === 'finished') },
    { key: 'reread', title: 'Re-reads', items: state.books.filter(b => b.isReread || Number(b.readCount) > 1) }
  ];

  grid.innerHTML = groups.map(g => {
    const stack = g.items.slice(0, 3).map(b =>
      b.coverUrl
        ? `<img class="list-mini-cov" src="${esc(b.coverUrl)}" alt="" />`
        : `<div class="list-mini-cov" style="background:${esc(b.spineColor || '#4c2323')}"></div>`
    ).join('');
    return `
      <div class="list-tile" data-jump-list="${g.key}">
        <div>
          <div class="list-tile-title">${g.title}</div>
          <div class="list-tile-count">${g.items.length} ${g.items.length === 1 ? 'book' : 'books'}</div>
        </div>
        <div class="list-mini-stack">${stack}</div>
      </div>
    `;
  }).join('');

  grid.querySelectorAll('[data-jump-list]').forEach(tile => {
    tile.addEventListener('click', () => {
      setCatalogueStatusFilter(tile.dataset.jumpList);
      switchView('catalogue');
    });
  });
}

function renderHomeShelfPeek() {
  const peek = document.getElementById('homeShelfPeek');
  if (!peek) return;
  const combined = [
    ...state.books.map(b => ({ kind: 'book', item: b, order: b.shelfOrder || 0 })),
    ...state.decorations.map(d => ({ kind: 'decor', item: d, order: d.shelfOrder || 0 }))
  ].sort((a, b) => a.order - b.order).slice(0, 14);

  if (!combined.length) {
    peek.innerHTML = `<div class="shelf-empty-note" style="padding:2.2rem 1rem">Tap to open your empty bookcase and add your first volume.</div>`;
    return;
  }

  peek.innerHTML = combined.map(entry => {
    if (entry.kind === 'decor') {
      if (entry.item.customImage) {
        return `<div class="decor-item custom-photo" style="transform:scale(0.68);transform-origin:bottom center;"><img src="${entry.item.customImage}" alt="" /></div>`;
      }
      return `<div class="decor-item" style="transform:scale(0.68);transform-origin:bottom center;">${renderDecorSvg(entry.item.type)}</div>`;
    }
    const b = entry.item;
    const h = 112 + (((b.title || '').length * 11) % 24);
    if (b.spineData) {
      return `<div class="book-spine has-photo" style="height:${h}px;"><img src="${b.spineData}" alt="${esc(b.title)}" /></div>`;
    }
    const w = Math.max(22, Math.min(38, Math.round(18 + (Number(b.totalPages) || 260) / 26)));
    return `
      <div class="book-spine" style="width:${w}px;height:${h}px;background-color:${esc(b.spineColor || '#4c2323')};">
        <span class="auto-spine-text" style="font-size:0.7rem;padding:10px 2px;">${esc(b.title)}</span>
      </div>`;
  }).join('');
}

/* ==================== SEAMLESS BOOKSHELF ==================== */
function renderBookshelf() {
  const bookcase = document.getElementById('bookcase');
  const filter = state.shelfFilter;

  const filteredBooks = state.books.filter(b => {
    if (filter === 'all') return true;
    if (filter === 'owned') return b.possession === 'with-me';
    return b.status === filter;
  });

  const combined = [
    ...filteredBooks.map(b => ({ kind: 'book', item: b, order: b.shelfOrder || 0 })),
    ...state.decorations.map(d => ({ kind: 'decor', item: d, order: d.shelfOrder || 0 }))
  ].sort((a, b) => a.order - b.order);

  if (!combined.length) {
    bookcase.innerHTML = `
      <div class="shelf-row">
        <div class="shelf-items">
          <div class="shelf-empty-note">Your bookcase awaits its first volume. Tap “+ Add” or browse Discover.</div>
        </div>
      </div>
      <div class="shelf-plank"></div>
    `;
    return;
  }

  const itemsPerShelf = window.innerWidth < 700 ? 8 : 13;
  const rows = [];
  for (let i = 0; i < combined.length; i += itemsPerShelf) {
    rows.push(combined.slice(i, i + itemsPerShelf));
  }
  while (rows.length < 2) rows.push([]);

  bookcase.innerHTML = rows.map(row => {
    const htmlItems = row.map(entry => {
      const arrangeHtml = state.arrangeMode ? `
        <div class="arrange-controls">
          <button class="arrange-btn" data-move="left" data-kind="${entry.kind}" data-id="${entry.item.id}" title="Move left">◀</button>
          <button class="arrange-btn" data-move="right" data-kind="${entry.kind}" data-id="${entry.item.id}" title="Move right">▶</button>
          ${entry.kind === 'decor' ? `<button class="arrange-btn" data-del-decor="${entry.item.id}" title="Remove">✕</button>` : ''}
        </div>` : '';

      if (entry.kind === 'decor') {
        if (entry.item.customImage) {
          return `
            <div class="decor-slot">
              ${arrangeHtml}
              <div class="decor-item custom-photo" title="${esc(entry.item.name || 'Custom Object')}">
                <img src="${entry.item.customImage}" alt="${esc(entry.item.name || 'Shelf object')}" />
              </div>
            </div>
          `;
        }
        const def = DECOR_CATALOG[entry.item.type] || DECOR_CATALOG.candle;
        return `
          <div class="decor-slot">
            ${arrangeHtml}
            <div class="decor-item" title="${esc(def.name)}">${renderDecorSvg(entry.item.type)}</div>
          </div>
        `;
      }

      const b = entry.item;
      const pages = Number(b.totalPages) || 280;
      const hash = (b.title || '').length * 13 + (pages % 29);
      const height = 178 + (hash % 34);
      const isAway = b.possession === 'lent' || b.possession === 'borrowed';

      if (b.spineData) {
        return `
          <div class="spine-slot">
            ${arrangeHtml}
            <div class="book-spine has-photo"
                 data-open-book="${b.id}"
                 title="${esc(b.title)} — ${esc(b.author)}${b.rating ? ' · ' + b.rating + '★' : ''}"
                 style="height:${height}px;">
              ${isAway ? '<span class="spine-lent-dot" title="Lent out or borrowed"></span>' : ''}
              <img src="${b.spineData}" alt="${esc(b.title)}" />
            </div>
          </div>
        `;
      }

      const width = Math.max(30, Math.min(58, Math.round(24 + pages / 20)));
      return `
        <div class="spine-slot">
          ${arrangeHtml}
          <div class="book-spine"
               data-open-book="${b.id}"
               title="${esc(b.title)} — ${esc(b.author)}${b.rating ? ' · ' + b.rating + '★' : ''}"
               style="width:${width}px; height:${height}px; background-color:${esc(b.spineColor || '#4c2323')};">
            ${isAway ? '<span class="spine-lent-dot" title="Lent out or borrowed"></span>' : ''}
            <span class="spine-band top"></span>
            <span class="auto-spine-text">${esc(b.title)}</span>
            <span class="spine-band bot"></span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="shelf-row">
        <div class="shelf-items">${htmlItems}</div>
      </div>
      <div class="shelf-plank"></div>
    `;
  }).join('');

  bookcase.querySelectorAll('[data-open-book]').forEach(el => {
    el.addEventListener('click', () => {
      if (!state.arrangeMode) openBookModal(el.dataset.openBook);
    });
  });

  bookcase.querySelectorAll('[data-move]').forEach(btn => {
    btn.addEventListener('click', () => moveShelfItem(btn.dataset.kind, btn.dataset.id, btn.dataset.move));
  });

  bookcase.querySelectorAll('[data-del-decor]').forEach(btn => {
    btn.addEventListener('click', () => deleteDecorRecord(btn.dataset.delDecor));
  });
}

async function moveShelfItem(kind, id, direction) {
  const all = [
    ...state.books.map(b => ({ kind: 'book', item: { ...b }, order: b.shelfOrder || 0 })),
    ...state.decorations.map(d => ({ kind: 'decor', item: { ...d }, order: d.shelfOrder || 0 }))
  ].sort((a, b) => a.order - b.order);

  const idx = all.findIndex(e => e.kind === kind && e.item.id === id);
  const swapIdx = direction === 'left' ? idx - 1 : idx + 1;
  if (idx < 0 || swapIdx < 0 || swapIdx >= all.length) return;

  [all[idx], all[swapIdx]] = [all[swapIdx], all[idx]];
  for (let i = 0; i < all.length; i++) {
    all[i].item.shelfOrder = (i + 1) * 10;
    if (all[i].kind === 'book') await saveBookRecord(all[i].item);
    else await saveDecorRecord(all[i].item);
  }
}

/* ==================== DECOR PICKER + CUSTOM REAL OBJECT UPLOAD ==================== */
function buildDecorPicker() {
  const grid = document.getElementById('decorPickerGrid');
  grid.innerHTML = Object.entries(DECOR_CATALOG).map(([key, def]) => `
    <button type="button" class="decor-choice" data-pick-decor="${key}">
      <div>${renderDecorSvg(key)}</div>
      <span>${esc(def.name)}</span>
    </button>
  `).join('');

  grid.querySelectorAll('[data-pick-decor]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const decor = { id: uid(), type: btn.dataset.pickDecor, shelfOrder: nextShelfOrder() };
      closeModal('decorModal');
      await saveDecorRecord(decor);
    });
  });
}

function handleCustomDecorUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = async () => {
      const maxH = 240, maxW = 220;
      const scale = Math.min(1, maxH / img.height, maxW / img.width);
      const canvas = document.createElement('canvas');
      canvas.width = Math.max(1, Math.round(img.width * scale));
      canvas.height = Math.max(1, Math.round(img.height * scale));
      canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);

      let dataUrl = canvas.toDataURL('image/webp', 0.85);
      if (!dataUrl.startsWith('data:image/webp')) dataUrl = canvas.toDataURL('image/png');

      const decor = {
        id: uid(),
        type: 'custom',
        name: file.name.replace(/\.[^.]+$/, ''),
        customImage: dataUrl,
        shelfOrder: nextShelfOrder()
      };
      closeModal('decorModal');
      await saveDecorRecord(decor);
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
  e.target.value = '';
}

/* ==================== CATALOGUE VIEW ==================== */
function renderCatalogue() {
  const grid = document.getElementById('catalogueGrid');
  const q = document.getElementById('catSearch').value.trim().toLowerCase();
  const statusF = state.catStatusFilter;
  const possF = document.getElementById('catPossessionFilter').value;
  const sortBy = document.getElementById('catSort').value;

  let list = state.books.filter(b => {
    if (q) {
      const hay = `${b.title} ${b.author} ${b.genres || ''} ${b.notes || ''} ${b.loanPerson || ''}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    if (statusF === 'reread' && !(b.isReread || Number(b.readCount) > 1)) return false;
    if (statusF !== 'all' && statusF !== 'reread' && b.status !== statusF) return false;
    if (possF !== 'all' && (b.possession || 'with-me') !== possF) return false;
    return true;
  });

  list.sort((a, b) => {
    if (sortBy === 'rating') return (Number(b.rating) || 0) - (Number(a.rating) || 0);
    if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
    if (sortBy === 'author') return (a.author || '').localeCompare(b.author || '');
    return (b.createdAt || 0) - (a.createdAt || 0);
  });

  if (!list.length) {
    grid.innerHTML = `<p class="muted-copy" style="grid-column:1/-1;text-align:center;padding:3rem 1rem;">No books match your current filter.</p>`;
    return;
  }

  const statusLabels = { tbr: 'Want to Read', reading: 'Reading', finished: 'Finished', dnf: 'DNF' };

  grid.innerHTML = list.map(b => {
    const coverHtml = b.coverUrl
      ? `<img class="card-cover" src="${esc(b.coverUrl)}" alt="" loading="lazy" />`
      : `<div class="card-cover" style="background-color:${esc(b.spineColor || '#4c2323')}">${esc(b.title)}</div>`;

    let floatPill = `<span class="card-pill-float">${statusLabels[b.status] || b.status}</span>`;
    if (b.possession === 'lent') floatPill = `<span class="card-pill-float loan">Lent${b.loanPerson ? ' · ' + esc(b.loanPerson) : ''}</span>`;
    else if (b.possession === 'borrowed') floatPill = `<span class="card-pill-float loan">Borrowed</span>`;

    const stars = formatStarsText(b.rating);
    const rereadTag = (b.isReread || Number(b.readCount) > 1) ? ` · ${b.readCount || 2}×` : '';

    return `
      <article class="book-card" data-open-book="${b.id}">
        <div class="card-cover-wrap">
          ${coverHtml}
          ${floatPill}
        </div>
        <h3 class="card-title">${esc(b.title)}</h3>
        <p class="card-author">${esc(b.author)}</p>
        ${stars || rereadTag ? `<div class="card-stars">${stars}${rereadTag}</div>` : ''}
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-open-book]').forEach(el => {
    el.addEventListener('click', () => openBookModal(el.dataset.openBook));
  });
}

/* ==================== BOOK DETAIL MODAL & HALF-STARS ==================== */
function buildStarPicker() {
  const container = document.getElementById('starPicker');
  container.innerHTML = '';
  for (let i = 1; i <= 5; i++) {
    const unit = document.createElement('div');
    unit.className = 'star-unit';
    unit.dataset.starIndex = i;
    unit.innerHTML = `
      <svg viewBox="0 0 24 24">
        <defs>
          <linearGradient id="halfGrad-${i}">
            <stop offset="50%" stop-color="var(--accent)" />
            <stop offset="50%" stop-color="var(--star-empty)" />
          </linearGradient>
        </defs>
        <path class="star-path" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" fill="var(--star-empty)" />
      </svg>
      <button type="button" class="star-hit left" data-val="${i - 0.5}" aria-label="${i - 0.5} stars"></button>
      <button type="button" class="star-hit right" data-val="${i}" aria-label="${i} stars"></button>
    `;
    container.appendChild(unit);
  }
  container.querySelectorAll('.star-hit').forEach(btn => {
    btn.addEventListener('click', () => setStarPickerValue(Number(btn.dataset.val)));
  });
}

function setStarPickerValue(val) {
  const num = Number(val) || 0;
  document.getElementById('bookRating').value = num;
  document.getElementById('starReadout').textContent = num ? `${num.toFixed(1)} ★` : 'Unrated';

  document.querySelectorAll('.star-unit').forEach(unit => {
    const idx = Number(unit.dataset.starIndex);
    const path = unit.querySelector('.star-path');
    if (num >= idx) path.setAttribute('fill', 'var(--accent)');
    else if (num >= idx - 0.5) path.setAttribute('fill', `url(#halfGrad-${idx})`);
    else path.setAttribute('fill', 'var(--star-empty)');
  });
}

function updatePossessionFields() {
  const val = document.getElementById('bookPossession').value;
  const show = val === 'lent' || val === 'borrowed';
  document.getElementById('loanPersonWrap').classList.toggle('hidden', !show);
  document.getElementById('loanDateWrap').classList.toggle('hidden', !show);
  document.getElementById('loanPersonLabel').textContent = val === 'lent' ? 'Lent to' : 'Borrowed from';
}

function updateVisualPreviews() {
  const coverUrl = document.getElementById('bookCoverUrl').value;
  const spineData = document.getElementById('bookSpineData').value;

  const cImg = document.getElementById('previewCoverImg');
  const cPh = document.getElementById('previewCoverPlaceholder');
  if (coverUrl) {
    cImg.src = coverUrl;
    cImg.classList.remove('hidden');
    cPh.classList.add('hidden');
  } else {
    cImg.classList.add('hidden');
    cPh.classList.remove('hidden');
  }

  const sImg = document.getElementById('previewSpineImg');
  const sPh = document.getElementById('previewSpinePlaceholder');
  const clearBtn = document.getElementById('btnClearSpine');
  if (spineData) {
    sImg.src = spineData;
    sImg.classList.remove('hidden');
    sPh.classList.add('hidden');
    clearBtn.classList.remove('hidden');
  } else {
    sImg.classList.add('hidden');
    sPh.classList.remove('hidden');
    clearBtn.classList.add('hidden');
  }
}

function openBookModal(bookId) {
  const book = bookId ? state.books.find(b => b.id === bookId) : null;
  document.getElementById('bookModalTitle').textContent = book ? 'Edit Volume' : 'Add Volume';
  document.getElementById('btnDeleteBook').classList.toggle('hidden', !book);

  document.getElementById('bookId').value = book ? book.id : '';
  document.getElementById('bookTitle').value = book ? book.title : '';
  document.getElementById('bookAuthor').value = book ? book.author : '';
  document.getElementById('bookStatus').value = book ? book.status : 'tbr';
  document.getElementById('bookSpineColor').value = book ? (book.spineColor || '#4c2323') : randomSpineColor();
  document.getElementById('bookCurrentPage').value = book ? (book.currentPage || 0) : 0;
  document.getElementById('bookTotalPages').value = book ? (book.totalPages || 300) : 300;
  document.getElementById('bookDateFinished').value = book ? (book.dateFinished || '') : '';
  document.getElementById('bookIsReread').checked = book ? Boolean(book.isReread || Number(book.readCount) > 1) : false;
  document.getElementById('bookReadCount').value = book ? (book.readCount || 1) : 1;
  document.getElementById('bookGenres').value = book ? (book.genres || '') : '';
  document.getElementById('bookPossession').value = book ? (book.possession || 'with-me') : 'with-me';
  document.getElementById('bookLoanPerson').value = book ? (book.loanPerson || '') : '';
  document.getElementById('bookLoanDate').value = book ? (book.loanDate || '') : '';
  document.getElementById('bookDescription').value = book ? (book.description || '') : '';
  document.getElementById('bookNotes').value = book ? (book.notes || '') : '';
  document.getElementById('bookCoverUrl').value = book ? (book.coverUrl || '') : '';
  document.getElementById('bookSpineData').value = book ? (book.spineData || '') : '';

  setStarPickerValue(book ? book.rating : 0);
  updatePossessionFields();
  updateVisualPreviews();
  openModal('bookModal');
}

async function handleBookSave(e) {
  e.preventDefault();
  const existingId = document.getElementById('bookId').value;
  const existing = existingId ? state.books.find(b => b.id === existingId) : null;

  const isReread = document.getElementById('bookIsReread').checked;
  let readCount = Math.max(1, Number(document.getElementById('bookReadCount').value) || 1);
  if (isReread && readCount < 2) readCount = 2;

  const title = document.getElementById('bookTitle').value.trim();
  const author = document.getElementById('bookAuthor').value.trim();
  const coverUrl = document.getElementById('bookCoverUrl').value;

  const book = {
    id: existing ? existing.id : uid(),
    createdAt: existing ? existing.createdAt : Date.now(),
    shelfOrder: existing ? existing.shelfOrder : nextShelfOrder(),
    title,
    author,
    status: document.getElementById('bookStatus').value,
    spineColor: document.getElementById('bookSpineColor').value,
    currentPage: Number(document.getElementById('bookCurrentPage').value) || 0,
    totalPages: Number(document.getElementById('bookTotalPages').value) || 0,
    rating: Number(document.getElementById('bookRating').value) || 0,
    dateFinished: document.getElementById('bookDateFinished').value,
    isReread,
    readCount,
    genres: document.getElementById('bookGenres').value.trim(),
    possession: document.getElementById('bookPossession').value,
    loanPerson: document.getElementById('bookLoanPerson').value.trim(),
    loanDate: document.getElementById('bookLoanDate').value,
    description: document.getElementById('bookDescription').value.trim(),
    notes: document.getElementById('bookNotes').value.trim(),
    coverUrl,
    coverChecked: Boolean(coverUrl),
    spineData: document.getElementById('bookSpineData').value
  };

  closeModal('bookModal');
  await saveBookRecord(book);

  if (!book.coverUrl) {
    const autoCover = await fetchWebCoverForBook(title, author);
    await saveBookRecord({ ...book, coverUrl: autoCover, coverChecked: true });
  }
}

async function handleBookDelete() {
  const id = document.getElementById('bookId').value;
  if (!id || !confirm('Remove this book from your library?')) return;
  closeModal('bookModal');
  await deleteBookRecord(id);
}

/* ==================== 4-CORNER PERSPECTIVE SPINE CROPPER ==================== */
function openCropperModal() {
  state.crop.img = null;
  state.crop.rotation = 0;
  state.crop.corners = defaultCropCorners();
  state.crop.dragMode = null;
  document.getElementById('spineFileInput').value = '';
  document.getElementById('cropperWorkspace').classList.add('hidden');
  document.getElementById('btnRotateSpine').classList.add('hidden');
  document.getElementById('btnResetCrop').classList.add('hidden');
  document.getElementById('btnApplyCrop').disabled = true;
  openModal('cropperModal');
}

function handleSpineFileSelect(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      state.crop.img = img;
      state.crop.rotation = 0;
      state.crop.corners = defaultCropCorners();
      document.getElementById('cropperWorkspace').classList.remove('hidden');
      document.getElementById('btnRotateSpine').classList.remove('hidden');
      document.getElementById('btnResetCrop').classList.remove('hidden');
      document.getElementById('btnApplyCrop').disabled = false;
      drawCropCanvas();
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function getRotatedOffscreen() {
  const { img, rotation } = state.crop;
  const off = document.createElement('canvas');
  const swap = rotation === 90 || rotation === 270;
  const maxDim = 900;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.round(img.width * scale);
  const h = Math.round(img.height * scale);
  off.width = swap ? h : w;
  off.height = swap ? w : h;
  const ctx = off.getContext('2d');
  ctx.translate(off.width / 2, off.height / 2);
  ctx.rotate((rotation * Math.PI) / 180);
  ctx.drawImage(img, -w / 2, -h / 2, w, h);
  return off;
}

function getPixelCorners(width, height) {
  const c = state.crop.corners;
  return {
    tl: { x: (c.tl.x / 100) * width, y: (c.tl.y / 100) * height },
    tr: { x: (c.tr.x / 100) * width, y: (c.tr.y / 100) * height },
    br: { x: (c.br.x / 100) * width, y: (c.br.y / 100) * height },
    bl: { x: (c.bl.x / 100) * width, y: (c.bl.y / 100) * height }
  };
}

function drawCropCanvas() {
  if (!state.crop.img) return;
  const off = getRotatedOffscreen();
  const canvas = document.getElementById('cropCanvas');
  canvas.width = off.width;
  canvas.height = off.height;
  const ctx = canvas.getContext('2d');
  ctx.drawImage(off, 0, 0);

  const pts = getPixelCorners(canvas.width, canvas.height);
  const ordered = [pts.tl, pts.tr, pts.br, pts.bl];

  ctx.save();
  ctx.fillStyle = 'rgba(0, 0, 0, 0.62)';
  ctx.beginPath();
  ctx.rect(0, 0, canvas.width, canvas.height);
  ctx.moveTo(ordered[0].x, ordered[0].y);
  for (let i = 1; i < 4; i++) ctx.lineTo(ordered[i].x, ordered[i].y);
  ctx.closePath();
  ctx.fill('evenodd');
  ctx.restore();

  const sf = Math.max(1, canvas.width / 360);
  const midTop = { x: (pts.tl.x + pts.tr.x) / 2, y: (pts.tl.y + pts.tr.y) / 2 };
  const midBot = { x: (pts.bl.x + pts.br.x) / 2, y: (pts.bl.y + pts.br.y) / 2 };
  const midLeft = { x: (pts.tl.x + pts.bl.x) / 2, y: (pts.tl.y + pts.bl.y) / 2 };
  const midRight = { x: (pts.tr.x + pts.br.x) / 2, y: (pts.tr.y + pts.br.y) / 2 };

  ctx.save();
  ctx.strokeStyle = 'rgba(224, 190, 134, 0.35)';
  ctx.lineWidth = 1.2 * sf;
  ctx.setLineDash([5 * sf, 5 * sf]);
  ctx.beginPath();
  ctx.moveTo(midTop.x, midTop.y); ctx.lineTo(midBot.x, midBot.y);
  ctx.moveTo(midLeft.x, midLeft.y); ctx.lineTo(midRight.x, midRight.y);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#e0be86';
  ctx.lineWidth = 2.6 * sf;
  ctx.beginPath();
  ctx.moveTo(ordered[0].x, ordered[0].y);
  for (let i = 1; i < 4; i++) ctx.lineTo(ordered[i].x, ordered[i].y);
  ctx.closePath();
  ctx.stroke();

  const nodeRadius = 9.5 * sf;
  ['tl', 'tr', 'br', 'bl'].forEach(key => {
    const p = pts[key];
    const active = state.crop.dragMode === key;
    ctx.beginPath();
    ctx.arc(p.x, p.y, active ? nodeRadius * 1.25 : nodeRadius, 0, Math.PI * 2);
    ctx.fillStyle = active ? '#fff4d4' : '#e0be86';
    ctx.fill();
    ctx.lineWidth = 2.8 * sf;
    ctx.strokeStyle = '#110e0c';
    ctx.stroke();
  });
}

function pointInPolygon(px, py, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i].x, yi = poly[i].y;
    const xj = poly[j].x, yj = poly[j].y;
    const intersect = ((yi > py) !== (yj > py)) &&
      (px < ((xj - xi) * (py - yi)) / (yj - yi + 1e-9) + xi);
    if (intersect) inside = !inside;
  }
  return inside;
}

function hitTestCrop(canvas, px, py) {
  const rect = canvas.getBoundingClientRect();
  const displayScale = canvas.width / Math.max(1, rect.width);
  const hitRadius = 30 * displayScale;
  const pts = getPixelCorners(canvas.width, canvas.height);

  let closest = null, minDist = hitRadius;
  for (const key of ['tl', 'tr', 'br', 'bl']) {
    const d = Math.hypot(px - pts[key].x, py - pts[key].y);
    if (d <= minDist) { minDist = d; closest = key; }
  }
  if (closest) return closest;
  if (pointInPolygon(px, py, [pts.tl, pts.tr, pts.br, pts.bl])) return 'move';
  return null;
}

function bindCanvasDrag() {
  const canvas = document.getElementById('cropCanvas');
  const getCoords = (ev) => {
    const rect = canvas.getBoundingClientRect();
    const clientX = ev.touches ? ev.touches[0].clientX : ev.clientX;
    const clientY = ev.touches ? ev.touches[0].clientY : ev.clientY;
    const pctX = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const pctY = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    return { pctX, pctY, px: (pctX / 100) * canvas.width, py: (pctY / 100) * canvas.height };
  };

  const onDown = (ev) => {
    if (!state.crop.img) return;
    const pt = getCoords(ev);
    const mode = hitTestCrop(canvas, pt.px, pt.py);
    if (!mode) return;
    ev.preventDefault();
    state.crop.dragMode = mode;
    state.crop.startPt = { x: pt.pctX, y: pt.pctY };
    const c = state.crop.corners;
    state.crop.startCorners = { tl: { ...c.tl }, tr: { ...c.tr }, br: { ...c.br }, bl: { ...c.bl } };
    drawCropCanvas();
  };

  const onMove = (ev) => {
    if (!state.crop.img) return;
    const pt = getCoords(ev);
    if (!state.crop.dragMode) {
      if (!ev.touches) {
        const hover = hitTestCrop(canvas, pt.px, pt.py);
        canvas.style.cursor = hover === 'move' ? 'move' : hover ? 'grab' : 'default';
      }
      return;
    }
    ev.preventDefault();
    const mode = state.crop.dragMode;
    const sc = state.crop.startCorners;

    if (mode === 'move') {
      let dx = pt.pctX - state.crop.startPt.x;
      let dy = pt.pctY - state.crop.startPt.y;
      const xs = [sc.tl.x, sc.tr.x, sc.br.x, sc.bl.x];
      const ys = [sc.tl.y, sc.tr.y, sc.br.y, sc.bl.y];
      dx = Math.max(-Math.min(...xs), Math.min(100 - Math.max(...xs), dx));
      dy = Math.max(-Math.min(...ys), Math.min(100 - Math.max(...ys), dy));
      for (const k of ['tl', 'tr', 'br', 'bl']) {
        state.crop.corners[k].x = sc[k].x + dx;
        state.crop.corners[k].y = sc[k].y + dy;
      }
    } else {
      state.crop.corners[mode].x = pt.pctX;
      state.crop.corners[mode].y = pt.pctY;
    }
    drawCropCanvas();
  };

  const onUp = () => {
    if (!state.crop.dragMode) return;
    state.crop.dragMode = null;
    drawCropCanvas();
  };

  canvas.addEventListener('mousedown', onDown);
  window.addEventListener('mousemove', onMove);
  window.addEventListener('mouseup', onUp);
  canvas.addEventListener('touchstart', onDown, { passive: false });
  window.addEventListener('touchmove', onMove, { passive: false });
  window.addEventListener('touchend', onUp);
}

function applyCroppedSpine() {
  if (!state.crop.img) return;
  const off = getRotatedOffscreen();
  const srcW = off.width, srcH = off.height;
  const srcData = off.getContext('2d').getImageData(0, 0, srcW, srcH).data;

  const pts = getPixelCorners(srcW, srcH);
  const p0 = pts.tl, p1 = pts.tr, p2 = pts.br, p3 = pts.bl;

  const topW = Math.hypot(p1.x - p0.x, p1.y - p0.y);
  const botW = Math.hypot(p2.x - p3.x, p2.y - p3.y);
  const leftH = Math.hypot(p3.x - p0.x, p3.y - p0.y);
  const rightH = Math.hypot(p2.x - p1.x, p2.y - p1.y);

  const rawW = Math.max(10, (topW + botW) / 2);
  const rawH = Math.max(20, (leftH + rightH) / 2);
  const targetH = Math.min(520, Math.round(rawH));
  const targetW = Math.max(36, Math.round((rawW / rawH) * targetH));

  const dx1 = p1.x - p2.x, dx2 = p3.x - p2.x, dx3 = p0.x - p1.x + p2.x - p3.x;
  const dy1 = p1.y - p2.y, dy2 = p3.y - p2.y, dy3 = p0.y - p1.y + p2.y - p3.y;
  const det = dx1 * dy2 - dx2 * dy1;

  let g = 0, h = 0;
  if (Math.abs(det) > 1e-6) {
    g = (dx3 * dy2 - dx2 * dy3) / det;
    h = (dx1 * dy3 - dx3 * dy1) / det;
  }

  const a = p1.x - p0.x + g * p1.x;
  const b = p3.x - p0.x + h * p3.x;
  const c = p0.x;
  const d = p1.y - p0.y + g * p1.y;
  const e = p3.y - p0.y + h * p3.y;
  const f = p0.y;

  const out = document.createElement('canvas');
  out.width = targetW; out.height = targetH;
  const outCtx = out.getContext('2d');
  const outImg = outCtx.createImageData(targetW, targetH);
  const outData = outImg.data;
  const invW = targetW > 1 ? 1 / (targetW - 1) : 0;
  const invH = targetH > 1 ? 1 / (targetH - 1) : 0;

  for (let y = 0; y < targetH; y++) {
    const v = y * invH;
    for (let x = 0; x < targetW; x++) {
      const u = x * invW;
      const denom = g * u + h * v + 1;
      const sx = (a * u + b * v + c) / denom;
      const sy = (d * u + e * v + f) / denom;

      const x0 = Math.max(0, Math.min(srcW - 1, Math.floor(sx)));
      const y0 = Math.max(0, Math.min(srcH - 1, Math.floor(sy)));
      const x1 = Math.min(srcW - 1, x0 + 1);
      const y1 = Math.min(srcH - 1, y0 + 1);
      const fx = Math.max(0, Math.min(1, sx - x0));
      const fy = Math.max(0, Math.min(1, sy - y0));

      const i00 = (y0 * srcW + x0) * 4;
      const i10 = (y0 * srcW + x1) * 4;
      const i01 = (y1 * srcW + x0) * 4;
      const i11 = (y1 * srcW + x1) * 4;

      const w00 = (1 - fx) * (1 - fy);
      const w10 = fx * (1 - fy);
      const w01 = (1 - fx) * fy;
      const w11 = fx * fy;

      const dstIdx = (y * targetW + x) * 4;
      outData[dstIdx]     = srcData[i00] * w00     + srcData[i10] * w10     + srcData[i01] * w01     + srcData[i11] * w11;
      outData[dstIdx + 1] = srcData[i00 + 1] * w00 + srcData[i10 + 1] * w10 + srcData[i01 + 1] * w01 + srcData[i11 + 1] * w11;
      outData[dstIdx + 2] = srcData[i00 + 2] * w00 + srcData[i10 + 2] * w10 + srcData[i01 + 2] * w01 + srcData[i11 + 2] * w11;
      outData[dstIdx + 3] = 255;
    }
  }

  outCtx.putImageData(outImg, 0, 0);
  document.getElementById('bookSpineData').value = out.toDataURL('image/jpeg', 0.8);
  updateVisualPreviews();
  closeModal('cropperModal');
}

/* ==================== PERSONALIZED & ROTATING RECOMMENDATIONS ==================== */
function extractTasteProfile() {
  const favorites = state.books.filter(b => Number(b.rating) >= 4 || b.isReread);
  const pool = favorites.length ? favorites : state.books;

  const genreCounts = {};
  const authorCounts = {};

  pool.forEach(b => {
    if (b.genres) {
      b.genres.split(',').map(g => g.trim()).filter(g => g.length > 2).forEach(g => {
        genreCounts[g] = (genreCounts[g] || 0) + (Number(b.rating) >= 4 ? 2 : 1);
      });
    }
    if (b.author && b.author.toLowerCase() !== 'unknown' && b.author.toLowerCase() !== 'unknown author') {
      const primary = b.author.split(',')[0].trim();
      authorCounts[primary] = (authorCounts[primary] || 0) + (Number(b.rating) >= 4 ? 2 : 1);
    }
  });

  const topGenres = Object.entries(genreCounts).sort((a, b) => b[1] - a[1]).map(e => e[0]);
  const topAuthors = Object.entries(authorCounts).sort((a, b) => b[1] - a[1]).map(e => e[0]);
  return { topGenres, topAuthors };
}

async function loadPersonalizedRecommendations(isShuffle = false) {
  const subtitle = document.getElementById('homeRecsSubtitle');
  const homeRail = document.getElementById('homeRecsRail');
  const discStatus = document.getElementById('discoverSuggestStatus');

  if (isShuffle && homeRail) {
    homeRail.innerHTML = `<div class="muted-copy sm">Shuffling fresh picks for you...</div>`;
  }

  const ownedTitles = new Set(state.books.map(b => normalizeTitle(b.title)));
  const { topGenres, topAuthors } = extractTasteProfile();
  const offset = getDailyOffset(36);

  let url = '';
  let reasonText = 'Daily rotating picks for your study';

  if (topGenres.length > 0 && (state.shuffleSeed % 2 === 0 || topAuthors.length === 0)) {
    const pickedGenre = topGenres[(Math.floor(Date.now() / 86400000) + state.shuffleSeed) % Math.min(3, topGenres.length)];
    reasonText = `Inspired by your love of ${pickedGenre} · refreshes daily`;
    url = `https://openlibrary.org/search.json?subject=${encodeURIComponent(pickedGenre)}&limit=26&offset=${offset}`;
  } else if (topAuthors.length > 0) {
    const pickedAuthor = topAuthors[(Math.floor(Date.now() / 86400000) + state.shuffleSeed) % Math.min(3, topAuthors.length)];
    reasonText = `More from ${pickedAuthor} & similar voices · refreshes daily`;
    url = `https://openlibrary.org/search.json?q=${encodeURIComponent(pickedAuthor)}&limit=24&offset=${offset % 12}`;
  } else {
    const fallbackMoods = ['dark_academia', 'gothic_fiction', 'classics', 'literary_fiction', 'fantasy'];
    const mood = fallbackMoods[(Math.floor(Date.now() / 86400000) + state.shuffleSeed) % fallbackMoods.length];
    reasonText = 'Daily curated picks — rate books 4★+ to personalize further';
    if (mood === 'dark_academia') {
      url = `https://openlibrary.org/search.json?q=dark+academia+OR+gothic+university+OR+literary+mystery&limit=26&offset=${offset}`;
    } else {
      url = `https://openlibrary.org/subjects/${mood}.json?limit=24&offset=${offset}`;
    }
  }

  if (subtitle) subtitle.textContent = reasonText;

  try {
    const res = await fetch(url);
    const data = await res.json();
    const raw = data.docs || data.works || [];

    const mapped = raw
      .map(d => ({
        key: d.key,
        title: d.title,
        author_name: d.author_name || (d.authors ? d.authors.map(a => a.name) : ['Unknown Author']),
        cover_i: d.cover_i || d.cover_id,
        first_publish_year: d.first_publish_year,
        number_of_pages_median: d.number_of_pages_median || 320,
        subject: (d.subject || []).slice(0, 5)
      }))
      .filter(d => d.cover_i && !ownedTitles.has(normalizeTitle(d.title)));

    // Deduplicate by title
    const seen = new Set();
    const unique = [];
    for (const item of mapped) {
      const nt = normalizeTitle(item.title);
      if (!seen.has(nt)) {
        seen.add(nt);
        unique.push(item);
      }
      if (unique.length >= 14) break;
    }

    state.personalizedItems = unique;
    renderHomeRecs(unique);
    renderMarquee();

    if (state.activeSubject === 'for_you') {
      if (discStatus) discStatus.textContent = reasonText;
      renderDiscoverSuggestions(unique);
    }
  } catch {
    if (subtitle) subtitle.textContent = 'Could not reach Open Library right now.';
  }
}

async function loadDiscoverSubject(subject) {
  state.activeSubject = subject;
  const grid = document.getElementById('discoverSuggestionsGrid');
  const status = document.getElementById('discoverSuggestStatus');

  if (state.discoverCache[subject]) {
    status.textContent = 'Refreshes daily · tap Shuffle for a new stack';
    renderDiscoverSuggestions(state.discoverCache[subject]);
    return;
  }

  status.textContent = 'Gathering curated volumes...';
  grid.innerHTML = '';

  const offset = getDailyOffset(40);
  const ownedTitles = new Set(state.books.map(b => normalizeTitle(b.title)));

  try {
    let items = [];
    if (subject === 'dark_academia') {
      const res = await fetch(`https://openlibrary.org/search.json?q=dark+academia+OR+gothic+boarding+school+OR+oxford+mystery&limit=24&offset=${offset}`);
      const data = await res.json();
      items = (data.docs || []).filter(d => d.cover_i && !ownedTitles.has(normalizeTitle(d.title))).slice(0, 14).map(d => ({
        key: d.key,
        title: d.title,
        author_name: d.author_name || ['Unknown Author'],
        cover_i: d.cover_i,
        first_publish_year: d.first_publish_year,
        number_of_pages_median: d.number_of_pages_median || 320,
        subject: (d.subject || ['Dark Academia']).slice(0, 5)
      }));
    } else {
      const res = await fetch(`https://openlibrary.org/subjects/${encodeURIComponent(subject)}.json?limit=24&offset=${offset}`);
      const data = await res.json();
      items = (data.works || []).filter(w => w.cover_id && !ownedTitles.has(normalizeTitle(w.title))).slice(0, 14).map(w => ({
        key: w.key,
        title: w.title,
        author_name: (w.authors || []).map(a => a.name),
        cover_i: w.cover_id,
        first_publish_year: w.first_publish_year,
        number_of_pages_median: 320,
        subject: (w.subject || []).slice(0, 5)
      }));
    }

    state.discoverCache[subject] = items;
    status.textContent = 'Refreshes daily · tap Shuffle for a new stack';
    renderDiscoverSuggestions(items);
  } catch {
    status.textContent = 'Could not load suggestions right now. Try searching above.';
  }
}

function renderDiscoverSuggestions(items) {
  const grid = document.getElementById('discoverSuggestionsGrid');
  if (!items || !items.length) {
    grid.innerHTML = `<p class="muted-copy" style="grid-column:1/-1">No suggestions found right now—tap Shuffle to try another stack.</p>`;
    return;
  }

  grid.innerHTML = items.map((d, i) => {
    const cover = d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : '';
    const author = (d.author_name && d.author_name[0]) || 'Unknown Author';
    return `
      <article class="book-card" data-sug-idx="${i}">
        <div class="card-cover-wrap">
          ${cover ? `<img class="card-cover" src="${cover}" alt="" loading="lazy" />` : `<div class="card-cover" style="background:#3a2820">${esc(d.title)}</div>`}
        </div>
        <h3 class="card-title">${esc(d.title)}</h3>
        <p class="card-author">${esc(author)}</p>
      </article>
    `;
  }).join('');

  grid.querySelectorAll('[data-sug-idx]').forEach(el => {
    el.addEventListener('click', () => openDiscoverPreview(items[Number(el.dataset.sugIdx)]));
  });
}

function renderHomeRecs(items) {
  const rail = document.getElementById('homeRecsRail');
  if (!rail) return;
  if (!items || !items.length) {
    rail.innerHTML = `<div class="muted-copy sm">Tap Shuffle to load fresh picks.</div>`;
    return;
  }

  rail.innerHTML = items.slice(0, 10).map((d, i) => {
    const cover = d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : '';
    const author = (d.author_name && d.author_name[0]) || 'Unknown Author';
    return `
      <div class="rec-card" data-home-rec="${i}">
        ${cover ? `<img src="${cover}" alt="" loading="lazy" />` : `<div class="rec-fallback"></div>`}
        <h4 class="rec-title">${esc(d.title)}</h4>
        <div class="rec-author">${esc(author)}</div>
      </div>
    `;
  }).join('');

  rail.querySelectorAll('[data-home-rec]').forEach(el => {
    el.addEventListener('click', () => openDiscoverPreview(items[Number(el.dataset.homeRec)]));
  });
}

async function handleDiscoverSearch(e) {
  e.preventDefault();
  const query = document.getElementById('discoverInput').value.trim();
  if (!query) return;

  document.getElementById('discoverSuggestionsArea').classList.add('hidden');
  document.getElementById('discoverSearchArea').classList.remove('hidden');

  const status = document.getElementById('discoverStatus');
  const resultsEl = document.getElementById('discoverResults');
  status.textContent = 'Searching Open Library...';
  resultsEl.innerHTML = '';

  try {
    const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=18`);
    const data = await res.json();
    const docs = data.docs || [];

    if (!docs.length) {
      status.textContent = 'No books found. Try another title, author, or ISBN.';
      return;
    }

    status.textContent = `${docs.length} results for “${query}”`;
    resultsEl.innerHTML = docs.map((d, i) => {
      const cover = d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : '';
      const author = (d.author_name && d.author_name[0]) || 'Unknown Author';
      const year = d.first_publish_year || '';
      return `
        <div class="disc-card" data-disc-idx="${i}">
          ${cover ? `<img src="${cover}" alt="" loading="lazy" />` : `<div style="width:58px;height:86px;background:var(--surface-2);border-radius:6px;flex-shrink:0;"></div>`}
          <div>
            <h4>${esc(d.title)}</h4>
            <p>${esc(author)}</p>
            <p>${year ? year : ''} ${d.number_of_pages_median ? '· ' + d.number_of_pages_median + ' pp' : ''}</p>
          </div>
        </div>
      `;
    }).join('');

    resultsEl.querySelectorAll('[data-disc-idx]').forEach(card => {
      card.addEventListener('click', () => openDiscoverPreview(docs[Number(card.dataset.discIdx)]));
    });
  } catch {
    status.textContent = 'Could not reach Open Library. Check your connection and try again.';
  }
}

async function openDiscoverPreview(docData) {
  const coverUrl = docData.cover_i ? `https://covers.openlibrary.org/b/id/${docData.cover_i}-L.jpg` : '';
  const author = (docData.author_name && docData.author_name.join(', ')) || 'Unknown Author';
  const pages = docData.number_of_pages_median || 300;
  const subjects = (docData.subject || []).slice(0, 5);

  state.currentDiscoverBook = {
    title: docData.title || 'Untitled',
    author,
    totalPages: pages,
    coverUrl,
    genres: subjects.join(', '),
    description: ''
  };

  document.getElementById('discTitle').textContent = state.currentDiscoverBook.title;
  document.getElementById('discAuthor').textContent = author;
  document.getElementById('discDetails').textContent =
    `${docData.first_publish_year ? 'Published ' + docData.first_publish_year + ' · ' : ''}${pages} pages`;
  document.getElementById('discCover').src = coverUrl || '';
  document.getElementById('discCover').style.display = coverUrl ? 'block' : 'none';
  document.getElementById('discGenres').innerHTML = subjects.map(s => `<span class="badge">${esc(s)}</span>`).join('');
  document.getElementById('discSynopsis').textContent = 'Fetching synopsis...';

  openModal('discoverModal');

  if (docData.key) {
    try {
      const workRes = await fetch(`https://openlibrary.org${docData.key}.json`);
      const work = await workRes.json();
      let desc = '';
      if (typeof work.description === 'string') desc = work.description;
      else if (work.description && work.description.value) desc = work.description.value;

      if (!subjects.length && Array.isArray(work.subjects)) {
        const workGenres = work.subjects.slice(0, 5);
        state.currentDiscoverBook.genres = workGenres.join(', ');
        document.getElementById('discGenres').innerHTML = workGenres.map(s => `<span class="badge">${esc(s)}</span>`).join('');
      }
      state.currentDiscoverBook.description = desc || 'No synopsis available for this edition.';
      document.getElementById('discSynopsis').textContent = state.currentDiscoverBook.description;
    } catch {
      document.getElementById('discSynopsis').textContent = 'No synopsis available for this edition.';
    }
  } else {
    document.getElementById('discSynopsis').textContent = 'No synopsis available for this edition.';
  }
}

async function addDiscoverBook(status) {
  const src = state.currentDiscoverBook;
  if (!src) return;

  const book = {
    id: uid(),
    createdAt: Date.now(),
    shelfOrder: nextShelfOrder(),
    title: src.title,
    author: src.author,
    status,
    spineColor: randomSpineColor(),
    currentPage: status === 'finished' ? src.totalPages : 0,
    totalPages: src.totalPages,
    rating: 0,
    dateFinished: status === 'finished' ? new Date().toISOString().slice(0, 10) : '',
    isReread: false,
    readCount: 1,
    genres: src.genres,
    possession: 'with-me',
    loanPerson: '',
    loanDate: '',
    description: src.description,
    notes: '',
    coverUrl: src.coverUrl,
    coverChecked: true,
    spineData: ''
  };

  closeModal('discoverModal');
  await saveBookRecord(book);
  openBookModal(book.id);
}

/* ==================== LEDGER, LOANS & BACKUP ==================== */
function renderStatsView() {
  const finished = state.books.filter(b => b.status === 'finished');
  const reading = state.books.filter(b => b.status === 'reading');
  const tbr = state.books.filter(b => b.status === 'tbr');
  const rereads = state.books.filter(b => b.isReread || Number(b.readCount) > 1);
  const rated = state.books.filter(b => Number(b.rating) > 0);
  const avgRating = rated.length
    ? (rated.reduce((sum, b) => sum + Number(b.rating), 0) / rated.length).toFixed(2)
    : '—';
  const totalPagesAll = finished.reduce((sum, b) => sum + (Number(b.totalPages) || 0), 0);

  document.getElementById('statsBreakdown').innerHTML = `
    <div class="stat-row"><span>Total Volumes</span><strong>${state.books.length}</strong></div>
    <div class="stat-row"><span>Finished</span><strong>${finished.length}</strong></div>
    <div class="stat-row"><span>Currently Reading</span><strong>${reading.length}</strong></div>
    <div class="stat-row"><span>Want to Read</span><strong>${tbr.length}</strong></div>
    <div class="stat-row"><span>Re-reads</span><strong>${rereads.length}</strong></div>
    <div class="stat-row"><span>Average Rating</span><strong>${avgRating} ★</strong></div>
    <div class="stat-row"><span>All-Time Pages Finished</span><strong>${totalPagesAll.toLocaleString()}</strong></div>
  `;

  const loans = state.books.filter(b => b.possession === 'lent' || b.possession === 'borrowed');
  const loanList = document.getElementById('loanLedgerList');
  if (!loans.length) {
    loanList.innerHTML = `<p class="muted-copy sm" style="margin:0">All physical books are accounted for on your shelf.</p>`;
  } else {
    loanList.innerHTML = loans.map(b => `
      <div class="loan-item" data-open-book="${b.id}">
        <strong>${esc(b.title)}</strong><br/>
        <span style="color:var(--accent-bright)">${b.possession === 'lent' ? 'Lent to' : 'Borrowed from'}: ${esc(b.loanPerson || 'Unnamed')}</span>
        ${b.loanDate ? `<span style="color:var(--muted)"> · ${esc(b.loanDate)}</span>` : ''}
      </div>
    `).join('');
    loanList.querySelectorAll('[data-open-book]').forEach(el => {
      el.addEventListener('click', () => openBookModal(el.dataset.openBook));
    });
  }
}

function parseCSV(text) {
  const rows = [];
  let row = [], cur = '', inQuotes = false;
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (inQuotes) {
      if (ch === '"' && text[i + 1] === '"') { cur += '"'; i++; }
      else if (ch === '"') inQuotes = false;
      else cur += ch;
    } else {
      if (ch === '"') inQuotes = true;
      else if (ch === ',') { row.push(cur); cur = ''; }
      else if (ch === '\n' || ch === '\r') {
        if (ch === '\r' && text[i + 1] === '\n') i++;
        row.push(cur);
        if (row.some(cell => cell.trim() !== '')) rows.push(row);
        row = []; cur = '';
      } else cur += ch;
    }
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}

async function handleCsvImport(e) {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById('csvStatus');
  statusEl.textContent = 'Importing CSV...';

  try {
    const text = await file.text();
    const rows = parseCSV(text);
    if (rows.length < 2) { statusEl.textContent = 'CSV file appears to be empty.'; return; }

    const headers = rows[0].map(h => h.trim().toLowerCase());
    const idx = (names) => headers.findIndex(h => names.includes(h));

    const iTitle = idx(['title', 'book title']);
    const iAuthor = idx(['author', 'author l-f']);
    const iRating = idx(['my rating', 'rating']);
    const iPages = idx(['number of pages', 'pages']);
    const iShelf = idx(['exclusive shelf', 'status', 'shelf']);
    const iDate = idx(['date read', 'date finished']);
    const iReview = idx(['my review', 'review', 'notes']);
    const iReadCount = idx(['read count']);

    let imported = 0;
    const baseOrder = nextShelfOrder();
    for (let r = 1; r < rows.length; r++) {
      const cols = rows[r];
      const title = iTitle >= 0 ? (cols[iTitle] || '').trim() : '';
      if (!title) continue;

      const rawShelf = (iShelf >= 0 ? cols[iShelf] : '').toLowerCase();
      let status = 'finished';
      if (rawShelf.includes('to-read') || rawShelf.includes('want')) status = 'tbr';
      else if (rawShelf.includes('currently')) status = 'reading';
      else if (rawShelf.includes('dnf')) status = 'dnf';

      const readCount = iReadCount >= 0 ? Math.max(1, Number(cols[iReadCount]) || 1) : 1;
      let dateFinished = '';
      if (iDate >= 0 && cols[iDate]) {
        const cleaned = cols[iDate].trim().replace(/\//g, '-');
        if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) dateFinished = cleaned;
      }

      const book = {
        id: uid(),
        createdAt: Date.now() + r,
        shelfOrder: baseOrder + r * 10,
        title,
        author: iAuthor >= 0 ? (cols[iAuthor] || 'Unknown').trim() : 'Unknown',
        status,
        spineColor: randomSpineColor(),
        currentPage: status === 'finished' ? (Number(cols[iPages]) || 0) : 0,
        totalPages: iPages >= 0 ? (Number(cols[iPages]) || 300) : 300,
        rating: iRating >= 0 ? (Number(cols[iRating]) || 0) : 0,
        dateFinished,
        isReread: readCount > 1,
        readCount,
        genres: '',
        possession: 'with-me',
        loanPerson: '',
        loanDate: '',
        description: '',
        notes: iReview >= 0 ? (cols[iReview] || '').trim() : '',
        coverUrl: '',
        coverChecked: false,
        spineData: ''
      };

      await saveBookRecord(book);
      imported++;
    }
    statusEl.textContent = `Imported ${imported} books into your library.`;
    backfillMissingCovers();
  } catch {
    statusEl.textContent = 'Could not read CSV file.';
  }
  e.target.value = '';
}

function handleJsonExport() {
  const payload = {
    exportedAt: new Date().toISOString(),
    settings: state.settings,
    books: state.books,
    decorations: state.decorations
  };
  const blob = new Blob([JSON.stringify(payload)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = `athenaeum-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(a.href);
}

function parseCsvRating(raw = '') {
  const s = String(raw).trim();
  if (!s) return 0;
  if (s.includes('★') || s.includes('⭐')) {
    const filled = (s.match(/[★⭐]/g) || []).length;
    const half = s.includes('½') ? 0.5 : 0;
    return Math.min(5, filled + half);
  }
  const num = parseFloat(s);
  return Number.isFinite(num) ? Math.max(0, Math.min(5, num)) : 0;
}

function defaultStatusFromFilename(filename = '') {
  const name = filename.toLowerCase();
  if (name.includes('tbr') || name.includes('to read') || name.includes('want')) return 'tbr';
  if (name.includes('dnf')) return 'dnf';
  if (name.includes('currently') || (name.includes('reading') && !name.includes('done') && !name.includes('finished'))) {
    return 'reading';
  }
  return 'finished';
}

async function handleCsvImport(e) {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById('csvStatus');
  statusEl.textContent = 'Reading CSV...';

  try {
    const text = await file.text();
    const rows = parseCSV(text);
    if (rows.length < 2) { statusEl.textContent = 'CSV file appears to be empty.'; return; }

    // Find the actual header row (skips leading blank rows from Google Sheets)
    let headerRowIdx = -1;
    for (let r = 0; r < Math.min(10, rows.length); r++) {
      const cells = rows[r].map(c => c.trim().toLowerCase());
      if (cells.some(c => c.includes('title') || c === 'book' || c === 'book title')) {
        headerRowIdx = r;
        break;
      }
    }
    if (headerRowIdx < 0) {
      statusEl.textContent = 'Could not find a Title column in this CSV.';
      return;
    }

    const headers = rows[headerRowIdx].map(h => h.trim().toLowerCase());
    const idx = (exactNames, partial) => {
      const exact = headers.findIndex(h => exactNames.includes(h));
      if (exact >= 0) return exact;
      return partial ? headers.findIndex(h => h.includes(partial)) : -1;
    };

    const iTitle = idx(['title', 'book title', 'title of book/piece', 'book'], 'title');
    const iAuthor = idx(['author', 'author l-f', 'writer'], 'author');
    const iRating = idx(['my rating', 'rating', 'stars'], 'rating');
    const iPages = idx(['number of pages', 'pages', 'page count'], 'page');
    const iShelf = idx(['exclusive shelf', 'status', 'shelf'], 'status');
    const iDate = idx(['date read', 'date finished', 'finished']);
    const iReview = idx(['my review', 'review', 'notes', 'feedback', 'comments'], 'feedback');
    const iReadCount = idx(['read count']);

    const fallbackStatus = defaultStatusFromFilename(file.name);
    const existingTitles = new Set(state.books.map(b => normalizeTitle(b.title)));

    let imported = 0;
    let skipped = 0;
    const baseOrder = nextShelfOrder();
    const dataRows = rows.slice(headerRowIdx + 1);

    statusEl.textContent = 'Importing books...';

    for (let r = 0; r < dataRows.length; r++) {
      const cols = dataRows[r];
      const title = iTitle >= 0 ? (cols[iTitle] || '').trim() : '';
      if (!title) continue;

      const normTitle = normalizeTitle(title);
      if (existingTitles.has(normTitle)) {
        skipped++;
        continue;
      }
      existingTitles.add(normTitle);

      const rawShelf = (iShelf >= 0 ? (cols[iShelf] || '') : '').toLowerCase();
      let status = fallbackStatus;
      if (rawShelf) {
        if (rawShelf.includes('to-read') || rawShelf.includes('want') || rawShelf.includes('tbr')) status = 'tbr';
        else if (rawShelf.includes('currently') || rawShelf.includes('reading')) status = 'reading';
        else if (rawShelf.includes('dnf')) status = 'dnf';
        else status = 'finished';
      }

      const readCount = iReadCount >= 0 ? Math.max(1, Number(cols[iReadCount]) || 1) : 1;
      let dateFinished = '';
      if (iDate >= 0 && cols[iDate]) {
        const cleaned = cols[iDate].trim().replace(/\//g, '-');
        if (/^\d{4}-\d{2}-\d{2}$/.test(cleaned)) dateFinished = cleaned;
      }

      const totalPages = iPages >= 0 ? (Number(cols[iPages]) || 300) : 300;

      const book = {
        id: uid(),
        createdAt: Date.now() + r,
        shelfOrder: baseOrder + r * 10,
        title,
        author: iAuthor >= 0 ? ((cols[iAuthor] || '').trim() || 'Unknown') : 'Unknown',
        status,
        spineColor: randomSpineColor(),
        currentPage: status === 'finished' ? totalPages : 0,
        totalPages,
        rating: iRating >= 0 ? parseCsvRating(cols[iRating]) : 0,
        dateFinished,
        isReread: readCount > 1,
        readCount,
        genres: '',
        possession: 'with-me',
        loanPerson: '',
        loanDate: '',
        description: '',
        notes: iReview >= 0 ? (cols[iReview] || '').trim() : '',
        coverUrl: '',
        coverChecked: false,
        spineData: ''
      };

      await saveBookRecord(book);
      imported++;
      if (imported % 15 === 0) {
        statusEl.textContent = `Importing... (${imported} added)`;
      }
    }

    statusEl.textContent = skipped
      ? `Imported ${imported} books (${skipped} already in your library were skipped).`
      : `Imported ${imported} books into your library.`;
    backfillMissingCovers();
  } catch (err) {
    statusEl.textContent = 'Could not read CSV file: ' + err.message;
  }
  e.target.value = '';
}
init();
