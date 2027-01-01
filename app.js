/* =========================================================
   THE ATHENAEUM v5.2 — Personal Library & Bookcase
   Local-First + Optional Firebase Cloud Sync
   ========================================================= */

// Optional: Paste your Firebase Web App config here to enable live cloud sync.
// Leave apiKey empty to run in fast Local-Only mode.
const FIREBASE_CONFIG = {
  apiKey: "AIzaSyBNZBS4ISN-McZS1s2id6HjhOA5K6qhQp0",
  authDomain: "my-library-5bb3b.firebaseapp.com",
  projectId: "my-library-5bb3b",
  storageBucket: "my-library-5bb3b.firebasestorage.app",
  messagingSenderId: "98282718970",
  appId: "1:98282718970:web:fc3b82e5cd8d0ea5a8eb43"
};

const STORAGE_KEY = "athenaeum_v5_state";
const THEME_KEY = "athenaeum_theme";
const CURRENT_YEAR = new Date().getFullYear();

const CLOTH_PALETTE = [
  "#4a2c2a", "#263b33", "#2b354a", "#5c3d28",
  "#3d2b3d", "#3a452d", "#5e2c33", "#2e3c42", "#694c2e"
];

const STARTER_BOOKS = [
  {
    id: "seed-1",
    title: "The Secret History",
    author: "Donna Tartt",
    status: "finished",
    rating: 5,
    currentPage: 559,
    totalPages: 559,
    dateFinished: `${CURRENT_YEAR}-01-12`,
    isReread: false,
    readCount: 1,
    genres: ["Dark Academia", "Literary Fiction", "Mystery"],
    possession: "with-me",
    loanPerson: "",
    loanDate: "",
    spineColor: "#263b33",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9781400031702-M.jpg",
    spineData: "",
    description: "Under the influence of a charismatic classics professor, a group of clever, eccentric misfits at an elite New England college discover a way of thinking and living that is a world away from the humdrum existence of their contemporaries.",
    notes: "Beauty is terror. Whatever we call beautiful, we quiver before it.",
    createdAt: Date.now() - 500000
  },
  {
    id: "seed-2",
    title: "Piranesi",
    author: "Susanna Clarke",
    status: "reading",
    rating: 4.5,
    currentPage: 148,
    totalPages: 272,
    dateFinished: "",
    isReread: false,
    readCount: 1,
    genres: ["Atmospheric Fantasy", "Literary Fiction"],
    possession: "with-me",
    loanPerson: "",
    loanDate: "",
    spineColor: "#2b354a",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9781635575637-M.jpg",
    spineData: "",
    description: "Piranesi's house is no ordinary building: its rooms are infinite, its corridors endless, its walls are lined with thousands upon thousands of statues.",
    notes: "The Beauty of the House is immeasurable; its Kindness infinite.",
    createdAt: Date.now() - 400000
  },
  {
    id: "seed-3",
    title: "Rebecca",
    author: "Daphne du Maurier",
    status: "finished",
    rating: 4.5,
    currentPage: 449,
    totalPages: 449,
    dateFinished: `${CURRENT_YEAR}-02-04`,
    isReread: true,
    readCount: 2,
    genres: ["Gothic", "Classics", "Mystery"],
    possession: "lent",
    loanPerson: "Clara",
    loanDate: `${CURRENT_YEAR}-02-10`,
    spineColor: "#5e2c33",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780380730407-M.jpg",
    spineData: "",
    description: "Last night I dreamt I went to Manderley again.",
    notes: "Lent my annotated paperback copy.",
    createdAt: Date.now() - 300000
  },
  {
    id: "seed-4",
    title: "The Shadow of the Wind",
    author: "Carlos Ruiz Zafón",
    status: "tbr",
    rating: 0,
    currentPage: 0,
    totalPages: 487,
    dateFinished: "",
    isReread: false,
    readCount: 1,
    genres: ["Gothic", "Mystery", "Historical"],
    possession: "with-me",
    loanPerson: "",
    loanDate: "",
    spineColor: "#5c3d28",
    coverUrl: "https://covers.openlibrary.org/b/isbn/9780143034902-M.jpg",
    spineData: "",
    description: "Barcelona, 1945: A city slowly heals in the aftermath of the Spanish Civil War, and Daniel, an antiquarian book dealer's son, finds solace in a mysterious book.",
    notes: "",
    createdAt: Date.now() - 200000
  }
];

const CURATED_DECOR = [
  {
    id: "candle",
    label: "Taper Candle",
    svg: `<svg width="46" height="128" viewBox="0 0 46 128">
      <ellipse class="candle-halo" cx="23" cy="22" rx="16" ry="18" fill="rgba(255,196,92,0.22)"/>
      <path class="candle-flame" d="M23 7 C28 16 28 24 23 27 C18 24 18 16 23 7Z" fill="#ffb84d"/>
      <path class="candle-flame" d="M23 13 C25.5 18 25.5 23 23 25 C20.5 23 20.5 18 23 13Z" fill="#fff2cc"/>
      <rect x="22.3" y="25" width="1.4" height="5" fill="#2a1d17"/>
      <rect x="16" y="30" width="14" height="72" rx="2" fill="#f2e7d5"/>
      <path d="M16 30 Q20 42 18 48 Q16 44 16 30Z" fill="#e5d5bc"/>
      <rect x="11" y="102" width="24" height="6" rx="2" fill="#b88d4c"/>
      <path d="M17 108 L29 108 L32 122 L14 122 Z" fill="#9a7238"/>
      <rect x="9" y="122" width="28" height="6" rx="2" fill="#b88d4c"/>
    </svg>`
  },
  {
    id: "plant",
    label: "Potted Ivy",
    svg: `<svg width="74" height="118" viewBox="0 0 74 118">
      <path d="M36 68 C26 42 14 34 8 36 C16 46 24 54 34 70Z" fill="#3a6345"/>
      <path d="M38 68 C48 40 60 32 68 36 C58 46 48 55 40 70Z" fill="#2e5238"/>
      <path d="M37 66 C34 38 28 20 35 10 C42 22 40 42 38 66Z" fill="#4b7a57"/>
      <path d="M34 72 C22 62 12 62 6 72 C16 74 24 74 34 76Z" fill="#467352"/>
      <path d="M40 72 C52 60 62 62 69 72 C58 75 50 75 40 76Z" fill="#355c40"/>
      <rect x="16" y="70" width="42" height="9" rx="2" fill="#b06543"/>
      <path d="M20 79 L54 79 L49 118 L25 118 Z" fill="#945032"/>
    </svg>`
  },
  {
    id: "mug",
    label: "Tea Mug",
    svg: `<svg width="64" height="76" viewBox="0 0 64 76">
      <path d="M24 16 Q21 9 25 3 M34 15 Q31 8 35 2" stroke="rgba(245,235,220,0.45)" stroke-width="2" fill="none" stroke-linecap="round"/>
      <path d="M46 34 C58 34 58 58 46 58" stroke="#d8cbb8" stroke-width="5.5" fill="none"/>
      <rect x="10" y="24" width="38" height="48" rx="5" fill="#e6dccb"/>
      <rect x="10" y="24" width="38" height="7" rx="2" fill="#d2c3ac"/>
      <rect x="18" y="39" width="22" height="3" rx="1.5" fill="#8f6230" opacity="0.5"/>
    </svg>`
  },
  {
    id: "hourglass",
    label: "Hourglass",
    svg: `<svg width="58" height="114" viewBox="0 0 58 114">
      <rect x="8" y="6" width="42" height="7" rx="2" fill="#8c6239"/>
      <rect x="8" y="101" width="42" height="7" rx="2" fill="#8c6239"/>
      <rect x="12" y="13" width="3" height="88" fill="#b88d4c"/>
      <rect x="43" y="13" width="3" height="88" fill="#b88d4c"/>
      <path d="M17 14 L41 14 C41 38 31 50 29 57 C27 50 17 38 17 14Z" fill="rgba(235,245,255,0.22)" stroke="rgba(255,255,255,0.35)"/>
      <path d="M29 57 C31 64 41 76 41 100 L17 100 C17 76 27 64 29 57Z" fill="rgba(235,245,255,0.22)" stroke="rgba(255,255,255,0.35)"/>
      <path d="M21 30 L37 30 C35 42 31 48 29 54 C27 48 23 42 21 30Z" fill="#d6b47c"/>
      <path d="M20 99 C22 86 27 82 29 82 C31 82 36 86 38 99 Z" fill="#d6b47c"/>
      <line x1="29" y1="54" x2="29" y2="83" stroke="#d6b47c" stroke-width="1.5"/>
    </svg>`
  },
  {
    id: "globe",
    label: "Brass Globe",
    svg: `<svg width="78" height="122" viewBox="0 0 78 122">
      <circle cx="39" cy="48" r="30" fill="#2d4c54"/>
      <path d="M22 36 Q32 30 39 38 Q48 34 55 44 Q48 56 36 54 Q26 58 22 46Z" fill="#6f8760" opacity="0.85"/>
      <path d="M44 58 Q54 56 58 64 Q49 72 42 66Z" fill="#6f8760" opacity="0.8"/>
      <path d="M39 12 A36 36 0 0 1 39 84" stroke="#c49b56" stroke-width="3.5" fill="none"/>
      <rect x="37" y="84" width="4" height="24" fill="#a87e3c"/>
      <path d="M20 116 Q39 104 58 116 L58 120 L20 120 Z" fill="#8f682e"/>
    </svg>`
  },
  {
    id: "stack",
    label: "Flat Stack",
    svg: `<svg width="104" height="58" viewBox="0 0 104 58">
      <rect x="4" y="38" width="96" height="18" rx="2" fill="#4a2c2a"/>
      <rect x="10" y="42" width="84" height="2" fill="rgba(226,192,128,0.45)"/>
      <rect x="10" y="21" width="84" height="17" rx="2" fill="#263b33"/>
      <rect x="16" y="25" width="72" height="2" fill="rgba(226,192,128,0.45)"/>
      <rect x="16" y="6" width="70" height="15" rx="2" fill="#704c2c"/>
      <rect x="22" y="10" width="58" height="2" fill="rgba(226,192,128,0.45)"/>
    </svg>`
  }
];

const MARQUEE_QUOTES = [
  { kicker: "Marginalia", quote: "“A room without books is like a body without a soul.”", meta: "Cicero", tone: "dark-tone" },
  { kicker: "Nightstand", quote: "“We lose ourselves in books, we find ourselves there too.”", meta: "Ex Libris", tone: "sage-tone" },
  { kicker: "Archival Note", quote: "“Always read something that will make you look good if you die in the middle of it.”", meta: "P.J. O'Rourke", tone: "burgundy-tone" }
];

