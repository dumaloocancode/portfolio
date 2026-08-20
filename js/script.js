/* =========================================================================
   PortfolioXP — script.js
   -------------------------------------------------------------------------
   EVERYTHING you'd want to update (bio, skills, experience, projects,
   academics, certifications, contact info) lives in PORTFOLIO_DATA below.
   Edit the values in this one object — the rest of the file just renders
   whatever is in here into HTML. No DOM-diving required.
   ========================================================================= */

const PORTFOLIO_DATA = {

  identity: {
    name: "Parthsarathi Dwivedi",
    githubHandle: "dumaloocancode",
    githubUrl: "https://github.com/dumaloocancode",
    email: "01psdwivedii@gmail.com",
    phone: "+91-8779175139",
    title: "Systems Wizard · Full-Stack Sorcerer-in-Training",
    tagline: "He Who Must Not Be Interrupted Mid-Compile.",
    avatar: "🧙‍♂️"
  },

  // Shown in the "About Me.exe" window.
  about: [
    "Enrolled in two degrees at once — a B.S. in Data Science &amp; Applications from IIT Madras and a B.E. in Computer Science (AI/ML, Hons.) from Chandigarh University — because apparently one Time-Turner wasn't enough, and neither was one transcript.",
    "By day: mild-mannered student. By night: someone who once tuned a lock-free queue so aggressively the throughput graph looked like it had been hit with a Confundus Charm — the server ran roughly <strong>10x faster</strong>, and the on-call engineer still refers to it only as \"the incident.\"",
    "Equally comfortable down in raw POSIX sockets and epoll loops (the systems-programming equivalent of wandless magic) and up in a FastAPI backend humming behind a React frontend. Also dabbles in ML, spreadsheets that lie less than they used to, and Chrome extensions that make the internet marginally kinder.",
    "Currently accepting internships, full-time roles, and any excuse to explain why a Directed Acyclic Graph is basically a family tree where nobody is allowed to be their own ancestor."
  ],

  skills: [
    {
      name: "Languages",
      blurb: "The incantations. Spoken fluently, occasionally shouted at a terminal.",
      items: ["C++ (C++20)", "C", "Python", "TypeScript/JavaScript", "SQL"]
    },
    {
      name: "Systems",
      blurb: "Where the real dark arts live — no garbage collector to save you.",
      items: ["Linux systems programming", "POSIX sockets", "epoll", "Multithreading & concurrency", "Lock-free data structures", "Memory management", "CMake", "Git"]
    },
    {
      name: "Backend & Data",
      blurb: "Plumbing that mostly doesn't leak.",
      items: ["FastAPI", "Flask", "Node.js", "Express", "PostgreSQL", "SQLite", "REST APIs"]
    },
    {
      name: "ML & Analytics",
      blurb: "Divination, but with cross-validation.",
      items: ["pandas", "NumPy", "scikit-learn", "Matplotlib", "LightGBM/XGBoost"]
    },
    {
      name: "Cloud & Tooling",
      blurb: "The owl-post system. Ships things while I sleep.",
      items: ["AWS", "Docker", "GitHub Actions", "Linux", "VS Code"]
    },
    {
      name: "Frontend",
      blurb: "Where the magic becomes visible to Muggles.",
      items: ["React / React Native", "Expo", "TailwindCSS", "shadcn/ui"]
    }
  ],

  experience: [
    {
      company: "Evify Systems",
      role: "Software Engineer Intern",
      duration: "Feb 2025 – Jul 2025",
      bullets: [
        "Conjured a cross-platform mobile app in Expo + TypeScript for an auction-based marketplace — listing creation, bid placement, and real-time auction state on iOS and Android, from a single spellbook (codebase).",
        "Built the companion web app and designed the PostgreSQL schema behind users, listings, bids, and transaction history, including query patterns for bid history and auction closure that don't collapse under pressure.",
        "Deployed and operated the backend on AWS — environment configuration, storage for user-uploaded media, and release builds for both platforms, with zero incidents involving actual dragons."
      ],
      tags: ["software-architecture"]
    },
    {
      company: "United Nations Association – Orange County (UNA-OC)",
      role: "Volunteer",
      duration: "May 2024 – Jan 2025",
      bullets: [
        "Maintained the organisation's public website — content updates and layout changes for an international non-profit audience, handled with the quiet diligence of someone who knows a broken &lt;div&gt; is basically a curse on the whole page."
      ],
      tags: []
    }
  ],

  projects: [
    {
      name: "Quacky",
      tech: "C++20, Flex, Bison, CMake",
      duration: "Ongoing",
      bullets: [
        "Building a cross-platform build system in C++20 with a custom Target–Dependency model, parsed via a Flex/Bison lexer-parser front end — basically teaching the compiler to read Latin.",
        "Implemented a Directed Acyclic Graph engine with topological sort to compute optimal build order and catch circular dependencies before they catch you.",
        "Designing a multi-threaded task scheduler with a work-stealing thread pool for parallel builds, plus content-hash-based caching so unchanged targets sit this one out."
      ],
      tags: ["software-architecture"]
    },
    {
      name: "De-slexia",
      tech: "JavaScript, Chrome Extension APIs",
      duration: "May 2025",
      bullets: [
        "Published a Chrome extension for reading accessibility — live font resizing, dark mode, dyslexia-friendly font substitution, and in-browser text-to-speech — adopted by <strong>300+ users</strong> across multiple geographies.",
        "Built a dynamic link-preview system using iframe injection and event-based toggles — Ctrl+Shift+Click to peek at a destination without leaving the page, like a Marauder's Map for the web.",
        "Used Chrome's scripting API for DOM manipulation and Local Storage for cross-session state persistence — memory that actually remembers."
      ],
      tags: ["software-architecture"]
    },
    {
      name: "Supply Chain & Sales Analytics",
      tech: "B2B Capital Equipment Manufacturer · Python, Excel",
      duration: "Feb 2026 – Jun 2026",
      bullets: [
        "Digitised and analysed 3,138 BOM components and 187 sales inquiries for an industrial machinery firm running on no reorder points, no demand forecasting, and procurement powered entirely by managerial intuition.",
        "Applied ABC–SDE inventory classification to reveal that 20% of components drove 80% (₹3.3 Cr) of procurement spend, and isolated 13 high-value/scarce items acting as single points of failure — the supply-chain equivalent of keeping all seven Horcruxes in one drawer.",
        "Built EMA and SMA time-series forecasts on monthly revenue, quantifying a seasonal swing from ₹1 Cr+ summer peaks to sub-₹40L winter troughs, and converted it into concrete procurement trigger months.",
        "Recommendations targeted roughly ₹70L in avoidable capital lock-up and carrying cost, alongside a root-cause analysis tracing a 79% quotation-stage drop-off to the absence of zone-based pricing — the dragon guarding the gold turned out to be a missing pricing sheet."
      ],
      tags: ["business-analytics", "supply-chain"]
    },
    {
      name: "QuizCraft",
      tech: "Python, Flask, SQLAlchemy, SQLite, Jinja2",
      duration: "Feb 2025",
      bullets: [
        "Full-stack web application for student exam preparation with authenticated user accounts, quiz attempts, and per-user progress tracking — O.W.L.s, but for anyone, and without the mortal peril."
      ],
      tags: ["software-architecture"]
    }
  ],

  academics: [
    {
      school: "Indian Institute of Technology Madras",
      degree: "B.S. Data Science and Applications",
      duration: "Expected May 2027",
      note: "Pursued concurrently with the degree below, because sleep is a renewable resource. Allegedly."
    },
    {
      school: "Chandigarh University",
      degree: "B.E. Computer Science and Engineering, Specialization in AI/ML (Hons.)",
      duration: "2021 – May 2025",
      note: "Four years, one Honours tag, and a stubborn refusal to let a neural network have the last word."
    }
  ],

  certifications: [
    "Google Data Analytics Professional Certificate (2023)",
    "Advanced Machine Learning on Google Cloud (2023)"
  ],

  // Powers the "Spellbook Specialties" window — pulls matching projects/
  // experience by tag, so adding a new tagged item elsewhere updates this
  // automatically. Tag keys must match the `tags` arrays used above.
  specialties: [
    {
      tag: "business-analytics",
      icon: "📊",
      title: "Business Analytics",
      blurb: "Turning \"we think\" into \"we know\" — with receipts."
    },
    {
      tag: "supply-chain",
      icon: "📦",
      title: "Supply Chain Optimization",
      blurb: "Finding the single points of failure before they find you."
    },
    {
      tag: "software-architecture",
      icon: "🏗️",
      title: "Modern Software Architecture",
      blurb: "Systems built to survive contact with production."
    }
  ]
};

