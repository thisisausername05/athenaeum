/* =========================================================
   THE ATHENAEUM — Personal Dark Academia Book Tracker (v2.0)
   With Real-Time Firebase Cloud Sync (Phone + PC)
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

const SPINE_PALETTE = [
  '#4a2525', '#2a3d34', '#2c3347', '#543b24',
  '#3e2738', '#4f3a2c', '#23332e', '#5e2c26'
];

// Cozy Dark Academia SVG Shelf Decorations
const DECOR_CATALOG = {
  candle: {
    name: 'Wax Candle',
    width: 46,
    svg: `<svg width="46" height="104" viewBox="0 0 46 104" fill="none">
      <ellipse cx="23" cy="99" rx="18" ry="4" fill="#8b6935"/>
      <rect x="14" y="42" width="18" height="55" rx="3" fill="#e8dcc4"/>
      <path d="M14 48 Q19 56 23 49 Q27 57 32 47" stroke="#d4c4a4" stroke-width="3" fill="none"/>
      <line x1="23" y1="36" x2="23" y2="42" stroke="#2b1e16" stroke-width="2"/>
      <g class="candle-flame">
        <path d="M23 14 C28 24 29 33 23 36 C17 33 18 24 23 14Z" fill="#f5a623"/>
        <path d="M23 22 C25.5 27 26 32 23 34 C20 32 20.5 27 23 22Z" fill="#fff3c4"/>
      </g>
    </svg>`
  },
  ivy: {
    name: 'Potted Ivy',
    width: 68,
    svg: `<svg width="68" height="118" viewBox="0 0 68 118" fill="none">
      <path d="M18 76 L24 114 L44 114 L50 76 Z" fill="#8c4f33"/>
      <rect x="14" y="70" width="40" height="9" rx="3" fill="#a45f3e"/>
      <path d="M34 70 C30 50 18 42 12 24" stroke="#365942" stroke-width="2.5" fill="none"/>
      <path d="M34 70 C38 48 48 38 56 22" stroke="#365942" stroke-width="2.5" fill="none"/>
      <path d="M34 70 C32 54 34 34 34 16" stroke="#2b4a36" stroke-width="2.5" fill="none"/>
      <ellipse cx="15" cy="36" rx="9" ry="6" transform="rotate(-30 15 36)" fill="#497a58"/>
      <ellipse cx="22" cy="52" rx="9" ry="6" transform="rotate(-20 22 52)" fill="#3b6649"/>
      <ellipse cx="52" cy="34" rx="9" ry="6" transform="rotate(30 52 34)" fill="#497a58"/>
      <ellipse cx="45" cy="52" rx="9" ry="6" transform="rotate(20 45 52)" fill="#3b6649"/>
      <ellipse cx="34" cy="20" rx="8" ry="10" fill="#528762"/>
      <ellipse cx="12" cy="22" rx="7" ry="5" transform="rotate(-40 12 22)" fill="#528762"/>
      <ellipse cx="56" cy="22" rx="7" ry="5" transform="rotate(40 56 22)" fill="#528762"/>
    </svg>`
  },
  teacups: {
    name: 'Stacked Teacups',
    width: 62,
    svg: `<svg width="62" height="82" viewBox="0 0 62 82" fill="none">
      <ellipse cx="31" cy="77" rx="26" ry="4" fill="#d8cbb8"/>
      <path d="M13 54 H49 L44 75 H18 Z" fill="#efe4d2"/>
      <path d="M48 58 C55 58 55 70 46 70" stroke="#c8a25a" stroke-width="3" fill="none"/>
      <rect x="14" y="57" width="34" height="3" fill="#c8a25a"/>
      <ellipse cx="31" cy="52" rx="22" ry="3.5" fill="#d8cbb8"/>
      <path d="M17 32 H45 L41 50 H21 Z" fill="#e5d7c1"/>
      <path d="M44 35 C50 35 50 45 43 45" stroke="#c8a25a" stroke-width="2.5" fill="none"/>
      <rect x="18" y="35" width="26" height="2.5" fill="#7a2e2e"/>
    </svg>`
  },
  hourglass: {
    name: 'Antique Hourglass',
    width: 54,
    svg: `<svg width="54" height="114" viewBox="0 0 54 114" fill="none">
      <rect x="7" y="14" width="40" height="7" rx="2" fill="#b89048"/>
      <rect x="7" y="102" width="40" height="7" rx="2" fill="#b89048"/>
      <line x1="12" y1="21" x2="12" y2="102" stroke="#8a6830" stroke-width="2.5"/>
      <line x1="42" y1="21" x2="42" y2="102" stroke="#8a6830" stroke-width="2.5"/>
      <path d="M15 21 H39 C39 46 28 54 27 61 C26 54 15 46 15 21 Z" fill="rgba(235,240,245,0.16)" stroke="#c8a25a" stroke-width="1.5"/>
      <path d="M15 102 H39 C39 77 28 69 27 62 C26 69 15 77 15 102 Z" fill="rgba(235,240,245,0.16)" stroke="#c8a25a" stroke-width="1.5"/>
      <path d="M19 37 H35 C33 48 28 54 27 59 C26 54 21 48 19 37 Z" fill="#d9b97e"/>
      <path d="M17 100 H37 L27 83 Z" fill="#d9b97e"/>
    </svg>`
  },
  globe: {
    name: 'Vintage Globe',
    width: 72,
    svg: `<svg width="72" height="116" viewBox="0 0 72 116" fill="none">
      <ellipse cx="36" cy="110" rx="18" ry="4" fill="#6b4423"/>
      <rect x="33" y="88" width="6" height="21" fill="#8b6935"/>
      <path d="M22 22 A30 30 0 1 1 22 82" stroke="#c8a25a" stroke-width="3" fill="none"/>
      <circle cx="36" cy="52" r="24" fill="#3a5248" stroke="#c8a25a" stroke-width="1.5"/>
      <path d="M22 44 Q32 36 42 46 Q48 54 38 64 Q26 62 22 44Z" fill="#c7ad78" opacity="0.85"/>
      <path d="M44 36 Q52 40 54 50 Q48 52 44 44Z" fill="#c7ad78" opacity="0.75"/>
    </svg>`
  },
  bookend: {
    name: 'Brass Bookend',
    width: 44,
    svg: `<svg width="44" height="110" viewBox="0 0 44 110" fill="none">
      <rect x="4" y="98" width="36" height="8" rx="2" fill="#9c7838"/>
      <path d="M10 98 V28 C10 18 32 18 32 36 V98 Z" fill="#c8a25a"/>
      <circle cx="21" cy="48" r="7" fill="#472c1d"/>
      <rect x="14" y="66" width="14" height="24" rx="2" fill="#8b6935"/>
    </svg>`
  },
  quill: {
    name: 'Inkwell & Quill',
    width: 58,
    svg: `<svg width="58" height="106" viewBox="0 0 58 106" fill="none">
      <rect x="14" y="76" width="24" height="26" rx="4" fill="#232026" stroke="#8a6830" stroke-width="1.5"/>
      <rect x="19" y="68" width="14" height="8" rx="2" fill="#c8a25a"/>
      <path d="M26 70 C30 48 42 26 52 12 C40 16 28 32 24 54" fill="#efe4d2"/>
      <line x1="25" y1="72" x2="50" y2="14" stroke="#b89b6a" stroke-width="1.8"/>
    </svg>`
  }
};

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
  authMode: 'signin', // 'signin' or 'signup'
  unsubs: [],
  books: [],
  decorations: [],
  settings: { yearlyGoal: 24 },
  arrangeMode: false,
  currentDiscoverBook: null,
  crop: {
    img: null,
    rotation: 0,
    corners: defaultCropCorners(),
    dragMode: null,
    startPt: null,
    startCorners: null
  }
};

/* ==================== LOCAL INDEXEDDB STORAGE ==================== */
let db = null;

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const database = e.target.result;
      if (!database.objectStoreNames.contains('books')) {
        database.createObjectStore('books', { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains('decorations')) {
        database.createObjectStore('decorations', { keyPath: 'id' });
      }
      if (!database.objectStoreNames.contains('settings')) {
        database.createObjectStore('settings', { keyPath: 'key' });
      }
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

/* ==================== UNIFIED CLOUD / LOCAL STORAGE LAYER ==================== */
async function saveBookRecord(book) {
  if (state.user) {
    await setDoc(doc(fsDb, 'users', state.user.uid, 'books', book.id), book);
  } else {
    await dbPut('books', book);
    const exists = state.books.some(b => b.id === book.id);
    state.books = exists
      ? state.books.map(b => (b.id === book.id ? book : b))
      : [...state.books, book];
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
    state.decorations = exists
      ? state.decorations.map(d => (d.id === decor.id ? decor : d))
      : [...state.decorations, decor];
    renderBookshelf();
  }
}

async function deleteDecorRecord(id) {
  if (state.user) {
    await deleteDoc(doc(fsDb, 'users', state.user.uid, 'decorations', id));
  } else {
    await dbDelete('decorations', id);
    state.decorations = state.decorations.filter(d => d.id !== id);
    renderBookshelf();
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

/* ==================== FIREBASE AUTH & LIVE SYNC ==================== */
function clearCloudListeners() {
  state.unsubs.forEach(u => u());
  state.unsubs = [];
}

function startCloudSync(user) {
  clearCloudListeners();
  const uidStr = user.uid;

  const unsubBooks = onSnapshot(
    collection(fsDb, 'users', uidStr, 'books'),
    (snap) => {
      state.books = snap.docs.map(d => d.data());
      renderAll();
    },
    (err) => console.error('Books sync error:', err)
  );

  const unsubDecors = onSnapshot(
    collection(fsDb, 'users', uidStr, 'decorations'),
    (snap) => {
      state.decorations = snap.docs.map(d => d.data());
      renderBookshelf();
    },
    (err) => console.error('Decorations sync error:', err)
  );

  const unsubSettings = onSnapshot(
    doc(fsDb, 'users', uidStr, 'meta', 'settings'),
    (snap) => {
      if (snap.exists() && snap.data().yearlyGoal) {
        state.settings.yearlyGoal = Number(snap.data().yearlyGoal) || 24;
        renderGoalRibbon();
      }
    },
    (err) => console.error('Settings sync error:', err)
  );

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
}

async function checkLocalMigrationBanner() {
  const localBooks = await dbGetAll('books');
  const localDecors = await dbGetAll('decorations');
  const box = document.getElementById('localMigrateBox');
  const countEl = document.getElementById('localMigrateCount');

  if (localBooks.length > 0 || localDecors.length > 0) {
    countEl.textContent = `${localBooks.length} book(s) and ${localDecors.length} decoration(s)`;
    box.classList.remove('hidden');
  } else {
    box.classList.add('hidden');
  }
}

async function handleMigrateLocalToCloud() {
  if (!state.user) return;
  const statusEl = document.getElementById('migrateStatus');
  statusEl.textContent = 'Uploading local items to your cloud library...';

  try {
    const localBooks = await dbGetAll('books');
    const localDecors = await dbGetAll('decorations');

    for (const b of localBooks) {
      await setDoc(doc(fsDb, 'users', state.user.uid, 'books', b.id), b);
    }
    for (const d of localDecors) {
      await setDoc(doc(fsDb, 'users', state.user.uid, 'decorations', d.id), d);
    }

    await dbClear('books');
    await dbClear('decorations');
    document.getElementById('localMigrateBox').classList.add('hidden');
    statusEl.textContent = `Uploaded ${localBooks.length} book(s) and ${localDecors.length} decoration(s) to the cloud!`;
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
    label.textContent = 'Cloud Synced';
    signedOutView.classList.add('hidden');
    signedInView.classList.remove('hidden');
    document.getElementById('authUserEmail').textContent = state.user.email;
    checkLocalMigrationBanner();
  } else {
    dot.className = 'sync-dot offline';
    label.textContent = 'Sign In to Sync';
    signedOutView.classList.remove('hidden');
    signedInView.classList.add('hidden');
  }
}

function friendlyAuthError(code) {
  if (code === 'auth/email-already-in-use') return 'An account with this email already exists. Try switching to Sign In.';
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password.';
  }
  if (code === 'auth/weak-password') return 'Password must be at least 6 characters.';
  if (code === 'auth/invalid-email') return 'Please enter a valid email address.';
  if (code === 'auth/operation-not-allowed') return 'Email/Password sign-in is not enabled in Firebase Authentication yet.';
  return 'Authentication error (' + code + ').';
}

/* ==================== HELPERS ==================== */
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function esc(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function randomSpineColor() {
  return SPINE_PALETTE[Math.floor(Math.random() * SPINE_PALETTE.length)];
}

function formatStarsText(rating) {
  const r = Number(rating) || 0;
  if (!r) return 'Unrated';
  const full = Math.floor(r);
  const half = r % 1 >= 0.5 ? '½' : '';
  return '★'.repeat(full) + half + ` (${r.toFixed(1)})`;
}

function nextShelfOrder() {
  const all = [...state.books, ...state.decorations];
  if (!all.length) return 100;
  return Math.max(...all.map(i => i.shelfOrder || 0)) + 10;
}

/* ==================== INITIALIZATION ==================== */
async function init() {
  await openDB();
  bindEvents();
  buildStarPicker();
  buildDecorPicker();

  onAuthStateChanged(auth, async (user) => {
    state.user = user || null;
    updateAuthUI();
    if (user) {
      startCloudSync(user);
    } else {
      clearCloudListeners();
      await loadLocalData();
    }
  });
}

function renderAll() {
  renderGoalRibbon();
  renderCurrentlyReading();
  renderBookshelf();
  renderCatalogue();
  renderStatsView();
}

/* ==================== NAVIGATION & EVENTS ==================== */
function bindEvents() {
  // Navigation tabs
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
      document.querySelectorAll('.view').forEach(v => v.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(`view-${btn.dataset.view}`).classList.add('active');
    });
  });

  // Modal close handlers
  document.querySelectorAll('[data-close]').forEach(el => {
    el.addEventListener('click', () => closeModal(el.dataset.close));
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
      if (state.authMode === 'signup') {
        await createUserWithEmailAndPassword(auth, email, pass);
      } else {
        await signInWithEmailAndPassword(auth, email, pass);
      }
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

  // Add Manual Book
  document.getElementById('btnAddManual').addEventListener('click', () => openBookModal(null));

  // Edit Yearly Goal
  document.getElementById('btnEditGoal').addEventListener('click', async () => {
    const val = prompt(`Set your ${CURRENT_YEAR} reading goal (number of books):`, state.settings.yearlyGoal);
    const num = parseInt(val, 10);
    if (num > 0) await saveYearlyGoal(num);
  });

  // Bookshelf Toolbar
  document.getElementById('shelfFilterSelect').addEventListener('change', renderBookshelf);
  document.getElementById('btnAddDecor').addEventListener('click', () => openModal('decorModal'));
  document.getElementById('btnArrangeMode').addEventListener('click', () => {
    state.arrangeMode = !state.arrangeMode;
    document.getElementById('btnArrangeMode').classList.toggle('active-toggle', state.arrangeMode);
    document.getElementById('arrangeHint').classList.toggle('hidden', !state.arrangeMode);
    renderBookshelf();
  });

  // Catalogue Filters
  ['catSearch', 'catStatusFilter', 'catPossessionFilter', 'catSort'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderCatalogue);
    document.getElementById(id).addEventListener('change', renderCatalogue);
  });

  // Book Form Submit & Delete
  document.getElementById('bookForm').addEventListener('submit', handleBookSave);
  document.getElementById('btnDeleteBook').addEventListener('click', handleBookDelete);

  // Possession & Re-read
  document.getElementById('bookPossession').addEventListener('change', updatePossessionFields);
  document.getElementById('bookIsReread').addEventListener('change', (e) => {
    const countInput = document.getElementById('bookReadCount');
    if (e.target.checked && Number(countInput.value) < 2) countInput.value = 2;
    if (!e.target.checked) countInput.value = 1;
  });

  // Clear rating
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

  // Discover Search
  document.getElementById('discoverForm').addEventListener('submit', handleDiscoverSearch);
  document.querySelectorAll('[data-add-status]').forEach(btn => {
    btn.addEventListener('click', () => addDiscoverBook(btn.dataset.addStatus));
  });

  // Import / Export
  document.getElementById('csvImportInput').addEventListener('change', handleCsvImport);
  document.getElementById('btnExportJson').addEventListener('click', handleJsonExport);
  document.getElementById('jsonImportInput').addEventListener('change', handleJsonImport);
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

/* ==================== GOAL RIBBON & CURRENTLY READING ==================== */
function getYearlyStats() {
  let booksThisYear = 0;
  let pagesThisYear = 0;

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
  const pct = Math.min(100, Math.round((booksThisYear / goal) * 100));

  document.getElementById('goalYearLabel').textContent = `${CURRENT_YEAR} Reading Challenge`;
  document.getElementById('goalBarFill').style.width = `${pct}%`;
  document.getElementById('metricBooksYear').textContent = `${booksThisYear} / ${goal}`;
  document.getElementById('metricPagesYear').textContent = pagesThisYear.toLocaleString();
  document.getElementById('metricTotalBooks').textContent = state.books.length;
}

function renderCurrentlyReading() {
  const reading = state.books.filter(b => b.status === 'reading');
  const section = document.getElementById('currentlyReadingSection');
  const list = document.getElementById('currentlyReadingList');

  if (!reading.length) {
    section.classList.add('hidden');
    return;
  }

  section.classList.remove('hidden');
  list.innerHTML = reading.map(b => {
    const total = Math.max(1, Number(b.totalPages) || 1);
    const cur = Math.min(total, Number(b.currentPage) || 0);
    const pct = Math.round((cur / total) * 100);
    const thumb = b.coverUrl
      ? `<img class="reading-thumb" src="${esc(b.coverUrl)}" alt="" data-open-book="${b.id}" />`
      : `<div class="reading-thumb" style="background:${esc(b.spineColor || '#4a2525')}" data-open-book="${b.id}"></div>`;

    return `
      <div class="reading-card">
        ${thumb}
        <div class="reading-body">
          <div class="reading-title" data-open-book="${b.id}">${esc(b.title)}</div>
          <div class="reading-meta">${esc(b.author)} · ${pct}% (${cur} / ${total} pp)</div>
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

/* ==================== VISUAL BOOKSHELF ==================== */
function renderBookshelf() {
  const bookcase = document.getElementById('bookcase');
  const filter = document.getElementById('shelfFilterSelect').value;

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
          <div class="shelf-empty-note">Your shelf awaits its first volume. Click "+ Add Book" or search in Discover to begin.</div>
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
        const def = DECOR_CATALOG[entry.item.type] || DECOR_CATALOG.candle;
        return `
          <div class="decor-slot">
            ${arrangeHtml}
            <div class="decor-item" title="${esc(def.name)}">${def.svg}</div>
          </div>
        `;
      }

      const b = entry.item;
      const pages = Number(b.totalPages) || 280;
      const hash = (b.title || '').length * 13 + (pages % 29);
      const height = 175 + (hash % 32);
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
               style="width:${width}px; height:${height}px; background:${esc(b.spineColor || '#4a2525')};">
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

/* ==================== DECORATIONS PICKER ==================== */
function buildDecorPicker() {
  const grid = document.getElementById('decorPickerGrid');
  grid.innerHTML = Object.entries(DECOR_CATALOG).map(([key, def]) => `
    <button type="button" class="decor-choice" data-pick-decor="${key}">
      <div>${def.svg}</div>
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

/* ==================== CATALOGUE VIEW ==================== */
function renderCatalogue() {
  const grid = document.getElementById('catalogueGrid');
  const q = document.getElementById('catSearch').value.trim().toLowerCase();
  const statusF = document.getElementById('catStatusFilter').value;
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
    grid.innerHTML = `<p class="shelf-empty-note">No books match your current filter.</p>`;
    return;
  }

  const statusLabels = { tbr: 'Want to Read', reading: 'Reading', finished: 'Finished', dnf: 'DNF' };

  grid.innerHTML = list.map(b => {
    const coverHtml = b.coverUrl
      ? `<img class="card-cover" src="${esc(b.coverUrl)}" alt="" />`
      : `<div class="card-cover" style="background:${esc(b.spineColor || '#4a2525')}">${esc(b.title)}</div>`;

    let loanBadge = '';
    if (b.possession === 'lent') {
      loanBadge = `<span class="badge badge-loan">Lent${b.loanPerson ? ': ' + esc(b.loanPerson) : ''}</span>`;
    } else if (b.possession === 'borrowed') {
      loanBadge = `<span class="badge badge-loan">Borrowed${b.loanPerson ? ': ' + esc(b.loanPerson) : ''}</span>`;
    }

    const rereadBadge = (b.isReread || Number(b.readCount) > 1)
      ? `<span class="badge badge-reread">Re-read (${b.readCount || 2}×)</span>` : '';

    return `
      <article class="book-card" data-open-book="${b.id}">
        ${coverHtml}
        <div class="card-body">
          <h3 class="card-title">${esc(b.title)}</h3>
          <p class="card-author">${esc(b.author)}</p>
          <div class="card-stars">${formatStarsText(b.rating)}</div>
          <div class="badge-row">
            <span class="badge badge-${b.status}">${statusLabels[b.status] || b.status}</span>
            ${rereadBadge}
            ${loanBadge}
          </div>
        </div>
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
            <stop offset="50%" stop-color="#e2c282" />
            <stop offset="50%" stop-color="#3a2f28" />
          </linearGradient>
        </defs>
        <path class="star-path" d="M12 2l3.09 6.26L22 9.27l-5 4.87L18.18 22 12 18.56 5.82 22 7 14.14 2 9.27l6.91-1.01L12 2z" fill="#3a2f28" />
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
    if (num >= idx) {
      path.setAttribute('fill', '#e2c282');
    } else if (num >= idx - 0.5) {
      path.setAttribute('fill', `url(#halfGrad-${idx})`);
    } else {
      path.setAttribute('fill', '#3a2f28');
    }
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
  document.getElementById('bookModalTitle').textContent = book ? 'Edit Volume' : 'Add New Volume';
  document.getElementById('btnDeleteBook').classList.toggle('hidden', !book);

  document.getElementById('bookId').value = book ? book.id : '';
  document.getElementById('bookTitle').value = book ? book.title : '';
  document.getElementById('bookAuthor').value = book ? book.author : '';
  document.getElementById('bookStatus').value = book ? book.status : 'tbr';
  document.getElementById('bookSpineColor').value = book ? (book.spineColor || '#4a2525') : randomSpineColor();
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

  const book = {
    id: existing ? existing.id : uid(),
    createdAt: existing ? existing.createdAt : Date.now(),
    shelfOrder: existing ? existing.shelfOrder : nextShelfOrder(),
    title: document.getElementById('bookTitle').value.trim(),
    author: document.getElementById('bookAuthor').value.trim(),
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
    coverUrl: document.getElementById('bookCoverUrl').value,
    spineData: document.getElementById('bookSpineData').value
  };

  closeModal('bookModal');
  await saveBookRecord(book);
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
  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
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
  ctx.strokeStyle = 'rgba(226, 194, 130, 0.35)';
  ctx.lineWidth = 1.2 * sf;
  ctx.setLineDash([5 * sf, 5 * sf]);
  ctx.beginPath();
  ctx.moveTo(midTop.x, midTop.y);
  ctx.lineTo(midBot.x, midBot.y);
  ctx.moveTo(midLeft.x, midLeft.y);
  ctx.lineTo(midRight.x, midRight.y);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = '#e2c282';
  ctx.lineWidth = 2.6 * sf;
  ctx.beginPath();
  ctx.moveTo(ordered[0].x, ordered[0].y);
  for (let i = 1; i < 4; i++) ctx.lineTo(ordered[i].x, ordered[i].y);
  ctx.closePath();
  ctx.stroke();

  const keys = ['tl', 'tr', 'br', 'bl'];
  const nodeRadius = 9.5 * sf;
  keys.forEach(key => {
    const p = pts[key];
    const active = state.crop.dragMode === key;
    ctx.beginPath();
    ctx.arc(p.x, p.y, active ? nodeRadius * 1.25 : nodeRadius, 0, Math.PI * 2);
    ctx.fillStyle = active ? '#fff3c4' : '#e2c282';
    ctx.fill();
    ctx.lineWidth = 2.8 * sf;
    ctx.strokeStyle = '#14110f';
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

  let closest = null;
  let minDist = hitRadius;
  for (const key of ['tl', 'tr', 'br', 'bl']) {
    const d = Math.hypot(px - pts[key].x, py - pts[key].y);
    if (d <= minDist) {
      minDist = d;
      closest = key;
    }
  }
  if (closest) return closest;

  if (pointInPolygon(px, py, [pts.tl, pts.tr, pts.br, pts.bl])) {
    return 'move';
  }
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
    return {
      pctX, pctY,
      px: (pctX / 100) * canvas.width,
      py: (pctY / 100) * canvas.height
    };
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
    state.crop.startCorners = {
      tl: { ...c.tl }, tr: { ...c.tr }, br: { ...c.br }, bl: { ...c.bl }
    };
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
  const srcW = off.width;
  const srcH = off.height;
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
  out.width = targetW;
  out.height = targetH;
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

/* ==================== DISCOVER (OPEN LIBRARY API) ==================== */
async function handleDiscoverSearch(e) {
  e.preventDefault();
  const query = document.getElementById('discoverInput').value.trim();
  if (!query) return;

  const status = document.getElementById('discoverStatus');
  const resultsEl = document.getElementById('discoverResults');
  status.textContent = 'Searching Open Library archives...';
  resultsEl.innerHTML = '';

  try {
    const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=18`);
    const data = await res.json();
    const docs = data.docs || [];

    if (!docs.length) {
      status.textContent = 'No books found. Try a different title, author, or ISBN.';
      return;
    }

    status.textContent = `Found ${docs.length} results — click any book to inspect its synopsis & genres.`;
    resultsEl.innerHTML = docs.map((d, i) => {
      const cover = d.cover_i
        ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg`
        : '';
      const author = (d.author_name && d.author_name[0]) || 'Unknown Author';
      const year = d.first_publish_year || '';
      return `
        <div class="disc-card" data-disc-idx="${i}">
          ${cover ? `<img src="${cover}" alt="" loading="lazy" />` : `<div style="width:58px;height:86px;background:#3a2820;border-radius:4px;flex-shrink:0;"></div>`}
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
  } catch (err) {
    status.textContent = 'Could not reach Open Library. Please check your internet connection and try again.';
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
  document.getElementById('discSynopsis').textContent = 'Fetching synopsis from the archives...';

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
    spineData: ''
  };

  closeModal('discoverModal');
  await saveBookRecord(book);
  openBookModal(book.id);
}

/* ==================== STATS, LOANS & BACKUP ==================== */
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
    <div class="stat-row"><span>Total Books in Catalogue</span><strong>${state.books.length}</strong></div>
    <div class="stat-row"><span>Finished</span><strong>${finished.length}</strong></div>
    <div class="stat-row"><span>Currently Reading</span><strong>${reading.length}</strong></div>
    <div class="stat-row"><span>Want to Read (TBR)</span><strong>${tbr.length}</strong></div>
    <div class="stat-row"><span>Re-read Favorites</span><strong>${rereads.length}</strong></div>
    <div class="stat-row"><span>Average Rating</span><strong>${avgRating} ★</strong></div>
    <div class="stat-row"><span>All-Time Pages Finished</span><strong>${totalPagesAll.toLocaleString()}</strong></div>
  `;

  const loans = state.books.filter(b => b.possession === 'lent' || b.possession === 'borrowed');
  const loanList = document.getElementById('loanLedgerList');
  if (!loans.length) {
    loanList.innerHTML = `<p class="panel-sub">All physical books are accounted for on your shelf.</p>`;
  } else {
    loanList.innerHTML = loans.map(b => `
      <div class="loan-item" data-open-book="${b.id}">
        <strong>${esc(b.title)}</strong><br/>
        <span style="color:#f0c27b">${b.possession === 'lent' ? 'Lent to' : 'Borrowed from'}: ${esc(b.loanPerson || 'Unnamed')}</span>
        ${b.loanDate ? `<span style="color:#a69888"> · ${esc(b.loanDate)}</span>` : ''}
      </div>
    `).join('');
    loanList.querySelectorAll('[data-open-book]').forEach(el => {
      el.addEventListener('click', () => openBookModal(el.dataset.openBook));
    });
  }
}

// Goodreads / Generic CSV Import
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
        spineData: ''
      };

      await saveBookRecord(book);
      imported++;
    }

    statusEl.textContent = `Imported ${imported} books into your library!`;
  } catch (err) {
    statusEl.textContent = 'Could not read CSV file. Please make sure it is a valid CSV.';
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

async function handleJsonImport(e) {
  const file = e.target.files[0];
  if (!file) return;
  const statusEl = document.getElementById('backupStatus');
  statusEl.textContent = 'Restoring backup...';
  try {
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.books)) throw new Error('Invalid backup');

    for (const b of data.books) await saveBookRecord(b);
    for (const d of (data.decorations || [])) await saveDecorRecord(d);
    if (data.settings && data.settings.yearlyGoal) {
      await saveYearlyGoal(Number(data.settings.yearlyGoal));
    }

    statusEl.textContent = `Restored ${data.books.length} books and ${(data.decorations || []).length} decorations.`;
  } catch {
    statusEl.textContent = 'Invalid backup file.';
  }
  e.target.value = '';
}

init();