const MARQUEE_MOODS = [
  { label: "Dark Academia", subject: "dark_academia" },
  { label: "Gothic Fiction", subject: "gothic_fiction" },
  { label: "Timeless Classics", subject: "classics" },
  { label: "Atmospheric Fantasy", subject: "fantasy" },
  { label: "Literary Fiction", subject: "literary_fiction" },
  { label: "Mystery & Noir", subject: "mystery_and_detective_stories" },
  { label: "Philosophy", subject: "philosophy" }
];

const FALLBACK_RECS = [
  { key: "fb-1", title: "The Picture of Dorian Gray", author: "Oscar Wilde", coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439570-M.jpg", pages: 254, year: 1890, subjects: ["Classics", "Gothic"] },
  { key: "fb-2", title: "If We Were Villains", author: "M. L. Rio", coverUrl: "https://covers.openlibrary.org/b/isbn/9781250095299-M.jpg", pages: 368, year: 2017, subjects: ["Dark Academia", "Mystery"] },
  { key: "fb-3", title: "The Name of the Rose", author: "Umberto Eco", coverUrl: "https://covers.openlibrary.org/b/isbn/9780544176560-M.jpg", pages: 536, year: 1980, subjects: ["Historical", "Mystery"] },
  { key: "fb-4", title: "Wuthering Heights", author: "Emily Brontë", coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439556-M.jpg", pages: 416, year: 1847, subjects: ["Gothic", "Classics"] },
  { key: "fb-5", title: "Babel", author: "R. F. Kuang", coverUrl: "https://covers.openlibrary.org/b/isbn/9780063021426-M.jpg", pages: 560, year: 2022, subjects: ["Dark Academia", "Fantasy"] },
  { key: "fb-6", title: "Jane Eyre", author: "Charlotte Brontë", coverUrl: "https://covers.openlibrary.org/b/isbn/9780141441146-M.jpg", pages: 532, year: 1847, subjects: ["Classics", "Gothic"] }
];

// ==================== STATE ====================
let state = {
  books: [],
  shelfOrder: [], // [{ type: 'book', id } | { type: 'decor', id, decorType, customData? }]
  yearlyGoal: 24
};

let ui = {
  view: "home",
  shelfFilter: "all",
  arrangeMode: false,
  catStatus: "all",
  catSearch: "",
  catPossession: "all",
  catSort: "recent",
  discoverSubject: "for_you",
  discoverCache: {},
  activeDiscoverBook: null,
  authMode: "signin"
};

let cloud = {
  enabled: Boolean(FIREBASE_CONFIG.apiKey && FIREBASE_CONFIG.projectId),
  user: null,
  auth: null,
  db: null,
  unsub: null,
  fs: null
};

let lastMarqueeSig = "";

// ==================== HELPERS ====================
const $ = (id) => document.getElementById(id);
const uid = (prefix = "id") => `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;

function escapeHtml(str = "") {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function hashColor(str = "") {
  let h = 0;
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0;
  return CLOTH_PALETTE[Math.abs(h) % CLOTH_PALETTE.length];
}

function formatStars(rating = 0) {
  const r = Number(rating) || 0;
  if (!r) return "";
  const full = Math.floor(r);
  const half = r - full >= 0.5 ? 1 : 0;
  return "★".repeat(full) + (half ? "½" : "") + "☆".repeat(5 - full - half);
}

function openModal(id) {
  $(id)?.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal(id) {
  $(id)?.classList.add("hidden");
  if (!document.querySelector(".modal:not(.hidden)")) {
    document.body.style.overflow = "";
  }
}

// ==================== STORAGE & SYNC ====================
function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      state.books = Array.isArray(parsed.books) ? parsed.books : [];
      state.shelfOrder = Array.isArray(parsed.shelfOrder) ? parsed.shelfOrder : [];
      state.yearlyGoal = Number(parsed.yearlyGoal) || 24;
      reconcileShelfOrder();
      return;
    }
  } catch (err) {
    console.warn("Could not read local storage:", err);
  }
  state.books = structuredClone(STARTER_BOOKS);
  state.shelfOrder = [
    { type: "decor", id: "dec-1", decorType: "plant" },
    ...state.books.map((b) => ({ type: "book", id: b.id })),
    { type: "decor", id: "dec-2", decorType: "candle" }
  ];
  state.yearlyGoal = 24;
  saveLocalState();
}

function saveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    alert("Storage is full. Try removing large custom photos or downloading a JSON backup.");
  }
}

function reconcileShelfOrder() {
  const bookIds = new Set(state.books.map((b) => b.id));
  const seen = new Set();
  state.shelfOrder = state.shelfOrder.filter((item) => {
    if (item.type === "decor") return true;
    if (item.type === "book" && bookIds.has(item.id) && !seen.has(item.id)) {
      seen.add(item.id);
      return true;
    }
    return false;
  });
  for (const b of state.books) {
    if (!seen.has(b.id)) state.shelfOrder.push({ type: "book", id: b.id });
  }
}

async function persistState() {
  reconcileShelfOrder();
  saveLocalState();
  renderAll();
  if (cloud.user && cloud.db && cloud.fs) {
    try {
      await cloud.fs.setDoc(
        cloud.fs.doc(cloud.db, "libraries", cloud.user.uid),
        { ...state, updatedAt: Date.now() }
      );
    } catch (err) {
      console.warn("Cloud save failed:", err);
    }
  }
}

// ==================== THEME ====================
function initTheme() {
  const saved = localStorage.getItem(THEME_KEY) || "light";
  applyTheme(saved);
  $("btnThemeToggle").addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem(THEME_KEY, next);
  });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  $("iconSun").classList.toggle("hidden", theme !== "dark");
  $("iconMoon").classList.toggle("hidden", theme === "dark");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#120f0d" : "#faf7f2");
}

// ==================== NAVIGATION ====================
function switchView(viewName) {
  ui.view = viewName;
  document.querySelectorAll(".view").forEach((el) => el.classList.toggle("active", el.id === `view-${viewName}`));
  document.querySelectorAll(".nav-btn, .mnav-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.view === viewName);
  });
  window.scrollTo({ top: 0, behavior: "smooth" });
   if (viewName === "shelf") {
    renderBookcase();
  }
  if (viewName === "discover" && !$("discoverSuggestionsGrid").children.length) {
    loadDiscoverSuggestions(ui.discoverSubject);
  }
}

function initNavigation() {
  document.querySelectorAll(".nav-btn, .mnav-btn").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.dataset.view));
  });
  document.querySelectorAll("[data-goto]").forEach((el) => {
    el.addEventListener("click", () => switchView(el.dataset.goto));
  });
  document.querySelectorAll("[data-close]").forEach((el) => {
    el.addEventListener("click", () => closeModal(el.dataset.close));
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal:not(.hidden)").forEach((m) => closeModal(m.id));
    }
  });
}

// ==================== HOME VIEW ====================
function renderHome() {
  const now = new Date();
  const dateStr = now.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" });
  $("homeDateLabel").textContent = `Ex Libris · ${dateStr}`;
  $("goalYearLabel").textContent = `${CURRENT_YEAR} Reading Ledger`;

   const finishedThisYear = state.books.filter(
    (b) =>
      b.status === "finished" &&
      typeof b.dateFinished === "string" &&
      b.dateFinished.startsWith(String(CURRENT_YEAR))
  );
  const pagesThisYear = finishedThisYear.reduce((s, b) => s + (Number(b.totalPages) || 0), 0);

  $("metricBooksYear").textContent = finishedThisYear.length;
  $("ringGoalOf").textContent = `of ${state.yearlyGoal}`;
  $("metricPagesYear").textContent = pagesThisYear.toLocaleString();
  $("metricTotalBooks").textContent = state.books.length;

  const circ = 232.48;
  const pct = Math.min(1, finishedThisYear.length / Math.max(1, state.yearlyGoal));
  $("goalRingFill").style.strokeDashoffset = (circ * (1 - pct)).toFixed(2);

  // Recent covers inside Goal Card
  const recent = [...state.books].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0)).slice(0, 4);
  const stackEl = $("heroCoverStack");
  if (recent.length) {
    stackEl.innerHTML = `
      <div class="hero-strip-label">
        <strong>Recently Shelved</strong>
        ${recent.length} latest volumes
      </div>
      <div class="hero-strip-thumbs">
        ${recent.map((b) => b.coverUrl
          ? `<img class="hero-strip-thumb" src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" data-open-book="${b.id}" />`
          : `<div class="hero-strip-thumb" style="background:${b.spineColor || hashColor(b.title)}" data-open-book="${b.id}"></div>`
        ).join("")}
      </div>
    `;
    stackEl.querySelectorAll("[data-open-book]").forEach((el) => {
      el.addEventListener("click", () => openBookModal(el.dataset.openBook));
    });
  } else {
    stackEl.innerHTML = "";
  }

  renderMarquee();
  renderCurrentlyReading();
  renderHomeLists();
  renderHomeShelfPeek();
}

function renderMarquee() {
  const showcase = document.querySelector(".marquee-showcase");
  const track1 = $("marqueeTrack1");
  const track2 = $("marqueeTrack2");

  const normalizeTitle = (raw = "") =>
    String(raw || "")
      .toLowerCase()
      .trim()
      .replace(/\s*:\s+(a\s+novel|a\s+memoir|a\s+story|a\s+thriller|book\s+\d+|vol\.?\s*\d+).*$/i, "")
      .replace(/\([^)]*\)|\[[^\]]*\]/g, "")
      .trim()
      .replace(/^(the|a|an)\s+/i, "")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();

  const safeCoverUrl = (url = "") => {
    if (!url) return "";
    if (url.includes("covers.openlibrary.org") && !url.includes("default=")) {
      return url + (url.includes("?") ? "&" : "?") + "default=false";
    }
    return url;
  };

  const shelved = new Set(state.books.map((b) => normalizeTitle(b.title)).filter(Boolean));
  const candidates = [...FALLBACK_RECS, ...Object.values(ui.discoverCache).flat()];
  const seen = new Set();
  const visiblePool = [];

  for (const b of candidates) {
    const title = String(b.title || "").trim();
    const key = normalizeTitle(title);
    const coverUrl = safeCoverUrl(b.coverUrl);
    if (!key || shelved.has(key) || seen.has(key) || !coverUrl) continue;
    seen.add(key);
    visiblePool.push({ ...b, title, coverUrl });
    if (visiblePool.length >= 8) break;
  }

  // Pull extra discovery books once if fewer than 8 remain after filtering out your shelf
  if (visiblePool.length < 8 && !renderMarquee._fetching && !renderMarquee._fetched) {
    renderMarquee._fetching = true;
    Promise.all([
      fetchSubjectBooks("dark_academia"),
      fetchSubjectBooks("classics")
    ]).finally(() => {
      renderMarquee._fetching = false;
      renderMarquee._fetched = true;
      renderMarquee();
    });
  }

  const sig = visiblePool.map((b) => `${b.key || b.id}:${b.coverUrl}:${b.title}`).join("|");

  // Don't rebuild and reset the animation if nothing changed
  if (sig === lastMarqueeSig && track1.children.length) return;
  lastMarqueeSig = sig;

  const row1Items = [];
  if (visiblePool.length) {
    visiblePool.forEach((b, i) => {
      const bg = b.spineColor || hashColor(b.title);
      row1Items.push(`
        <div class="mq-book" data-mq-rec="${i}" title="${escapeHtml(b.title)}">
          <div class="mq-book-fallback" style="background:${bg}">${escapeHtml(b.title)}</div>
          <img src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" decoding="async" />
        </div>
      `);
      if (i % 3 === 1 && MARQUEE_QUOTES[Math.floor(i / 3)]) {
        const q = MARQUEE_QUOTES[Math.floor(i / 3)];
        row1Items.push(`
          <div class="mq-card ${q.tone}">
            <span class="mq-card-kicker">${q.kicker}</span>
            <div class="mq-card-quote">${q.quote}</div>
            <span class="mq-card-meta">— ${q.meta}</span>
          </div>
        `);
      }
    });
  } else {
    MARQUEE_QUOTES.forEach((q) => {
      row1Items.push(`
        <div class="mq-card ${q.tone}">
          <span class="mq-card-kicker">${q.kicker}</span>
          <div class="mq-card-quote">${q.quote}</div>
          <span class="mq-card-meta">— ${q.meta}</span>
        </div>
      `);
    });
  }

  const row1Html = row1Items.join("");
  track1.innerHTML = row1Html + row1Html;

  // Crossfade valid covers in; drop cards with missing or 1x1 placeholder images
  const imgs = Array.from(track1.querySelectorAll("img"));
  const waitList = imgs.map((img, idx) => new Promise((resolve) => {
    const check = () => {
      if (img.naturalWidth > 10 && img.naturalHeight > 10) {
        img.classList.add("is-loaded");
      } else {
        img.closest(".mq-book")?.remove();
      }
      resolve();
    };
    const drop = () => {
      img.closest(".mq-book")?.remove();
      resolve();
    };
    if (img.complete) {
      if (img.naturalWidth > 10 && img.naturalHeight > 10) check();
      else drop();
    } else {
      img.addEventListener("load", check, { once: true });
      img.addEventListener("error", drop, { once: true });
    }
    if (idx >= visiblePool.length) resolve();
  }));

  Promise.race([
    Promise.all(waitList),
    new Promise((r) => setTimeout(r, 300))
  ]).then(() => {
    requestAnimationFrame(() => showcase.classList.add("is-ready"));
  });

  track1.querySelectorAll("[data-mq-rec]").forEach((el) => {
    el.addEventListener("click", () => {
      const item = visiblePool[Number(el.dataset.mqRec)];
      if (item) openDiscoverPreview(item);
    });
  });

  if (!track2.children.length) {
    const row2Html = MARQUEE_MOODS.map((m) => `
      <button type="button" class="mq-pill" data-mq-mood="${m.subject}">
        <span class="mq-pill-dot"></span>${m.label}
      </button>
    `).join("");
    track2.innerHTML = row2Html + row2Html + row2Html + row2Html;
    track2.querySelectorAll("[data-mq-mood]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.discoverSubject = btn.dataset.mqMood;
        switchView("discover");
        setActiveDiscoverChip(ui.discoverSubject);
        loadDiscoverSuggestions(ui.discoverSubject);
      });
    });
  }
}

function renderCurrentlyReading() {
  const rail = $("currentlyReadingList");
  const reading = state.books.filter((b) => b.status === "reading");

  if (reading.length) {
    $("readingSectionTitle").innerHTML = `On the <em>Nightstand</em>`;
    $("readingSectionSub").textContent = "Books currently open on your desk.";
    rail.innerHTML = reading.map((b) => {
      const total = Math.max(1, Number(b.totalPages) || 300);
      const cur = Math.min(total, Number(b.currentPage) || 0);
      const pct = Math.round((cur / total) * 100);
      const thumb = b.coverUrl
        ? `<img class="reading-thumb" src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" data-open="${b.id}" />`
        : `<div class="reading-thumb" style="background:${b.spineColor || hashColor(b.title)}" data-open="${b.id}">${escapeHtml(b.title)}</div>`;
      return `
        <article class="reading-card">
          ${thumb}
          <div class="reading-body">
            <div>
              <div class="reading-title" data-open="${b.id}">${escapeHtml(b.title)}</div>
              <div class="reading-meta">${escapeHtml(b.author)} · ${pct}% (${cur}/${total}p)</div>
              <div class="mini-progress"><div style="width:${pct}%"></div></div>
            </div>
            <div class="reading-quick">
              <input type="number" min="0" max="${total}" value="${cur}" data-page-input="${b.id}" aria-label="Current page" />
              <button type="button" class="btn btn-outline btn-sm" data-save-page="${b.id}">Update</button>
              <button type="button" class="btn btn-primary btn-sm" data-finish-book="${b.id}">Finish</button>
            </div>
          </div>
        </article>
      `;
    }).join("");

    rail.querySelectorAll("[data-open]").forEach((el) => {
      el.addEventListener("click", () => openBookModal(el.dataset.open));
    });
    rail.querySelectorAll("[data-save-page]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = state.books.find((x) => x.id === btn.dataset.savePage);
        const inp = rail.querySelector(`[data-page-input="${btn.dataset.savePage}"]`);
        if (b && inp) {
          b.currentPage = Math.max(0, Number(inp.value) || 0);
          if (b.totalPages && b.currentPage >= b.totalPages) {
            b.status = "finished";
            b.dateFinished = b.dateFinished || new Date().toISOString().slice(0, 10);
          }
          persistState();
        }
      });
    });
    rail.querySelectorAll("[data-finish-book]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = state.books.find((x) => x.id === btn.dataset.finishBook);
        if (b) {
          b.status = "finished";
          b.currentPage = b.totalPages || b.currentPage;
          b.dateFinished = new Date().toISOString().slice(0, 10);
          persistState();
        }
      });
    });
  } else {
    const tbr = state.books.filter((b) => b.status === "tbr").slice(0, 3);
    $("readingSectionTitle").innerHTML = `Up <em>Next</em>`;
    $("readingSectionSub").textContent = "Nothing open right now — pick a volume from your queue.";
    if (!tbr.length) {
      rail.innerHTML = `<p class="muted-copy sm" style="margin:0">Your nightstand is clear. Add a book or browse Discover to start reading.</p>`;
      return;
    }
    rail.innerHTML = tbr.map((b) => {
      const thumb = b.coverUrl
        ? `<img class="reading-thumb" src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" data-open="${b.id}" />`
        : `<div class="reading-thumb" style="background:${b.spineColor || hashColor(b.title)}" data-open="${b.id}">${escapeHtml(b.title)}</div>`;
      return `
        <article class="reading-card is-suggestion">
          ${thumb}
          <div class="reading-body">
            <div>
              <div class="reading-title" data-open="${b.id}">${escapeHtml(b.title)}</div>
              <div class="reading-meta">${escapeHtml(b.author)}</div>
            </div>
            <div class="reading-quick">
              <button type="button" class="btn btn-primary btn-sm" data-start-book="${b.id}">Start Reading</button>
            </div>
          </div>
        </article>
      `;
    }).join("");
    rail.querySelectorAll("[data-open]").forEach((el) => el.addEventListener("click", () => openBookModal(el.dataset.open)));
    rail.querySelectorAll("[data-start-book]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const b = state.books.find((x) => x.id === btn.dataset.startBook);
        if (b) { b.status = "reading"; persistState(); }
      });
    });
  }
}