// =========================================================================
// STICKERS_DATA — the desktop-sticker layer (sticky notes + easter-egg
// copy). Edit freely; notes can be added/removed and the layout re-renders.
//
// Two assets referenced elsewhere aren't included (no tool here can save a
// pasted chat image to disk) — drop them in and they're picked up
// automatically, nothing else to wire up:
//   assets/wallpaper.jpg — the desktop background (see #wallpaper in style.css)
//   assets/cat.png        — the pixel cat by the taskbar
// =========================================================================

const STICKERS_DATA = {

  // top/left are CSS percentages (relative to the desktop); tilt is a CSS
  // rotation value. tone must be one of: yellow, pink, blue, green.
  notes: [
    { title: "Note Pad", tone: "pink", top: "46%", left: "81%", tilt: "3deg",
      body: "THE MORE YOU KNOW,\nTHE MORE YOU KNOW\nYOU DON'T KNOW.\n(CMake docs, mostly)" },
    { title: "Note Pad", tone: "blue", top: "28%", left: "76%", tilt: "-2deg",
      body: "REMINDER TO SELF:\nlock-free != lock-proof" }
  ],

  // Messages for the cascading error stack triggered by the "escape the
  // simulation" button — spawned in order, staggered slightly.
  cascadeMessages: [
    "Reality.exe has stopped responding.",
    "Fatal Exception 0xC0FFEE: You clicked it anyway.",
    "The simulation has detected an unauthorized escape attempt.",
    "Error 404: Free Will not found.",
    "This is fine. This is fine. This is fine.",
    "Final Notice: there is no Abort. There is only Retry."
  ],

  // What the snail sticker's "help" button opens as a new sticky note.
  snailHelpReply: {
    tone: "blue",
    body: "you and me both\nstranger, you and\nme both"
  }
};

// =========================================================================
// WINDOW CONFIGURATION — one entry per desktop icon / app window.
// Position (x/y) is a starting offset; windows cascade further via index.
// =========================================================================

const WINDOWS_CONFIG = [
  { id: "about",       icon: "🧙", label: "About Me.exe",        title: "AboutMe.exe — Character Sheet", w: 520, h: 420, render: renderAbout },
  { id: "skills",      icon: "📜", label: "Skills.exe",          title: "Skills.exe — Spell Inventory",   w: 620, h: 460, render: renderSkills },
  { id: "experience",  icon: "💼", label: "Experience.exe",      title: "Experience.exe — Field Notes",   w: 600, h: 460, render: renderExperience },
  { id: "projects",    icon: "🧪", label: "Projects.exe",        title: "Projects.exe — Potions Lab",     w: 640, h: 500, render: renderProjects },
  { id: "specialties", icon: "⭐", label: "Specialties.exe",     title: "Specialties.exe — Core Skills",  w: 620, h: 440, render: renderSpecialties },
  { id: "academics",   icon: "🎓", label: "Academics.exe",       title: "Academics.exe — Diploma Case",   w: 560, h: 400, render: renderAcademics },
  { id: "contact",     icon: "🦉", label: "Send an Owl.exe",     title: "Contact.exe — Owl Post",         w: 480, h: 340, render: renderContact }
];

// =========================================================================
// RENDER FUNCTIONS — pure functions: data in, HTML string out.
// =========================================================================

function renderAbout() {
  const id = PORTFOLIO_DATA.identity;
  const paragraphs = PORTFOLIO_DATA.about.map(p => `<p>${p}</p>`).join("");
  return `
    <h2>${id.avatar} ${id.name}</h2>
    <p class="tagline">${id.title} — "${id.tagline}"</p>
    ${paragraphs}
  `;
}

function renderSkills() {
  const cards = PORTFOLIO_DATA.skills.map(cat => `
    <div class="skill-card">
      <h3>${cat.name}</h3>
      <p class="blurb">${cat.blurb}</p>
      <div class="chip-list">
        ${cat.items.map(item => `<span class="chip">${item}</span>`).join("")}
      </div>
    </div>
  `).join("");
  return `
    <h2>📜 Spell Inventory</h2>
    <div class="skills-grid">${cards}</div>
  `;
}

function renderExperience() {
  const entries = PORTFOLIO_DATA.experience.map(job => `
    <div class="entry-block">
      <div class="entry-header">
        <h3>${job.company}</h3>
        <span class="entry-duration">${job.duration}</span>
      </div>
      <div class="entry-meta">${job.role}</div>
      <ul>${job.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
    </div>
  `).join("");
  return `<h2>💼 Field Notes</h2>${entries}`;
}

function renderProjects() {
  const tagLabels = {
    "business-analytics": "📊 Business Analytics",
    "supply-chain": "📦 Supply Chain",
    "software-architecture": "🏗️ Software Architecture"
  };
  const entries = PORTFOLIO_DATA.projects.map(proj => `
    <div class="entry-block">
      <div class="entry-header">
        <h3>${proj.name}</h3>
        <span class="entry-duration">${proj.duration}</span>
      </div>
      <div class="entry-meta">${proj.tech}</div>
      <ul>${proj.bullets.map(b => `<li>${b}</li>`).join("")}</ul>
      ${proj.tags && proj.tags.length ? `<div class="tag-row">${proj.tags.map(t => `<span class="tag-chip">${tagLabels[t] || t}</span>`).join("")}</div>` : ""}
    </div>
  `).join("");
  return `<h2>🧪 Potions Lab</h2>${entries}`;
}

function renderSpecialties() {
  const pool = [...PORTFOLIO_DATA.projects, ...PORTFOLIO_DATA.experience];
  const cards = PORTFOLIO_DATA.specialties.map(spec => {
    const matches = pool.filter(item => item.tags && item.tags.includes(spec.tag));
    const list = matches.length
      ? matches.map(item => {
          const name = item.name || item.company;
          const summary = (item.bullets && item.bullets[0]) || "";
          return `<li><strong>${name}</strong> — ${summary}</li>`;
        }).join("")
      : `<li>Nothing filed under this tag yet — check back after the next expedition.</li>`;
    return `
      <div class="specialty-card">
        <h3>${spec.icon} ${spec.title}</h3>
        <p class="tagline">${spec.blurb}</p>
        <ul>${list}</ul>
      </div>
    `;
  }).join("");
  return `
    <h2>⭐ Core Specialties</h2>
    <p>Pulled live from Projects.exe and Experience.exe — tag something and it shows up here automatically.</p>
    <div class="specialty-grid">${cards}</div>
  `;
}