function renderHomeLists() {
  const lists = [
    { label: "Reading", status: "reading", items: state.books.filter((b) => b.status === "reading") },
    { label: "Want to Read", status: "tbr", items: state.books.filter((b) => b.status === "tbr") },
    { label: "Finished", status: "finished", items: state.books.filter((b) => b.status === "finished") },
    { label: "Lent Out", possession: "lent", items: state.books.filter((b) => b.possession === "lent") }
  ];

  const grid = $("homeListsGrid");
  grid.innerHTML = lists.map((l, idx) => `
    <div class="list-tile" data-list-idx="${idx}">
      <div>
        <div class="list-tile-title">${l.label}</div>
        <div class="list-tile-count">${l.items.length} ${l.items.length === 1 ? "volume" : "volumes"}</div>
      </div>
      <div class="list-mini-stack">
        ${l.items.slice(0, 3).map((b) => b.coverUrl
          ? `<img class="list-mini-cov" src="${escapeHtml(b.coverUrl)}" alt="" />`
          : `<div class="list-mini-cov" style="background:${b.spineColor || hashColor(b.title)}"></div>`
        ).join("")}
      </div>
    </div>
  `).join("");

  grid.querySelectorAll("[data-list-idx]").forEach((tile) => {
    tile.addEventListener("click", () => {
      const l = lists[Number(tile.dataset.listIdx)];
      ui.catStatus = l.status || "all";
      ui.catPossession = l.possession || "all";
      $("catPossessionFilter").value = ui.catPossession;
      document.querySelectorAll("#catStatusChips .chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.catStatus === ui.catStatus);
      });
      renderCatalogue();
      switchView("catalogue");
    });
  });
}

function renderHomeShelfPeek() {
  const peek = $("homeShelfPeek");
  const books = state.shelfOrder
    .filter((i) => i.type === "book")
    .map((i) => state.books.find((b) => b.id === i.id))
    .filter(Boolean)
    .slice(0, 18);

  if (!books.length) {
    peek.innerHTML = `<div class="shelf-empty-note" style="padding:2rem">Your bookcase is waiting for its first volume.</div>`;
    return;
  }

  peek.innerHTML = books.map((b) => {
    const h = 112 + (b.title.length * 7) % 34;
    const w = Math.min(44, Math.max(24, Math.round((Number(b.totalPages) || 300) / 13)));
    if (b.spineData) {
      return `<div class="book-spine has-photo" style="height:${h}px"><img src="${b.spineData}" alt="${escapeHtml(b.title)}" /></div>`;
    }
    return `
      <div class="book-spine" style="height:${h}px;width:${w}px;background:${b.spineColor || hashColor(b.title)}">
        <span class="spine-band top"></span>
        <span class="auto-spine-text" style="font-size:0.74rem">${escapeHtml(b.title)}</span>
        <span class="spine-band bot"></span>
      </div>
    `;
  }).join("");
}