function renderAcademics() {
  const entries = PORTFOLIO_DATA.academics.map(a => `
    <div class="entry-block">
      <div class="entry-header">
        <h3>${a.school}</h3>
        <span class="entry-duration">${a.duration}</span>
      </div>
      <div class="entry-meta">${a.degree}</div>
      <p style="margin:0;font-style:italic;">${a.note}</p>
    </div>
  `).join("");
  const certs = PORTFOLIO_DATA.certifications.map(c => `<li>${c}</li>`).join("");
  return `
    <h2>🎓 Diploma Case</h2>
    ${entries}
    <h2 style="margin-top:18px;">🏅 Certifications</h2>
    <ul>${certs}</ul>
  `;
}

function renderContact() {
  const id = PORTFOLIO_DATA.identity;
  return `
    <h2>🦉 Owl Post</h2>
    <p>Fastest by email. Slowest by literal owl, but we keep that option open for tradition.</p>
    <ul class="contact-list">
      <li>✉️ <a href="mailto:${id.email}">${id.email}</a></li>
      <li>📞 <a href="tel:${id.phone}">${id.phone}</a></li>
      <li>🐙 <a href="${id.githubUrl}" target="_blank" rel="noopener noreferrer">github.com/${id.githubHandle}</a></li>
    </ul>
    <p style="font-style:italic;color:#6b5a2e;">Response time may vary depending on weather over the Atlantic.</p>
  `;
}

// =========================================================================
// WINDOW MANAGER
// =========================================================================

const windowsContainer = document.getElementById("windows-container");
const taskbarApps = document.getElementById("taskbar-apps");
const openWindows = new Map(); // id -> { el, minimized, maximized, prevRect }
let zCounter = 10;

function getConfig(id) {
  return WINDOWS_CONFIG.find(w => w.id === id);
}

function createWindowElement(cfg, index) {
  const el = document.createElement("div");
  el.className = "xp-window hidden";
  el.id = `window-${cfg.id}`;
  el.setAttribute("role", "dialog");
  el.setAttribute("aria-label", cfg.title);

  const cascade = 26 * (index % 6);
  const startX = Math.min(70 + cascade, Math.max(20, window.innerWidth - cfg.w - 20));
  const startY = Math.min(50 + cascade, Math.max(20, window.innerHeight - cfg.h - 90));
  el.style.left = `${startX}px`;
  el.style.top = `${startY}px`;
  el.style.width = `${cfg.w}px`;
  el.style.height = `${cfg.h}px`;

  el.innerHTML = `
    <div class="title-bar">
      <div class="title-left">
        <span class="title-icon">${cfg.icon}</span>
        <span class="title-text">${cfg.title}</span>
      </div>
      <div class="title-bar-btns">
        <button type="button" class="win-btn min" title="Minimize" aria-label="Minimize">_</button>
        <button type="button" class="win-btn max" title="Maximize" aria-label="Maximize">□</button>
        <button type="button" class="win-btn close" title="Close" aria-label="Close">✕</button>
      </div>
    </div>
    <div class="window-body">${cfg.render()}</div>
  `;

  windowsContainer.appendChild(el);

  // Dragging via the title bar — plain mousedown/mousemove/mouseup on the
  // document (rather than setPointerCapture on the title bar) so it keeps
  // working reliably inside embedded preview browsers.
  const titleBar = el.querySelector(".title-bar");
  let dragStart = null;

  titleBar.addEventListener("mousedown", (e) => {
    if (e.target.closest(".win-btn")) return;
    if (openWindows.get(cfg.id).maximized) return;
    const rect = el.getBoundingClientRect();
    dragStart = { offsetX: e.clientX - rect.left, offsetY: e.clientY - rect.top };
    bringToFront(cfg.id);
    e.preventDefault();
  });

  document.addEventListener("mousemove", (e) => {
    if (!dragStart) return;
    const maxX = window.innerWidth - 80;
    const maxY = window.innerHeight - 42 - 30;
    const nx = Math.min(Math.max(0, e.clientX - dragStart.offsetX), maxX);
    const ny = Math.min(Math.max(0, e.clientY - dragStart.offsetY), maxY);
    el.style.left = `${nx}px`;
    el.style.top = `${ny}px`;
  });
  document.addEventListener("mouseup", () => { dragStart = null; });

  el.addEventListener("mousedown", (e) => {
    if (e.target.closest(".win-btn")) return;
    bringToFront(cfg.id);
  });

  el.querySelector(".win-btn.close").addEventListener("click", (e) => {
    e.stopPropagation();
    closeWindow(cfg.id);
  });
  el.querySelector(".win-btn.min").addEventListener("click", (e) => {
    e.stopPropagation();
    minimizeWindow(cfg.id);
  });
  el.querySelector(".win-btn.max").addEventListener("click", (e) => {
    e.stopPropagation();
    toggleMaximize(cfg.id);
  });

  return el;
}

function ensureWindow(id) {
  if (openWindows.has(id)) return openWindows.get(id);
  const cfg = getConfig(id);
  const index = WINDOWS_CONFIG.findIndex(w => w.id === id);
  const el = createWindowElement(cfg, index);
  const state = { el, minimized: false, maximized: false, prevRect: null };
  openWindows.set(id, state);
  return state;
}

function openWindow(id) {
  const state = ensureWindow(id);
  state.el.classList.remove("hidden");
  state.minimized = false;
  bringToFront(id);
  syncTaskbar();
  closeStartMenu();
}

function closeWindow(id) {
  const state = openWindows.get(id);
  if (!state) return;
  state.el.classList.add("hidden");
  openWindows.delete(id);
  state.el.remove();
  syncTaskbar();
}

function minimizeWindow(id) {
  const state = openWindows.get(id);
  if (!state) return;
  state.el.classList.add("hidden");
  state.minimized = true;
  syncTaskbar();
}

function toggleMaximize(id) {
  const state = openWindows.get(id);
  if (!state) return;
  if (state.maximized) {
    state.el.classList.remove("maximized");
    if (state.prevRect) {
      state.el.style.left = state.prevRect.left;
      state.el.style.top = state.prevRect.top;
      state.el.style.width = state.prevRect.width;
      state.el.style.height = state.prevRect.height;
    }
    state.maximized = false;
  } else {
    state.prevRect = {
      left: state.el.style.left, top: state.el.style.top,
      width: state.el.style.width, height: state.el.style.height
    };
    state.el.classList.add("maximized");
    state.maximized = true;
  }
  bringToFront(id);
}

function bringToFront(id) {
  const state = openWindows.get(id);
  if (!state) return;
  zCounter += 1;
  state.el.style.zIndex = zCounter;
  syncTaskbar(id);
}

function toggleWindowFromTaskbar(id) {
  const state = openWindows.get(id);
  if (!state) return;
  if (state.minimized || state.el.classList.contains("hidden")) {
    state.el.classList.remove("hidden");
    state.minimized = false;
    bringToFront(id);
  } else {
    minimizeWindow(id);
  }
}

function syncTaskbar(activeId) {
  taskbarApps.innerHTML = "";
  const topId = activeId || getTopWindowId();
  openWindows.forEach((state, id) => {
    const cfg = getConfig(id);
    const btn = document.createElement("button");
    btn.className = "taskbar-app" + (!state.minimized && id === topId ? " active" : "");
    btn.setAttribute("role", "tab");
    btn.innerHTML = `<span class="glyph">${cfg.icon}</span><span class="lbl">${cfg.label}</span>`;
    btn.addEventListener("click", () => toggleWindowFromTaskbar(id));
    taskbarApps.appendChild(btn);
  });
}

function getTopWindowId() {
  let top = null, topZ = -1;
  openWindows.forEach((state, id) => {
    const z = parseInt(state.el.style.zIndex || "0", 10);
    if (!state.minimized && z > topZ) { topZ = z; top = id; }
  });
  return top;
}

// =========================================================================
// DESKTOP ICONS
// =========================================================================

function buildDesktopIcons() {
  const container = document.getElementById("desktop-icons");
  WINDOWS_CONFIG.forEach(cfg => {
    const btn = document.createElement("button");
    btn.className = "desktop-icon";
    btn.innerHTML = `<span class="icon-glyph">${cfg.icon}</span><span class="icon-label">${cfg.label}</span>`;
    btn.addEventListener("click", () => openWindow(cfg.id));
    container.appendChild(btn);
  });

  const bin = document.createElement("button");
  bin.className = "desktop-icon";
  bin.innerHTML = `<span class="icon-glyph">🗑️</span><span class="icon-label">Recycle Bin</span>`;
  bin.addEventListener("click", triggerRecycleBinEasterEgg);
  container.appendChild(bin);
}

// =========================================================================
// STICKY NOTES — draggable Post-its. Predefined ones come from
// STICKERS_DATA.notes; spawnStickyNote() is also used by the snail-help
// easter egg below to drop a new one on demand.
// =========================================================================

function spawnStickyNote(note) {
  const container = document.getElementById("sticky-notes");
  const el = document.createElement("div");
  el.className = `sticky-note tone-${note.tone}`;
  el.style.left = note.left;
  el.style.top = note.top;
  el.style.setProperty("--tilt", note.tilt || "-3deg");
  zCounter += 1;
  el.style.zIndex = zCounter;
  el.innerHTML = `
    <div class="sticky-note-title">${note.title || "Note Pad"}</div>
    <div class="sticky-note-body">${note.body}</div>
  `;
  container.appendChild(el);
  makeStickyDraggable(el);
  return el;
}