async function loadHomeRecommendations(forceShuffle = false) {
  const rail = $("homeRecsRail");
  const sub = $("homeRecsSubtitle");
  const genres = state.books.flatMap((b) => b.genres || []).filter(Boolean);
  const topGenre = genres.length ? genres[Math.floor(Math.random() * genres.length)] : "dark_academia";
  const subject = topGenre.toLowerCase().replace(/[^a-z0-9]+/g, "_");

  sub.textContent = genres.length ? `Inspired by your interest in ${topGenre}` : "Curated literary & atmospheric picks";
  const items = await fetchSubjectBooks(subject, forceShuffle);
  const display = (items.length ? items : FALLBACK_RECS).slice(0, 10);

  rail.innerHTML = display.map((b, idx) => `
    <div class="rec-card" data-home-rec="${idx}">
      ${b.coverUrl
        ? `<img src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" loading="lazy" />`
        : `<div class="rec-fallback" style="background:${hashColor(b.title)};display:flex;align-items:center;justify-content:center;padding:0.75rem;text-align:center;color:#f4eee6;font-family:var(--font-serif)">${escapeHtml(b.title)}</div>`
      }
      <div class="rec-title">${escapeHtml(b.title)}</div>
      <div class="rec-author">${escapeHtml(b.author)}</div>
    </div>
  `).join("");

  rail.querySelectorAll("[data-home-rec]").forEach((card) => {
    card.addEventListener("click", () => openDiscoverPreview(display[Number(card.dataset.homeRec)]));
  });
}

// ==================== BOOKSHELF VIEW ====================
function getShelfItemWidth(item, bookMap) {
  if (item.type === "decor") {
    if (item.customData) return 84;
    const presetWidths = {
      candle: 46,
      plant: 74,
      mug: 64,
      hourglass: 58,
      globe: 78,
      stack: 104
    };
    return presetWidths[item.decorType] || 68;
  }
  const b = bookMap.get(item.id);
  if (!b) return 0;
  if (b.spineData) return 48;
  return Math.min(58, Math.max(30, Math.round((Number(b.totalPages) || 300) / 10)));
}

function renderBookcase() {
  const container = $("bookcase");
  const bookMap = new Map(state.books.map((b) => [b.id, b]));

  const filtered = state.shelfOrder.filter((item) => {
    if (item.type === "decor") return ui.shelfFilter === "all" || ui.arrangeMode;
    const b = bookMap.get(item.id);
    if (!b) return false;
    if (ui.shelfFilter === "all") return true;
    if (ui.shelfFilter === "owned") return b.possession === "with-me";
    return b.status === ui.shelfFilter;
  });

  if (!filtered.length) {
    container.innerHTML = `
      <div class="shelf-row">
        <div class="shelf-items"><div class="shelf-empty-note">No volumes match this shelf filter.</div></div>
        <div class="shelf-plank"></div>
      </div>
    `;
    return;
  }

  const containerStyles = getComputedStyle(container);
  const cPadX = (parseFloat(containerStyles.paddingLeft) || 0) + (parseFloat(containerStyles.paddingRight) || 0);
  const existingItems = container.querySelector(".shelf-items");
  const itemStyles = existingItems ? getComputedStyle(existingItems) : null;
  const iPadX = itemStyles
    ? (parseFloat(itemStyles.paddingLeft) || 0) + (parseFloat(itemStyles.paddingRight) || 0)
    : 48;
  const gap = itemStyles ? (parseFloat(itemStyles.columnGap || itemStyles.gap) || 4) : 4;

  const innerFromExisting = existingItems && existingItems.clientWidth > 0
    ? existingItems.clientWidth - iPadX
    : 0;
  const innerFromContainer = container.clientWidth > 0
    ? container.clientWidth - cPadX - iPadX
    : 0;
  const fallbackWidth = Math.min(1160, Math.max(260, window.innerWidth - 96));
  const maxRowWidth = Math.max(200, (innerFromExisting || innerFromContainer || fallbackWidth) - 12);

  const rows = [];
  let currentRow = [];
  let usedWidth = 0;

  for (const item of filtered) {
    const w = getShelfItemWidth(item, bookMap);
    const needed = currentRow.length === 0 ? w : gap + w;
    if (currentRow.length > 0 && usedWidth + needed > maxRowWidth) {
      rows.push(currentRow);
      currentRow = [item];
      usedWidth = w;
    } else {
      currentRow.push(item);
      usedWidth += needed;
    }
  }
  if (currentRow.length) rows.push(currentRow);
  if (rows.length < 2) rows.push([]);

  container.innerHTML = rows.map((row) => `
    <div class="shelf-row">
      <div class="shelf-items">
        ${row.map((item) => renderShelfItemHtml(item, bookMap)).join("")}
      </div>
      <div class="shelf-plank"></div>
    </div>
  `).join("");

  container.querySelectorAll("[data-shelf-book]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!ui.arrangeMode) openBookModal(el.dataset.shelfBook);
    });
  });

  if (ui.arrangeMode) {
    container.querySelectorAll("[data-move-left]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); moveShelfItem(btn.dataset.moveLeft, -1); });
    });
    container.querySelectorAll("[data-move-right]").forEach((btn) => {
      btn.addEventListener("click", (e) => { e.stopPropagation(); moveShelfItem(btn.dataset.moveRight, 1); });
    });
    container.querySelectorAll("[data-del-decor]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        state.shelfOrder = state.shelfOrder.filter((x) => x.id !== btn.dataset.delDecor);
        persistState();
      });
    });
    initShelfDragAndDrop(container);
  }
}

function renderShelfItemHtml(item, bookMap) {
  const dragClass = ui.arrangeMode ? " is-shelf-draggable" : "";
  const controls = ui.arrangeMode
    ? `<div class="arrange-controls">
        <button class="arrange-btn" data-move-left="${item.id}" title="Move left">◀</button>
        <button class="arrange-btn" data-move-right="${item.id}" title="Move right">▶</button>
        ${item.type === "decor" ? `<button class="arrange-btn" data-del-decor="${item.id}" title="Remove">✕</button>` : ""}
      </div>`
    : "";

  if (item.type === "decor") {
    if (item.customData) {
      return `
        <div class="decor-slot${dragClass}" data-shelf-item="${item.id}">
          ${controls}
          <div class="decor-item custom-photo"><img src="${item.customData}" alt="Shelf object" draggable="false" /></div>
        </div>
      `;
    }
    const preset = CURATED_DECOR.find((d) => d.id === item.decorType) || CURATED_DECOR[0];
    return `
      <div class="decor-slot${dragClass}" data-shelf-item="${item.id}">
        ${controls}
        <div class="decor-item" title="${preset.label}">${preset.svg}</div>
      </div>
    `;
  }

  const b = bookMap.get(item.id);
  if (!b) return "";
  const height = 166 + (b.title.length * 11) % 44;
  const width = Math.min(58, Math.max(30, Math.round((Number(b.totalPages) || 300) / 10)));
  const lentDot = b.possession === "lent" ? `<span class="spine-lent-dot" title="Lent to ${escapeHtml(b.loanPerson || "someone")}"></span>` : "";

  if (b.spineData) {
    return `
      <div class="spine-slot${dragClass}" data-shelf-item="${item.id}">
        ${controls}
        <div class="book-spine has-photo" style="height:${height}px" data-shelf-book="${b.id}" title="${escapeHtml(b.title)} — ${escapeHtml(b.author)}">
          ${lentDot}
          <img src="${b.spineData}" alt="${escapeHtml(b.title)}" draggable="false" />
        </div>
      </div>
    `;
  }

  return `
    <div class="spine-slot${dragClass}" data-shelf-item="${item.id}">
      ${controls}
      <div class="book-spine" style="height:${height}px;width:${width}px;background:${b.spineColor || hashColor(b.title)}" data-shelf-book="${b.id}" title="${escapeHtml(b.title)} — ${escapeHtml(b.author)}">
        ${lentDot}
        <span class="spine-band top"></span>
        <span class="auto-spine-text">${escapeHtml(b.title)}</span>
        <span class="spine-band bot"></span>
      </div>
    </div>
  `;
}

function moveShelfItem(id, dir) {
  const idx = state.shelfOrder.findIndex((i) => i.id === id);
  const next = idx + dir;
  if (idx < 0 || next < 0 || next >= state.shelfOrder.length) return;
  [state.shelfOrder[idx], state.shelfOrder[next]] = [state.shelfOrder[next], state.shelfOrder[idx]];
  persistState();
}

function reorderShelfItem(dragId, targetId, insertAfter) {
  if (!dragId || !targetId || dragId === targetId) return;
  const prevIdx = state.shelfOrder.findIndex((i) => i.id === dragId);
  if (prevIdx < 0) return;

  const [moved] = state.shelfOrder.splice(prevIdx, 1);
  let toIdx = state.shelfOrder.findIndex((i) => i.id === targetId);
  if (toIdx < 0) {
    state.shelfOrder.splice(prevIdx, 0, moved);
    return;
  }
  if (insertAfter) toIdx += 1;
  if (toIdx === prevIdx) {
    state.shelfOrder.splice(prevIdx, 0, moved);
    return;
  }
  state.shelfOrder.splice(toIdx, 0, moved);
  persistState();
}

function initShelfDragAndDrop(container) {
  let dragId = null;
  let dragSlot = null;
  let ghost = null;
  let startX = 0;
  let startY = 0;
  let started = false;
  let dropTarget = null;

  const clearIndicator = () => {
    if (dropTarget?.el) {
      dropTarget.el.classList.remove("drop-before", "drop-after");
    }
    dropTarget = null;
  };

  const resolveDrop = (clientX, clientY) => {
    const elUnder = document.elementFromPoint(clientX, clientY);
    if (!elUnder || !container.contains(elUnder)) return null;

    let slot = elUnder.closest("[data-shelf-item]");
    if (!slot) {
      const row = elUnder.closest(".shelf-row");
      const rowSlots = row ? Array.from(row.querySelectorAll("[data-shelf-item]")) : [];
      if (!rowSlots.length) {
        const allSlots = Array.from(container.querySelectorAll("[data-shelf-item]"));
        const last = allSlots[allSlots.length - 1];
        if (!last || last === dragSlot) return null;
        return { id: last.dataset.shelfItem, insertAfter: true, el: last };
      }
      let closest = null;
      let bestDist = Infinity;
      for (const s of rowSlots) {
        const r = s.getBoundingClientRect();
        const dist = Math.abs(clientX - (r.left + r.width / 2));
        if (dist < bestDist) {
          bestDist = dist;
          closest = s;
        }
      }
      slot = closest;
    }

    if (!slot || slot === dragSlot) return null;
    const rect = slot.getBoundingClientRect();
    const insertAfter = clientX >= rect.left + rect.width / 2;
    return { id: slot.dataset.shelfItem, insertAfter, el: slot };
  };

  const onMove = (e) => {
    if (!dragSlot) return;
    const dx = e.clientX - startX;
    const dy = e.clientY - startY;

    if (!started) {
      if (Math.hypot(dx, dy) < 4) return;
      started = true;
      const rect = dragSlot.getBoundingClientRect();
      ghost = dragSlot.cloneNode(true);
      ghost.querySelector(".arrange-controls")?.remove();
      ghost.classList.add("shelf-drag-ghost");
      ghost.style.width = `${rect.width}px`;
      ghost.style.height = `${rect.height}px`;
      ghost.style.left = `${rect.left}px`;
      ghost.style.top = `${rect.top}px`;
      document.body.appendChild(ghost);
      dragSlot.classList.add("is-dragging");
    }

    if (e.cancelable) e.preventDefault();
    ghost.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(1.04)`;

    const next = resolveDrop(e.clientX, e.clientY);
    if (next?.el !== dropTarget?.el || next?.insertAfter !== dropTarget?.insertAfter) {
      clearIndicator();
      if (next) {
        next.el.classList.add(next.insertAfter ? "drop-after" : "drop-before");
        dropTarget = next;
      }
    }
  };

  const finish = () => {
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("pointerup", finish);
    window.removeEventListener("pointercancel", finish);

    const target = dropTarget ? { id: dropTarget.id, insertAfter: dropTarget.insertAfter } : null;
    const movedId = dragId;

    clearIndicator();
    if (ghost) { ghost.remove(); ghost = null; }
    if (dragSlot) { dragSlot.classList.remove("is-dragging"); dragSlot = null; }
    dragId = null;

    if (started && movedId && target) {
      reorderShelfItem(movedId, target.id, target.insertAfter);
    }
    started = false;
  };

  container.querySelectorAll("[data-shelf-item]").forEach((slot) => {
    slot.addEventListener("pointerdown", (e) => {
      if (e.pointerType === "mouse" && e.button !== 0) return;
      if (e.target.closest(".arrange-controls")) return;
      e.preventDefault();
      dragId = slot.dataset.shelfItem;
      dragSlot = slot;
      startX = e.clientX;
      startY = e.clientY;
      started = false;
      window.addEventListener("pointermove", onMove, { passive: false });
      window.addEventListener("pointerup", finish);
      window.addEventListener("pointercancel", finish);
    });
  });
}