function buildStickyNotes() {
  STICKERS_DATA.notes.forEach(note => spawnStickyNote(note));
}

function makeStickyDraggable(el) {
  const handle = el.querySelector(".sticky-note-title");
  let dragStart = null;

  handle.addEventListener("mousedown", (e) => {
    const rect = el.getBoundingClientRect();
    dragStart = { offsetX: e.clientX - rect.left, offsetY: e.clientY - rect.top };
    zCounter += 1;
    el.style.zIndex = zCounter;
    e.preventDefault();
  });
  document.addEventListener("mousemove", (e) => {
    if (!dragStart) return;
    const maxX = window.innerWidth - 60;
    const maxY = window.innerHeight - 42 - 40;
    const nx = Math.min(Math.max(0, e.clientX - dragStart.offsetX), maxX);
    const ny = Math.min(Math.max(0, e.clientY - dragStart.offsetY), maxY);
    el.style.left = `${nx}px`;
    el.style.top = `${ny}px`;
  });
  document.addEventListener("mouseup", () => { dragStart = null; });
}

// =========================================================================
// "ESCAPE THE SIMULATION" — the button lands in a random spot on the
// desktop every visit (never over the icon column) and, when clicked,
// spawns a cascading stack of Windows-95-style error dialogs
// (STICKERS_DATA.cascadeMessages). Each one covers the last, so in
// practice only the topmost is reachable; its Abort button (like every
// dialog's, for keyboard/screen-reader users who can still tab to a
// covered one) closes the whole stack at once.
// =========================================================================

function buildEscapeSim() {
  const block = document.getElementById("escape-sim-block");
  const btn = document.getElementById("escape-sim-btn");
  positionEscapeSim(block);
  btn.addEventListener("click", triggerCascadingError);
}

function positionEscapeSim(block) {
  // Rather than tracking exact collision boxes for every other sticker
  // (which shift with viewport size), it picks randomly inside a safe
  // rectangle that's already clear of all of them: right of the icon
  // column, below the too-blessed/snail stickers, left of the sticky
  // notes, and above the taskbar.
  const iconZoneWidth = 110;
  const taskbarHeight = 42;
  const margin = 14;

  const w = block.offsetWidth || 190;
  const h = block.offsetHeight || 80;

  const minLeft = iconZoneWidth + margin;
  const maxLeft = Math.max(minLeft, window.innerWidth * 0.58 - w);
  const minTop = Math.max(260, window.innerHeight * 0.32);
  const maxTop = Math.max(minTop, window.innerHeight - taskbarHeight - h - margin);

  const left = minLeft + Math.random() * (maxLeft - minLeft);
  const top = minTop + Math.random() * (maxTop - minTop);

  block.style.left = `${Math.round(left)}px`;
  block.style.top = `${Math.round(top)}px`;
}

let cascadeStack = null;

function triggerCascadingError() {
  if (cascadeStack) cascadeStack.remove();

  const stack = document.createElement("div");
  stack.id = "cascade-error-stack";
  document.body.appendChild(stack);
  cascadeStack = stack;

  const closeAll = () => {
    stack.remove();
    if (cascadeStack === stack) cascadeStack = null;
  };

  const baseX = Math.max(30, window.innerWidth / 2 - 180);
  const baseY = Math.max(30, window.innerHeight / 2 - 220);

  STICKERS_DATA.cascadeMessages.forEach((msg, i) => {
    setTimeout(() => {
      if (cascadeStack !== stack) return; // stack was already dismissed
      const dlg = document.createElement("div");
      dlg.className = "win95-dialog";
      dlg.style.left = `${baseX + i * 26}px`;
      dlg.style.top = `${baseY + i * 24}px`;
      zCounter += 1;
      dlg.style.zIndex = zCounter;
      dlg.innerHTML = `
        <div class="win95-titlebar">
          <span class="win95-title">Windows 95 error</span>
          <span class="win95-close">✕</span>
        </div>
        <div class="win95-body">
          <p class="win95-msg">${msg}</p>
          <div class="win95-buttons">
            <button type="button" class="win95-btn abort">Abort</button>
            <button type="button" class="win95-btn">Retry</button>
            <button type="button" class="win95-btn">Ignore</button>
          </div>
        </div>
      `;
      dlg.querySelector(".win95-close").addEventListener("click", closeAll);
      dlg.querySelector(".win95-btn.abort").addEventListener("click", closeAll);
      dlg.querySelectorAll(".win95-btn:not(.abort)").forEach(btn => {
        btn.addEventListener("click", () => {
          dlg.animate(
            [{ transform: "translateX(0)" }, { transform: "translateX(-6px)" },
             { transform: "translateX(6px)" }, { transform: "translateX(0)" }],
            { duration: 240 }
          );
        });
      });
      stack.appendChild(dlg);
      playTone(210 + i * 18, 0, 0.1, "square", 0.05);
    }, i * 220);
  });
}