// ==================== CATALOGUE VIEW ====================
function renderCatalogue() {
  const grid = $("catalogueGrid");
  const q = ui.catSearch.trim().toLowerCase();

  let list = state.books.filter((b) => {
    if (ui.catStatus === "reread" && !b.isReread && (b.readCount || 1) < 2) return false;
    else if (ui.catStatus !== "all" && ui.catStatus !== "reread" && b.status !== ui.catStatus) return false;

    if (ui.catPossession !== "all" && b.possession !== ui.catPossession) return false;

    if (q) {
      const hay = `${b.title} ${b.author} ${(b.genres || []).join(" ")} ${b.notes || ""} ${b.loanPerson || ""}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (ui.catSort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
  else if (ui.catSort === "title") list.sort((a, b) => a.title.localeCompare(b.title));
  else if (ui.catSort === "author") list.sort((a, b) => a.author.localeCompare(b.author));
  else list.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

  if (!list.length) {
    grid.innerHTML = `<p class="muted-copy">No volumes found matching your filters.</p>`;
    return;
  }

  const statusLabels = { reading: "Reading", tbr: "TBR", finished: "Finished", dnf: "DNF" };

  grid.innerHTML = list.map((b) => {
    const cover = b.coverUrl
      ? `<img class="card-cover" src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" loading="lazy" />`
      : `<div class="card-cover" style="background:${b.spineColor || hashColor(b.title)}">${escapeHtml(b.title)}</div>`;
    const pill = b.possession === "lent"
      ? `<span class="card-pill-float loan">Lent${b.loanPerson ? ` · ${escapeHtml(b.loanPerson)}` : ""}</span>`
      : b.possession === "borrowed"
        ? `<span class="card-pill-float loan">Borrowed</span>`
        : b.possession === "given"
          ? `<span class="card-pill-float loan">Given Away${b.loanPerson ? ` · ${escapeHtml(b.loanPerson)}` : ""}</span>`
          : `<span class="card-pill-float">${statusLabels[b.status] || "Shelved"}</span>`;

    return `
      <article class="book-card" data-cat-book="${b.id}">
        <div class="card-cover-wrap">
          ${cover}
          ${pill}
        </div>
        <h3 class="card-title">${escapeHtml(b.title)}</h3>
        <p class="card-author">${escapeHtml(b.author)}</p>
        <div class="card-stars">${formatStars(b.rating)}</div>
      </article>
    `;
  }).join("");

  grid.querySelectorAll("[data-cat-book]").forEach((card) => {
    card.addEventListener("click", () => openBookModal(card.dataset.catBook));
  });
}

// ==================== DISCOVER VIEW (OPEN LIBRARY) ====================
async function fetchSubjectBooks(subject, shuffle = false) {
  const clean = subject === "for_you" ? "literary_fiction" : subject;
  const offset = shuffle ? Math.floor(Math.random() * 40) : 0;
  const cacheKey = `${clean}:${offset}`;
  if (!shuffle && ui.discoverCache[cacheKey]) return ui.discoverCache[cacheKey];

  try {
    const res = await fetch(`https://openlibrary.org/subjects/${encodeURIComponent(clean)}.json?limit=18&offset=${offset}`);
    if (!res.ok) throw new Error("API error");
    const data = await res.json();
    const mapped = (data.works || []).map((w) => ({
      key: w.key,
      title: w.title,
      author: w.authors?.[0]?.name || "Unknown Author",
      coverUrl: w.cover_id ? `https://covers.openlibrary.org/b/id/${w.cover_id}-M.jpg` : "",
      year: w.first_publish_year || "",
      pages: 320,
      subjects: (w.subject || []).slice(0, 4)
    }));
    ui.discoverCache[cacheKey] = mapped;
    return mapped;
  } catch {
    return FALLBACK_RECS;
  }
}

async function loadDiscoverSuggestions(subject, shuffle = false) {
  const grid = $("discoverSuggestionsGrid");
  const status = $("discoverSuggestStatus");
  status.textContent = "Pulling volumes from the stacks...";
  grid.innerHTML = "";

  let target = subject;
  if (subject === "for_you") {
    const genres = state.books.flatMap((b) => b.genres || []).filter(Boolean);
    target = genres.length ? genres[0].toLowerCase().replace(/[^a-z0-9]+/g, "_") : "dark_academia";
  }

  const books = await fetchSubjectBooks(target, shuffle);
  status.textContent = books.length ? `Showing ${books.length} curated volumes` : "";

  grid.innerHTML = books.map((b, i) => `
    <article class="book-card" data-disc-sug="${i}">
      <div class="card-cover-wrap">
        ${b.coverUrl
          ? `<img class="card-cover" src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" loading="lazy" />`
          : `<div class="card-cover" style="background:${hashColor(b.title)}">${escapeHtml(b.title)}</div>`
        }
      </div>
      <h3 class="card-title">${escapeHtml(b.title)}</h3>
      <p class="card-author">${escapeHtml(b.author)}</p>
    </article>
  `).join("");

  grid.querySelectorAll("[data-disc-sug]").forEach((el) => {
    el.addEventListener("click", () => openDiscoverPreview(books[Number(el.dataset.discSug)]));
  });
}

async function searchDiscover(query) {
  $("discoverSuggestionsArea").classList.add("hidden");
  $("discoverSearchArea").classList.remove("hidden");
  $("discoverStatus").textContent = `Searching for "${query}"...`;
  $("discoverResults").innerHTML = "";

  try {
    const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=18`);
    const data = await res.json();
    const docs = (data.docs || []).map((d) => ({
      key: d.key,
      title: d.title,
      author: d.author_name?.[0] || "Unknown Author",
      coverUrl: d.cover_i ? `https://covers.openlibrary.org/b/id/${d.cover_i}-M.jpg` : "",
      year: d.first_publish_year || "",
      pages: d.number_of_pages_median || 300,
      subjects: (d.subject || []).slice(0, 4)
    }));

    $("discoverStatus").textContent = `${docs.length} results for "${query}"`;
    $("discoverResults").innerHTML = docs.map((b, i) => `
      <div class="disc-card" data-disc-res="${i}">
        ${b.coverUrl
          ? `<img src="${escapeHtml(b.coverUrl)}" alt="${escapeHtml(b.title)}" loading="lazy" />`
          : `<div style="width:58px;height:86px;border-radius:2px;background:${hashColor(b.title)};flex-shrink:0"></div>`
        }
        <div>
          <h4>${escapeHtml(b.title)}</h4>
          <p>${escapeHtml(b.author)}${b.year ? ` · ${b.year}` : ""}</p>
        </div>
      </div>
    `).join("");

    $("discoverResults").querySelectorAll("[data-disc-res]").forEach((el) => {
      el.addEventListener("click", () => openDiscoverPreview(docs[Number(el.dataset.discRes)]));
    });
  } catch {
    $("discoverStatus").textContent = "Could not reach Open Library right now. Please try again.";
  }
}

async function openDiscoverPreview(book) {
  ui.activeDiscoverBook = { ...book, description: book.description || "" };
  $("discModalTitle").textContent = "Volume Preview";
  $("discTitle").textContent = book.title;
  $("discAuthor").textContent = book.author;
  $("discDetails").textContent = [book.year, book.pages ? `${book.pages} pages` : ""].filter(Boolean).join(" · ");
  $("discCover").src = book.coverUrl || "";
  $("discCover").classList.toggle("hidden", !book.coverUrl);
  $("discGenres").innerHTML = (book.subjects || []).slice(0, 4).map((s) => `<span class="badge">${escapeHtml(s)}</span>`).join("");
  $("discSynopsis").textContent = book.description || "Fetching synopsis...";
  openModal("discoverModal");

  if (!book.description && book.key && book.key.startsWith("/works/")) {
    try {
      const res = await fetch(`https://openlibrary.org${book.key}.json`);
      const data = await res.json();
      const desc = typeof data.description === "string" ? data.description : data.description?.value || "No synopsis available for this edition.";
      ui.activeDiscoverBook.description = desc;
      $("discSynopsis").textContent = desc;
    } catch {
      $("discSynopsis").textContent = "No synopsis available for this edition.";
    }
  }
}

function setActiveDiscoverChip(subject) {
  document.querySelectorAll("#discoverMoodChips .chip").forEach((c) => {
    c.classList.toggle("active", c.dataset.subject === subject);
  });
}

// ==================== LEDGER / STATS VIEW ====================
function renderStats() {
  const total = state.books.length;
  const finished = state.books.filter((b) => b.status === "finished");
  const reading = state.books.filter((b) => b.status === "reading");
  const tbr = state.books.filter((b) => b.status === "tbr");
  const rated = state.books.filter((b) => Number(b.rating) > 0);
  const avgRating = rated.length ? (rated.reduce((s, b) => s + Number(b.rating), 0) / rated.length).toFixed(2) : "—";
  const totalPages = finished.reduce((s, b) => s + (Number(b.totalPages) || 0), 0);

  $("statsBreakdown").innerHTML = `
    <div class="stat-row"><span>Total Volumes</span><strong>${total}</strong></div>
    <div class="stat-row"><span>Finished</span><strong>${finished.length}</strong></div>
    <div class="stat-row"><span>Currently Reading</span><strong>${reading.length}</strong></div>
    <div class="stat-row"><span>Want to Read</span><strong>${tbr.length}</strong></div>
    <div class="stat-row"><span>Pages Completed</span><strong>${totalPages.toLocaleString()}</strong></div>
    <div class="stat-row"><span>Average Rating</span><strong>${avgRating} ★</strong></div>
  `;

  const loans = state.books.filter(
    (b) => b.possession === "lent" || b.possession === "borrowed" || b.possession === "given"
  );
  const loanEl = $("loanLedgerList");
  if (!loans.length) {
    loanEl.innerHTML = `<p class="muted-copy sm" style="margin:0">All physical copies are accounted for on your shelf.</p>`;
  } else {
    const labelMap = {
      lent: "Lent to",
      borrowed: "Borrowed from",
      given: "Given away to"
    };
    loanEl.innerHTML = loans.map((b) => `
      <div class="loan-item" data-loan-book="${b.id}">
        <strong>${escapeHtml(b.title)}</strong><br/>
        <span class="muted-copy sm">
          ${labelMap[b.possession] || "Tracked with"} <strong>${escapeHtml(b.loanPerson || "Unknown")}</strong>
          ${b.loanDate ? ` · ${b.loanDate}` : ""}
        </span>
      </div>
    `).join("");
    loanEl.querySelectorAll("[data-loan-book]").forEach((el) => {
      el.addEventListener("click", () => openBookModal(el.dataset.loanBook));
    });
  }
}

// ==================== BOOK DETAIL / EDIT MODAL ====================
function buildStarPicker() {
  const wrap = $("starPicker");
  wrap.innerHTML = [1, 2, 3, 4, 5].map((i) => `
    <span class="star-unit" data-star="${i}">
      <svg viewBox="0 0 24 24">
        <defs>
          <linearGradient id="halfStar${i}">
            <stop offset="50%" stop-color="var(--accent)"/>
            <stop offset="50%" stop-color="var(--star-empty)"/>
          </linearGradient>
        </defs>
        <path class="star-path" d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" fill="var(--star-empty)"/>
      </svg>
      <button type="button" class="star-hit left" data-val="${i - 0.5}" aria-label="${i - 0.5} stars"></button>
      <button type="button" class="star-hit right" data-val="${i}" aria-label="${i} stars"></button>
    </span>
  `).join("");

  wrap.querySelectorAll(".star-hit").forEach((btn) => {
    btn.addEventListener("click", () => setStarRating(Number(btn.dataset.val)));
  });
  $("btnClearRating").addEventListener("click", () => setStarRating(0));
}

function setStarRating(val) {
  const r = Number(val) || 0;
  $("bookRating").value = r;
  $("starReadout").textContent = r ? `${r} / 5` : "Unrated";
  document.querySelectorAll(".star-unit").forEach((unit) => {
    const i = Number(unit.dataset.star);
    const path = unit.querySelector(".star-path");
    if (r >= i) path.setAttribute("fill", "var(--accent)");
    else if (r >= i - 0.5) path.setAttribute("fill", `url(#halfStar${i})`);
    else path.setAttribute("fill", "var(--star-empty)");
  });
}

function toggleLoanFields() {
  const p = $("bookPossession").value;
  const show = p === "lent" || p === "borrowed" || p === "given";
  $("loanPersonWrap").classList.toggle("hidden", !show);
  $("loanDateWrap").classList.toggle("hidden", !show);
  const labels = {
    lent: "Lent to",
    borrowed: "Borrowed from",
    given: "Given away to"
  };
  $("loanPersonLabel").textContent = labels[p] || "Person";
}

function updateBookPreviews(coverUrl, spineData) {
  $("bookCoverUrl").value = coverUrl || "";
  $("previewCoverImg").src = coverUrl || "";
  $("previewCoverImg").classList.toggle("hidden", !coverUrl);
  $("previewCoverPlaceholder").classList.toggle("hidden", Boolean(coverUrl));

  $("bookSpineData").value = spineData || "";
  $("previewSpineImg").src = spineData || "";
  $("previewSpineImg").classList.toggle("hidden", !spineData);
  $("previewSpinePlaceholder").classList.toggle("hidden", Boolean(spineData));
  $("btnClearSpine").classList.toggle("hidden", !spineData);
}

function openBookModal(bookId = null) {
  const b = bookId ? state.books.find((x) => x.id === bookId) : null;
  $("bookModalTitle").textContent = b ? "Volume Details" : "Add Volume";
  $("bookId").value = b ? b.id : "";
  $("bookTitle").value = b ? b.title : "";
  $("bookAuthor").value = b ? b.author : "";
  $("bookStatus").value = b ? b.status : "tbr";
  $("bookSpineColor").value = b ? (b.spineColor || hashColor(b.title)) : CLOTH_PALETTE[Math.floor(Math.random() * CLOTH_PALETTE.length)];
  $("bookCurrentPage").value = b ? (b.currentPage || 0) : 0;
  $("bookTotalPages").value = b ? (b.totalPages || 300) : 300;
  $("bookDateFinished").value = b ? (b.dateFinished || "") : "";
  $("bookIsReread").checked = Boolean(b?.isReread);
  $("bookReadCount").value = b ? (b.readCount || 1) : 1;
  $("bookGenres").value = b ? (b.genres || []).join(", ") : "";
  $("bookPossession").value = b ? (b.possession || "with-me") : "with-me";
  $("bookLoanPerson").value = b ? (b.loanPerson || "") : "";
  $("bookLoanDate").value = b ? (b.loanDate || "") : "";
  $("bookDescription").value = b ? (b.description || "") : "";
  $("bookNotes").value = b ? (b.notes || "") : "";

  setStarRating(b ? b.rating : 0);
  updateBookPreviews(b?.coverUrl || "", b?.spineData || "");
  toggleLoanFields();
  $("btnDeleteBook").classList.toggle("hidden", !b);
  openModal("bookModal");
}

// ==================== PERSPECTIVE SPINE CROPPER ====================
const cropper = {
  img: null,
  rotation: 0,
  corners: [], // [TL, TR, BR, BL] in canvas coordinates
  dragging: -1, // 0..3 corner, 4 inside quad
  dragStart: null,
  origCorners: null
};

function initCropper() {
  const canvas = $("cropCanvas");
  const ctx = canvas.getContext("2d");

  $("btnOpenCropper").addEventListener("click", () => openModal("cropperModal"));
  $("btnClearSpine").addEventListener("click", () => updateBookPreviews($("bookCoverUrl").value, ""));

  $("spineFileInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        cropper.img = img;
        cropper.rotation = 0;
        setupCropperCanvas();
        $("cropperWorkspace").classList.remove("hidden");
        $("btnRotateSpine").classList.remove("hidden");
        $("btnResetCrop").classList.remove("hidden");
        $("btnApplyCrop").disabled = false;
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });

  $("btnRotateSpine").addEventListener("click", () => {
    cropper.rotation = (cropper.rotation + 90) % 360;
    setupCropperCanvas();
  });

  $("btnResetCrop").addEventListener("click", () => setupCropperCanvas());

  function getRotatedOffscreen() {
    const img = cropper.img;
    const swap = cropper.rotation % 180 !== 0;
    const w = swap ? img.height : img.width;
    const h = swap ? img.width : img.height;
    const scale = Math.min(1, 900 / Math.max(w, h));
    const oc = document.createElement("canvas");
    oc.width = Math.round(w * scale);
    oc.height = Math.round(h * scale);
    const octx = oc.getContext("2d");
    octx.translate(oc.width / 2, oc.height / 2);
    octx.rotate((cropper.rotation * Math.PI) / 180);
    octx.drawImage(img, -(img.width * scale) / 2, -(img.height * scale) / 2, img.width * scale, img.height * scale);
    return oc;
  }

  function setupCropperCanvas() {
    if (!cropper.img) return;
    const oc = getRotatedOffscreen();
    cropper.sourceCanvas = oc;
    const maxW = 500, maxH = 370;
    const ratio = Math.min(maxW / oc.width, maxH / oc.height, 1);
    canvas.width = Math.round(oc.width * ratio);
    canvas.height = Math.round(oc.height * ratio);
    const padX = canvas.width * 0.34;
    const padY = canvas.height * 0.08;
    cropper.corners = [
      { x: padX, y: padY },
      { x: canvas.width - padX, y: padY },
      { x: canvas.width - padX, y: canvas.height - padY },
      { x: padX, y: canvas.height - padY }
    ];
    drawCropper();
  }

  function drawCropper() {
    if (!cropper.sourceCanvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(cropper.sourceCanvas, 0, 0, canvas.width, canvas.height);

    // Dim outside quad
    ctx.save();
    ctx.fillStyle = "rgba(0,0,0,0.48)";
    ctx.beginPath();
    ctx.rect(0, 0, canvas.width, canvas.height);
    const c = cropper.corners;
    ctx.moveTo(c[0].x, c[0].y);
    ctx.lineTo(c[3].x, c[3].y);
    ctx.lineTo(c[2].x, c[2].y);
    ctx.lineTo(c[1].x, c[1].y);
    ctx.closePath();
    ctx.fill("evenodd");
    ctx.restore();

    // Quad outline
    ctx.strokeStyle = "#d4b178";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(c[0].x, c[0].y);
    c.slice(1).forEach((p) => ctx.lineTo(p.x, p.y));
    ctx.closePath();
    ctx.stroke();

    // Corner handles
    c.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, 8, 0, Math.PI * 2);
      ctx.fillStyle = "#d4b178";
      ctx.fill();
      ctx.strokeStyle = "#1c1816";
      ctx.lineWidth = 2;
      ctx.stroke();
    });
  }

  function getPos(e) {
    const r = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - r.left) / r.width) * canvas.width,
      y: ((e.clientY - r.top) / r.height) * canvas.height
    };
  }

  function pointInQuad(pt, quad) {
    let inside = false;
    for (let i = 0, j = quad.length - 1; i < quad.length; j = i++) {
      const xi = quad[i].x, yi = quad[i].y, xj = quad[j].x, yj = quad[j].y;
      if (((yi > pt.y) !== (yj > pt.y)) && (pt.x < ((xj - xi) * (pt.y - yi)) / (yj - yi) + xi)) inside = !inside;
    }
    return inside;
  }

  canvas.addEventListener("pointerdown", (e) => {
    canvas.setPointerCapture(e.pointerId);
    const p = getPos(e);
    const idx = cropper.corners.findIndex((c) => Math.hypot(c.x - p.x, c.y - p.y) < 18);
    if (idx !== -1) {
      cropper.dragging = idx;
    } else if (pointInQuad(p, cropper.corners)) {
      cropper.dragging = 4;
      cropper.dragStart = p;
      cropper.origCorners = cropper.corners.map((c) => ({ ...c }));
    }
  });

  canvas.addEventListener("pointermove", (e) => {
    if (cropper.dragging === -1) return;
    const p = getPos(e);
    const clamp = (v, max) => Math.max(0, Math.min(max, v));
    if (cropper.dragging < 4) {
      cropper.corners[cropper.dragging] = { x: clamp(p.x, canvas.width), y: clamp(p.y, canvas.height) };
    } else {
      const dx = p.x - cropper.dragStart.x;
      const dy = p.y - cropper.dragStart.y;
      cropper.corners = cropper.origCorners.map((c) => ({
        x: clamp(c.x + dx, canvas.width),
        y: clamp(c.y + dy, canvas.height)
      }));
    }
    drawCropper();
  });

  canvas.addEventListener("pointerup", () => { cropper.dragging = -1; });

  // Bilinear quad-to-rectangle unwarp for clean straightened spines
  $("btnApplyCrop").addEventListener("click", () => {
    if (!cropper.sourceCanvas) return;
    const src = cropper.sourceCanvas;
    const sx = src.width / canvas.width;
    const sy = src.height / canvas.height;
    const [tl, tr, br, bl] = cropper.corners.map((p) => ({ x: p.x * sx, y: p.y * sy }));

    const topW = Math.hypot(tr.x - tl.x, tr.y - tl.y);
    const botW = Math.hypot(br.x - bl.x, br.y - bl.y);
    const leftH = Math.hypot(bl.x - tl.x, bl.y - tl.y);
    const rightH = Math.hypot(br.x - tr.x, br.y - tr.y);

    const outH = 420;
    const aspect = Math.max(0.1, Math.min(0.65, ((topW + botW) / 2) / Math.max(1, (leftH + rightH) / 2)));
    const outW = Math.max(48, Math.round(outH * aspect));

    const srcData = src.getContext("2d").getImageData(0, 0, src.width, src.height);
    const out = document.createElement("canvas");
    out.width = outW;
    out.height = outH;
    const octx = out.getContext("2d");
    const dst = octx.createImageData(outW, outH);

    for (let y = 0; y < outH; y++) {
      const v = y / (outH - 1);
      const lx = tl.x + (bl.x - tl.x) * v;
      const ly = tl.y + (bl.y - tl.y) * v;
      const rx = tr.x + (br.x - tr.x) * v;
      const ry = tr.y + (br.y - tr.y) * v;
      for (let x = 0; x < outW; x++) {
        const u = x / (outW - 1);
        const px = Math.min(src.width - 1, Math.max(0, Math.round(lx + (rx - lx) * u)));
        const py = Math.min(src.height - 1, Math.max(0, Math.round(ly + (ry - ly) * u)));
        const si = (py * src.width + px) * 4;
        const di = (y * outW + x) * 4;
        dst.data[di] = srcData.data[si];
        dst.data[di + 1] = srcData.data[si + 1];
        dst.data[di + 2] = srcData.data[si + 2];
        dst.data[di + 3] = 255;
      }
    }
    octx.putImageData(dst, 0, 0);
    const dataUrl = out.toDataURL("image/jpeg", 0.82);
    updateBookPreviews($("bookCoverUrl").value, dataUrl);
    closeModal("cropperModal");
  });
}