// =========================================================================
// SNAIL "WINDOWS 95 ERROR" STICKER — its real help button opens a sticky
// note instead of an overlay hack, and its close (✕) tucks the sticker
// away like a normal window close.
// =========================================================================

function buildSnailHelpSticker() {
  const sticker = document.getElementById("snail-help-sticker");
  document.getElementById("snail-close-btn").addEventListener("click", () => {
    sticker.classList.add("hidden");
  });

  document.getElementById("snail-help-btn").addEventListener("click", () => {
    const existing = document.getElementById("snail-reply-note");
    if (existing) {
      zCounter += 1;
      existing.style.zIndex = zCounter;
      return;
    }
    const note = spawnStickyNote({
      title: "Note Pad",
      tone: STICKERS_DATA.snailHelpReply.tone,
      body: STICKERS_DATA.snailHelpReply.body,
      left: "13%",
      top: "38%",
      tilt: "-3deg"
    });
    note.id = "snail-reply-note";
  });
}

// =========================================================================
// START MENU
// =========================================================================

const startButton = document.getElementById("start-button");
const startMenu = document.getElementById("start-menu");

function buildStartMenu() {
  const id = PORTFOLIO_DATA.identity;
  const items = WINDOWS_CONFIG.map(cfg => `
    <li>
      <button class="start-menu-item" data-open="${cfg.id}">
        <span class="glyph">${cfg.icon}</span> ${cfg.label}
      </button>
    </li>
  `).join("");

  startMenu.innerHTML = `
    <div class="start-menu-header">
      <span class="avatar">${id.avatar}</span>
      <div class="who">
        ${id.name}
        <small>${id.title}</small>
      </div>
    </div>
    <ul class="start-menu-list">${items}</ul>
    <div class="start-menu-footer">
      <button class="start-menu-item" id="shutdown-item">
        <span class="glyph">🔴</span> Turn Off Computer…
      </button>
    </div>
  `;

  startMenu.querySelectorAll("[data-open]").forEach(btn => {
    btn.addEventListener("click", () => openWindow(btn.dataset.open));
  });
  document.getElementById("shutdown-item").addEventListener("click", triggerShutdownEasterEgg);
}

function toggleStartMenu() {
  if (startMenu.classList.contains("hidden")) {
    startMenu.classList.remove("hidden");
    startButton.classList.add("lit");
    startButton.setAttribute("aria-expanded", "true");
  } else {
    closeStartMenu();
  }
}

function closeStartMenu() {
  startMenu.classList.add("hidden");
  startButton.classList.remove("lit");
  startButton.setAttribute("aria-expanded", "false");
}

startButton.addEventListener("click", (e) => {
  e.stopPropagation();
  toggleStartMenu();
});
document.addEventListener("click", (e) => {
  if (!startMenu.contains(e.target) && e.target !== startButton) closeStartMenu();
});

// =========================================================================
// TASKBAR CLOCK
// =========================================================================

function updateClock() {
  const el = document.getElementById("clock");
  const now = new Date();
  let h = now.getHours();
  const m = now.getMinutes().toString().padStart(2, "0");
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  el.textContent = `${h}:${m} ${ampm}`;
}

// =========================================================================
// SOUND — synthesized with WebAudio so no external audio files are needed.
// Blends a descending "classic OS error" tone with an ascending "spell
// cast" sparkle arpeggio.
// =========================================================================

let audioCtx = null;
function getAudioCtx() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playTone(freq, startOffset, duration, type = "sine", gain = 0.12) {
  const ctx = getAudioCtx();
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.value = freq;
  g.gain.setValueAtTime(0, ctx.currentTime + startOffset);
  g.gain.linearRampToValueAtTime(gain, ctx.currentTime + startOffset + 0.02);
  g.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + startOffset + duration);
  osc.connect(g).connect(ctx.destination);
  osc.start(ctx.currentTime + startOffset);
  osc.stop(ctx.currentTime + startOffset + duration + 0.05);
}

function playErrorSpellChime() {
  // "Classic OS error" — two low descending notes.
  playTone(392, 0.00, 0.22, "square", 0.08);
  playTone(311, 0.16, 0.28, "square", 0.08);
  // "Spell cast" sparkle — ascending arpeggio.
  playTone(660, 0.38, 0.16, "sine", 0.1);
  playTone(880, 0.48, 0.16, "sine", 0.1);
  playTone(1320, 0.58, 0.3, "sine", 0.1);
}

function flashSpell() {
  const flash = document.getElementById("spell-flash");
  flash.classList.remove("hidden");
  flash.classList.remove("zap");
  void flash.offsetWidth; // restart animation
  flash.classList.add("zap");
  setTimeout(() => flash.classList.add("hidden"), 700);
}