// ==================== DECOR MODAL ====================
function initDecorModal() {
  const grid = $("decorPickerGrid");
  grid.innerHTML = CURATED_DECOR.map((d) => `
    <button type="button" class="decor-choice" data-pick-decor="${d.id}">
      ${d.svg}
      <span>${d.label}</span>
    </button>
  `).join("");

  grid.querySelectorAll("[data-pick-decor]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.shelfOrder.push({ type: "decor", id: uid("dec"), decorType: btn.dataset.pickDecor });
      closeModal("decorModal");
      persistState();
    });
  });

  $("customDecorInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 260;
        const scale = Math.min(1, max / Math.max(img.width, img.height));
        const c = document.createElement("canvas");
        c.width = Math.round(img.width * scale);
        c.height = Math.round(img.height * scale);
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        state.shelfOrder.push({ type: "decor", id: uid("dec"), decorType: "custom", customData: c.toDataURL("image/png") });
        closeModal("decorModal");
        persistState();
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  });
}

// ==================== IMPORT / EXPORT ====================
// ==================== IMPORT / EXPORT ====================
function detectDelimiter(text) {
  const line = text.split(/\r?\n/).find((l) => l.trim().length > 0) || "";
  const counts = { ",": 0, ";": 0, "\t": 0 };
  let inQ = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') inQ = !inQ;
    else if (!inQ && ch in counts) counts[ch]++;
  }
  if (counts["\t"] > counts[","] && counts["\t"] >= counts[";"]) return "\t";
  if (counts[";"] > counts[","]) return ";";
  return ",";
}

function parseCsv(text) {
  const clean = String(text || "").replace(/^\uFEFF/, "");
  const delim = detectDelimiter(clean);
  const rows = [];
  let row = [], cell = "", inQ = false;
  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i], next = clean[i + 1];
    if (ch === '"' && inQ && next === '"') { cell += '"'; i++; }
    else if (ch === '"') inQ = !inQ;
    else if (ch === delim && !inQ) { row.push(cell.trim()); cell = ""; }
    else if ((ch === "\n" || ch === "\r") && !inQ) {
      if (ch === "\r" && next === "\n") i++;
      row.push(cell.trim());
      if (row.some((c) => c.length > 0)) rows.push(row);
      row = [];
      cell = "";
    } else cell += ch;
  }
  if (cell.length || row.length) {
    row.push(cell.trim());
    if (row.some((c) => c.length > 0)) rows.push(row);
  }
  return rows;
}

function findCol(headers, exactList, partialList = [], excludeList = []) {
  const exact = headers.findIndex((h) => exactList.includes(h));
  if (exact >= 0) return exact;
  return headers.findIndex((h) =>
    partialList.some((n) => h.includes(n)) &&
    !excludeList.some((ex) => h.includes(ex))
  );
}

function normalizeDate(raw = "") {
  const s = String(raw || "").trim();
  if (!s) return "";
  // ISO-like: 2025-04-12 or 2025/4/12
  let m = s.match(/^(\d{4})[\/\-](\d{1,2})[\/\-](\d{1,2})/);
  if (m) return `${m[1]}-${m[2].padStart(2, "0")}-${m[3].padStart(2, "0")}`;
  // Slash/dash: MM/DD/YYYY or DD/MM/YYYY (when first part is greater than 12)
  m = s.match(/^(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{4})$/);
  if (m) {
    const a = Number(m[1]), b = Number(m[2]);
    const month = a > 12 ? b : a;
    const day = a > 12 ? a : b;
    return `${m[3]}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }
  // Year only: 2024
  if (/^\d{4}$/.test(s)) return s;
  // Text date fallback (e.g., "Jan 12, 2025")
  if (/[a-z]/i.test(s)) {
    const d = new Date(s);
    if (!Number.isNaN(d.getTime())) {
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    }
  }
  return "";
}

function resolveStatus(rawShelf = "", dateFinished = "") {
  const s = String(rawShelf || "").toLowerCase().trim();
  if (s.includes("did not finish") || s.includes("did-not-finish") || /\bdnf\b/.test(s) || s.includes("abandon")) return "dnf";
  if (s.includes("currently") || s.includes("reading") || s.includes("in progress")) return "reading";
  if (s.includes("to-read") || s.includes("to read") || s.includes("want") || s.includes("tbr") || s.includes("unread") || s.includes("wishlist") || s.includes("queue")) return "tbr";
  if (/\bread\b/.test(s) || s.includes("finished") || s.includes("complete")) return "finished";
  return "finished";
}

function initBackupAndImport() {
  $("csvImportInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const rows = parseCsv(reader.result);
      if (rows.length < 2) { $("csvStatus").textContent = "CSV appears empty."; return; }

      const norm = (h) => h.toLowerCase().replace(/[^a-z0-9\s]+/g, " ").replace(/\s+/g, " ").trim();
      let headerRowIdx = -1;
      let headers = [];
      let iTitle = -1;

      for (let i = 0; i < Math.min(10, rows.length); i++) {
        const candidate = rows[i].map(norm);
        const tIdx = findCol(
          candidate,
          ["title", "book title", "book name", "book", "name", "novel", "work"],
          ["book title", "title"],
          ["subtitle"]
        );
        if (tIdx >= 0) {
          headerRowIdx = i;
          headers = candidate;
          iTitle = tIdx;
          break;
        }
      }

      if (headerRowIdx < 0) {
        const sample = rows[0].slice(0, 6).join(", ");
        $("csvStatus").textContent = `Could not find a Title column. Row 1 headers seen: ${sample || "(empty)"}`;
        return;
      }

      const iAuthor = findCol(headers, ["author", "authors", "writer", "author name"], ["author", "writer"]);
      const iRating = findCol(headers, ["my rating", "rating", "star rating", "stars", "score"], ["my rating", "star rating", "rating"]);
      const iPages = findCol(headers, ["number of pages", "page count", "total pages", "pages", "length"], ["number of pages", "page count", "pages"]);
      const iShelf = findCol(headers, ["exclusive shelf", "read status", "reading status", "status", "shelf", "state"], ["exclusive shelf", "read status", "reading status", "status", "shelf"]);
      const iReadDate = findCol(headers, ["date read", "last date read", "read date", "date finished", "finished date", "year read", "year finished", "completed", "finished"], ["date read", "date finished", "read date", "year read"], ["added", "publish"]);
      const iReview = findCol(headers, ["my review", "review", "notes", "thoughts", "comments"], ["my review", "notes", "review"]);
      const iIsbn13 = findCol(headers, ["isbn13", "isbn 13", "isbn uid"], ["isbn13", "isbn 13"]);
      const iIsbn = iIsbn13 >= 0 ? iIsbn13 : findCol(headers, ["isbn", "isbn10", "isbn 10"], ["isbn"]);

      let added = 0;
      for (let r = headerRowIdx + 1; r < rows.length; r++) {
        const line = rows[r];
        const title = line[iTitle];
        if (!title) continue;
        const dateFinished = iReadDate >= 0 ? normalizeDate(line[iReadDate]) : "";
        const status = resolveStatus(iShelf >= 0 ? line[iShelf] : "", dateFinished);
        const parsedPages = iPages >= 0 ? (parseInt(String(line[iPages] || "").replace(/[^0-9]/g, ""), 10) || 0) : 0;
        const isbn = iIsbn >= 0 ? String(line[iIsbn] || "").replace(/[^0-9X]/gi, "") : "";
        const rating = iRating >= 0 ? (parseFloat(String(line[iRating] || "").replace(",", ".")) || 0) : 0;
        const id = uid("csv");

        state.books.push({
          id,
          title,
          author: (iAuthor >= 0 && line[iAuthor]) || "Unknown Author",
          status,
          rating,
          currentPage: status === "finished" ? parsedPages : 0,
          totalPages: parsedPages,
          dateFinished,
          isReread: false,
          readCount: 1,
          genres: [],
          possession: "with-me",
          loanPerson: "",
          loanDate: "",
          spineColor: hashColor(title),
          coverUrl: isbn.length >= 10 ? `https://covers.openlibrary.org/b/isbn/${isbn}-M.jpg` : "",
          spineData: "",
          description: "",
          notes: (iReview >= 0 && line[iReview]) || "",
          createdAt: Date.now() - r
        });
        state.shelfOrder.push({ type: "book", id });
        added++;
      }

      const label = (i) => (i >= 0 ? headers[i] : "none");
      $("csvStatus").textContent = `Imported ${added} volumes. Mapped — status: ${label(iShelf)}, date: ${label(iReadDate)}, pages: ${label(iPages)}, isbn: ${label(iIsbn)}.`;
      persistState();
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  $("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `athenaeum-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    $("backupStatus").textContent = "Backup downloaded.";
  });

  $("jsonImportInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(reader.result);
        if (!Array.isArray(parsed.books)) throw new Error("Invalid format");
        state.books = parsed.books;
        state.shelfOrder = Array.isArray(parsed.shelfOrder) ? parsed.shelfOrder : [];
        state.yearlyGoal = Number(parsed.yearlyGoal) || 24;
        $("backupStatus").textContent = `Restored ${state.books.length} volumes.`;
        persistState();
      } catch {
        $("backupStatus").textContent = "Invalid backup JSON file.";
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });
}
// ==================== OPTIONAL CLOUD SYNC ====================
async function initCloudSync() {
  $("btnAuthStatus").addEventListener("click", () => openModal("authModal"));
  $("tabSignIn").addEventListener("click", () => setAuthMode("signin"));
  $("tabSignUp").addEventListener("click", () => setAuthMode("signup"));

  function setAuthMode(mode) {
    ui.authMode = mode;
    $("tabSignIn").classList.toggle("active", mode === "signin");
    $("tabSignUp").classList.toggle("active", mode === "signup");
    $("btnAuthSubmit").textContent = mode === "signin" ? "Sign In" : "Create Account";
    $("authError").classList.add("hidden");
  }

  if (!cloud.enabled) {
    $("authForm").addEventListener("submit", (e) => {
      e.preventDefault();
      $("authError").textContent = "Cloud Sync is in local-only mode. Add your Firebase keys to FIREBASE_CONFIG in app.js to enable multi-device sync.";
      $("authError").classList.remove("hidden");
    });
    return;
  }

  try {
    const [{ initializeApp }, authMod, fsMod] = await Promise.all([
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js"),
      import("https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js")
    ]);
    const app = initializeApp(FIREBASE_CONFIG);
    cloud.auth = authMod.getAuth(app);
    cloud.db = fsMod.getFirestore(app);
    cloud.fs = fsMod;

    authMod.onAuthStateChanged(cloud.auth, (user) => {
      cloud.user = user;
      if (cloud.unsub) { cloud.unsub(); cloud.unsub = null; }
      $("syncDot").className = `sync-dot ${user ? "online" : "offline"}`;
      $("syncLabel").textContent = user ? "Synced" : "Sync";
      $("authSignedOutView").classList.toggle("hidden", Boolean(user));
      $("authSignedInView").classList.toggle("hidden", !user);

      if (user) {
        $("authUserEmail").textContent = user.email;
        const ref = fsMod.doc(cloud.db, "libraries", user.uid);
        cloud.unsub = fsMod.onSnapshot(ref, (snap) => {
          if (snap.exists()) {
            const d = snap.data();
            state.books = Array.isArray(d.books) ? d.books : [];
            state.shelfOrder = Array.isArray(d.shelfOrder) ? d.shelfOrder : [];
            state.yearlyGoal = Number(d.yearlyGoal) || 24;
            reconcileShelfOrder();
            saveLocalState();
            renderAll();
          } else if (state.books.length) {
            $("localMigrateCount").textContent = `${state.books.length} volumes`;
            $("localMigrateBox").classList.remove("hidden");
          }
        });
      }
    });

    $("authForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      $("authError").classList.add("hidden");
      const email = $("authEmail").value.trim();
      const pass = $("authPassword").value;
      try {
        if (ui.authMode === "signin") await authMod.signInWithEmailAndPassword(cloud.auth, email, pass);
        else await authMod.createUserWithEmailAndPassword(cloud.auth, email, pass);
      } catch (err) {
        $("authError").textContent = err.message.replace("Firebase: ", "");
        $("authError").classList.remove("hidden");
      }
    });

    $("btnMigrateLocal").addEventListener("click", async () => {
      await persistState();
      $("localMigrateBox").classList.add("hidden");
      $("migrateStatus").textContent = "Local library uploaded to cloud.";
    });

    $("btnSignOut").addEventListener("click", () => authMod.signOut(cloud.auth));
  } catch (err) {
    console.warn("Firebase failed to initialize:", err);
  }
}

// ==================== WIRE UP EVENTS ====================
function initEvents() {
  $("btnAddManual").addEventListener("click", () => openBookModal(null));
  $("btnEditGoal").addEventListener("click", () => {
    const val = prompt(`Set your ${CURRENT_YEAR} reading goal (number of books):`, String(state.yearlyGoal));
    const num = parseInt(val, 10);
    if (num > 0 && num <= 1000) {
      state.yearlyGoal = num;
      persistState();
    }
  });
  $("btnShuffleHomeRecs").addEventListener("click", () => loadHomeRecommendations(true));

  // Shelf controls
  $("shelfFilterChips").querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      ui.shelfFilter = chip.dataset.shelfFilter;
      $("shelfFilterChips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderBookcase();
    });
  });
  $("btnAddDecor").addEventListener("click", () => openModal("decorModal"));
  $("btnArrangeMode").addEventListener("click", () => {
    ui.arrangeMode = !ui.arrangeMode;
    $("btnArrangeMode").classList.toggle("active-toggle", ui.arrangeMode);
    $("btnArrangeMode").textContent = ui.arrangeMode ? "Done" : "Rearrange";
    $("arrangeHint").classList.toggle("hidden", !ui.arrangeMode);
    renderBookcase();
  });

  // Catalogue filters
  $("catSearch").addEventListener("input", (e) => { ui.catSearch = e.target.value; renderCatalogue(); });
  $("catStatusChips").querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      ui.catStatus = chip.dataset.catStatus;
      $("catStatusChips").querySelectorAll(".chip").forEach((c) => c.classList.toggle("active", c === chip));
      renderCatalogue();
    });
  });
  $("catPossessionFilter").addEventListener("change", (e) => { ui.catPossession = e.target.value; renderCatalogue(); });
  $("catSort").addEventListener("change", (e) => { ui.catSort = e.target.value; renderCatalogue(); });

  // Discover
  $("discoverForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const q = $("discoverInput").value.trim();
    if (q) searchDiscover(q);
  });
  $("btnClearDiscover").addEventListener("click", () => {
    $("discoverSearchArea").classList.add("hidden");
    $("discoverSuggestionsArea").classList.remove("hidden");
    $("discoverInput").value = "";
  });
  $("discoverMoodChips").querySelectorAll(".chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      ui.discoverSubject = chip.dataset.subject;
      setActiveDiscoverChip(ui.discoverSubject);
      loadDiscoverSuggestions(ui.discoverSubject);
    });
  });
  $("btnShuffleDiscover").addEventListener("click", () => loadDiscoverSuggestions(ui.discoverSubject, true));

  document.querySelectorAll("[data-add-status]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const b = ui.activeDiscoverBook;
      if (!b) return;
      const status = btn.dataset.addStatus;
      const id = uid("bk");
      state.books.unshift({
        id,
        title: b.title,
        author: b.author,
        status,
        rating: 0,
        currentPage: status === "finished" ? (b.pages || 300) : 0,
        totalPages: b.pages || 300,
        dateFinished: status === "finished" ? new Date().toISOString().slice(0, 10) : "",
        isReread: false,
        readCount: 1,
        genres: (b.subjects || []).slice(0, 3),
        possession: "with-me",
        loanPerson: "",
        loanDate: "",
        spineColor: hashColor(b.title),
        coverUrl: b.coverUrl || "",
        spineData: "",
        description: b.description || "",
        notes: "",
        createdAt: Date.now()
      });
      state.shelfOrder.push({ type: "book", id });
      closeModal("discoverModal");
      persistState();
    });
  });

  // Book form
  $("bookPossession").addEventListener("change", toggleLoanFields);
  $("bookForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const existingId = $("bookId").value;
    const bookObj = {
      id: existingId || uid("bk"),
      title: $("bookTitle").value.trim(),
      author: $("bookAuthor").value.trim(),
      status: $("bookStatus").value,
      spineColor: $("bookSpineColor").value,
      currentPage: Number($("bookCurrentPage").value) || 0,
      totalPages: Number($("bookTotalPages").value) || 0,
      rating: Number($("bookRating").value) || 0,
      dateFinished: $("bookDateFinished").value,
      isReread: $("bookIsReread").checked,
      readCount: Number($("bookReadCount").value) || 1,
      genres: $("bookGenres").value.split(",").map((s) => s.trim()).filter(Boolean),
      possession: $("bookPossession").value,
      loanPerson: $("bookLoanPerson").value.trim(),
      loanDate: $("bookLoanDate").value,
      description: $("bookDescription").value.trim(),
      notes: $("bookNotes").value.trim(),
      coverUrl: $("bookCoverUrl").value.trim(),
      spineData: $("bookSpineData").value,
      createdAt: Date.now()
    };

    if (existingId) {
      const idx = state.books.findIndex((b) => b.id === existingId);
      if (idx !== -1) {
        bookObj.createdAt = state.books[idx].createdAt || Date.now();
        state.books[idx] = bookObj;
      }
    } else {
      state.books.unshift(bookObj);
      state.shelfOrder.push({ type: "book", id: bookObj.id });
    }
    closeModal("bookModal");
    persistState();
  });

  $("btnDeleteBook").addEventListener("click", () => {
    const id = $("bookId").value;
    if (!id || !confirm("Remove this volume from your library?")) return;
    state.books = state.books.filter((b) => b.id !== id);
    state.shelfOrder = state.shelfOrder.filter((i) => !(i.type === "book" && i.id === id));
    closeModal("bookModal");
    persistState();
  });

  window.addEventListener("resize", () => {
    if (ui.view === "shelf") renderBookcase();
  });
}

function renderAll() {
  renderHome();
  renderBookcase();
  renderCatalogue();
  renderStats();
}

// ==================== BOOT ====================
function boot() {
  initTheme();
  loadLocalState();
  buildStarPicker();
  initNavigation();
  initEvents();
  initCropper();
  initDecorModal();
  initBackupAndImport();
  initCloudSync();
  renderAll();
  loadHomeRecommendations(false);
}

boot();