// =========================================================================
// EASTER EGGS
// =========================================================================

function buildErrorDialog(id, title, message) {
  const el = document.createElement("div");
  el.className = "xp-window";
  el.id = `window-${id}`;
  el.style.width = "380px";
  el.style.height = "auto";
  el.style.left = `${window.innerWidth / 2 - 190}px`;
  el.style.top = `${window.innerHeight / 2 - 120}px`;
  el.innerHTML = `
    <div class="title-bar">
      <div class="title-left"><span class="title-icon">⚠️</span><span class="title-text">${title}</span></div>
      <div class="title-bar-btns"><button type="button" class="win-btn close" aria-label="Close">✕</button></div>
    </div>
    <div class="window-body">
      <div class="xp-error-body">
        <span class="xp-error-icon">🪄</span>
        <p>${message}</p>
      </div>
      <div class="xp-error-actions"><button type="button" class="xp-btn">OK</button></div>
    </div>
  `;
  windowsContainer.appendChild(el);
  zCounter += 1;
  el.style.zIndex = zCounter;
  const remove = () => el.remove();
  el.querySelector(".win-btn.close").addEventListener("click", remove);
  el.querySelector(".xp-btn").addEventListener("click", remove);
  return el;
}

function triggerRecycleBinEasterEgg() {
  playErrorSpellChime();
  flashSpell();
  buildErrorDialog(
    "recyclebin-error",
    "Protego.exe",
    "Deletion prohibited under the Statute of Secrecy. This portfolio is protected by a Shield Charm (and also, deleting your own résumé seems unwise)."
  );
}

function triggerShutdownEasterEgg() {
  closeStartMenu();
  playErrorSpellChime();
  flashSpell();
  buildErrorDialog(
    "shutdown-joke",
    "Nox.exe",
    "You've chosen to extinguish the light. Bold move for someone still looking at a portfolio site. (Nothing was actually harmed — this button is purely decorative, like a Remembrall that never changes color.)"
  );
}

// =========================================================================
// CLIPPY / OWL EASTER EGG
// =========================================================================

function setupClippy() {
  const clippy = document.getElementById("clippy");
  const yes = document.getElementById("clippy-yes");
  const no = document.getElementById("clippy-no");
  const bubble = clippy.querySelector(".clippy-bubble p");

  const dismiss = (msg) => {
    bubble.textContent = msg;
    setTimeout(() => clippy.classList.add("hidden"), 1400);
  };
  yes.addEventListener("click", () => dismiss("Solidarity. The bullet points are basically summaries anyway."));
  no.addEventListener("click", () => dismiss("Suspicious, but respected."));
  clippy.querySelector(".clippy-face").addEventListener("click", () => clippy.classList.add("hidden"));

  setTimeout(() => clippy.classList.remove("hidden"), 2600);
}

// =========================================================================
// LOADING SCREEN
// =========================================================================

function setupLoadingScreen() {
  const screen = document.getElementById("loading-screen");
  const fill = document.getElementById("loading-bar-fill");
  const subtext = document.getElementById("loading-subtext");

  const messages = [
    "Untangling Ethernet cables with a Severing Charm…",
    "Feeding the RAM some Every Flavour Bytes…",
    "Polishing wands (and semicolons)…",
    "Convincing npm install to Apparate faster…",
    "Casting Wingardium Leviosa on the CSS…",
    "Asking the Sorting Hat to review this pull request…"
  ];
  let msgIndex = 0;
  const msgInterval = setInterval(() => {
    msgIndex = (msgIndex + 1) % messages.length;
    subtext.textContent = messages[msgIndex];
  }, 1000);

  let progress = 0;
  const startTime = Date.now();
  const minDisplayMs = 1700;

  const progressInterval = setInterval(() => {
    progress += Math.random() * 12;
    if (progress > 90) progress = 90;
    fill.style.width = `${progress}%`;
  }, 180);

  const finish = () => {
    clearInterval(progressInterval);
    clearInterval(msgInterval);
    fill.style.width = "100%";
    const elapsed = Date.now() - startTime;
    const wait = Math.max(0, minDisplayMs - elapsed);
    setTimeout(() => {
      screen.classList.add("fade-out");
      setTimeout(() => screen.remove(), 650);
    }, wait);
  };

  if (document.readyState === "complete") {
    finish();
  } else {
    window.addEventListener("load", finish);
  }
}

// =========================================================================
// INIT
// =========================================================================

document.addEventListener("DOMContentLoaded", () => {
  setupLoadingScreen();
  buildDesktopIcons();
  buildEscapeSim();
  buildSnailHelpSticker();
  buildStickyNotes();
  buildStartMenu();
  setupClippy();
  updateClock();
  setInterval(updateClock, 15000);

  // Open the About window by default so the desktop isn't empty on arrival.
  setTimeout(() => openWindow("about"), 300);
});
