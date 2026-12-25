/* =========================================================================
   Noteshub — App Logic (js/app.js)
   Dark midnight theme + Satisfy 1:1 Center-to-Hero intro + transparent
   Lexend popping quotes + Lenis smooth scroll + ALL spec features
   (dynamic counts, Resource Picker, filter-chip Search with arrow keys,
   auto daily Streak, dynamic Countdown, Calendar, PDF modal, mailto forms).
   ========================================================================= */

(function () {
  "use strict";

  const state = {
    homeSem: SITE.defaultSem || 5,
    quoteIndex: 0,
    quoteTimer: null,
    searchFilter: "all",
    searchSelectedIdx: -1,
    calYear: (new Date() >= new Date(2026, 11, 1) && new Date() <= new Date(2027, 5, 30)) ? new Date().getFullYear() : 2026,
    calMonth: (new Date() >= new Date(2026, 11, 1) && new Date() <= new Date(2027, 5, 30)) ? new Date().getMonth() : 11,
    calSem: "all",
    calTab: "month",
    calSelectedDate: (new Date() >= new Date(2026, 11, 1) && new Date() <= new Date(2027, 5, 30))
      ? `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}-${String(new Date().getDate()).padStart(2, "0")}`
      : "2026-12-07",
    importantFilter: "all",
    pickerResource: "notes",
    lastFocused: null,
    lenis: null,
    lenisRaf: null,
    lenisResizeObs: null,
    revealObserver: null
  };

  /* -----------------------------------------------------------------------
     Utilities & Icons
     ----------------------------------------------------------------------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function isoDate(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function icon(name, size) {
    const s = size || 20;
    const p = {
      laptop: '<rect x="3" y="4" width="18" height="12" rx="2"/><line x1="2" y1="20" x2="22" y2="20"/>',
      antenna: '<path d="M4.9 19.1C1 15.2 1 8.8 4.9 4.9M7.8 16.2c-2.3-2.3-2.3-6.1 0-8.5M19.1 4.9c3.9 3.9 3.9 10.3 0 14.2M16.2 7.8c2.3 2.3 2.3 6.1 0 8.5"/><circle cx="12" cy="12" r="2"/>',
      bolt: '<polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/>',
      gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9c0 .7.4 1.3 1 1.5H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
      bot: '<rect x="4" y="8" width="16" height="12" rx="3"/><line x1="12" y1="4" x2="12" y2="8"/><circle cx="12" cy="3" r="1"/><circle cx="9" cy="14" r="1.5" fill="currentColor"/><circle cx="15" cy="14" r="1.5" fill="currentColor"/>',
      plug: '<path d="M9 2v6M15 2v6M7 8h10v3a5 5 0 0 1-10 0V8zM12 16v6"/>',
      "book-open": '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>',
      "list-checks": '<path d="M9 6h11M9 12h11M9 18h11"/><path d="M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
      doc: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="8" y1="13" x2="16" y2="13"/><line x1="8" y1="17" x2="13" y2="17"/>',
      memo: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18l4-4-2-2-4 4v2h2z"/>',
      clipboard: '<path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/>',
      "play-circle": '<circle cx="12" cy="12" r="9"/><polygon points="10 8 16 12 10 16 10 8"/>',
      star: '<polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.8 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/>',
      search: '<circle cx="11" cy="11" r="7"/><line x1="20" y1="20" x2="16.2" y2="16.2"/>',
      "chevron-down": '<polyline points="6 9 12 15 18 9"/>',
      "chevron-left": '<polyline points="15 18 9 12 15 6"/>',
      "chevron-right": '<polyline points="9 18 15 12 9 6"/>',
      "arrow-right": '<line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/>',
      download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>',
      external: '<path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>',
      layers: '<polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/>',
      calendar: '<rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/>',
      flame: '<path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.07-2.14-.22-4.05 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.15.43-2.29 1-3a2.5 2.5 0 0 0 2.5 2.5z"/>'
    };
    return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p[name] || p.doc}</svg>`;
  }

  function resolvePdfUrl(raw) {
    if (!raw) return "";
    const trimmed = String(raw).trim();
    if (!trimmed) return "";
    if (/^(https?:)?\/\//i.test(trimmed) || trimmed.startsWith("data:")) return trimmed;
    const base = (SITE.pdfBase || "files").replace(/\/+$/, "");
    const clean = trimmed.replace(/^\/+/, "");
    return clean.startsWith(base + "/") ? clean : `${base}/${clean}`;
  }

  function getDept(id) { return DEPARTMENTS.find((d) => d.id === id) || null; }
  function getDeptShort(id) { const d = getDept(id); return d ? d.short : String(id || "").toUpperCase(); }
  function hasContactEmail() {
    const email = String(SITE.contactEmail || "").trim().toLowerCase();
    return Boolean(email && email !== "noteshub@example.com");
  }
  function subjectHasContent(sub) {
    if (!sub) return false;
    const hasPdf = (arr) => Array.isArray(arr) && arr.some((item) => Boolean(item && String(item.pdf || "").trim()));
    const hasUrl = (arr) => Array.isArray(arr) && arr.some((item) => Boolean(item && String(item.url || "").trim()));
    return hasPdf(sub.modules) || hasPdf(sub.model) || hasPdf(sub.series) || hasUrl(sub.videos);
  }
  function getSubjects(deptId, sem) { return SUBJECTS.filter((s) => s.dept === deptId && Number(s.sem) === Number(sem)); }
  function getSubject(deptId, sem, subId) { return SUBJECTS.find((s) => s.dept === deptId && Number(s.sem) === Number(sem) && s.id === subId) || null; }
  function sampleBadge(flag) { return flag ? `<span class="badge badge-sample">Sample</span>` : ""; }

  /* -----------------------------------------------------------------------
     Theme Toggle (dark default + derived light mode)
     ----------------------------------------------------------------------- */
  function applyTheme(theme) {
    const valid = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", valid);
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", valid === "light" ? "#f4f7fc" : "#020817");
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.setAttribute("aria-label", `Switch to ${valid === "dark" ? "light" : "dark"} mode`);
      btn.setAttribute("aria-pressed", valid === "light" ? "true" : "false");
    }
    try { localStorage.setItem("noteshub-theme", valid); } catch (e) {}
  }

  function initTheme() {
    let saved = "dark";
    try { saved = localStorage.getItem("noteshub-theme") || "dark"; } catch (e) {}
    applyTheme(saved);
    document.getElementById("theme-toggle")?.addEventListener("click", () => {
      applyTheme(document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light");
    });
  }

  /* -----------------------------------------------------------------------
     1:1 Center-to-Hero Cursive Write-On Intro ("Noteshub." in Satisfy)
     ----------------------------------------------------------------------- */
  function initIntro() {
    const overlay = document.getElementById("intro-overlay");
    const sig = document.getElementById("intro-signature");
    if (!overlay || !sig) return;

    const INTRO_KEY = "noteshub-intro-seen";
    let seen = false;
    try { seen = localStorage.getItem(INTRO_KEY) === "1"; } catch (e) {}
    if (seen || prefersReducedMotion()) {
      overlay.hidden = true;
      document.body.classList.remove("intro-active");
      return;
    }

    // Mark seen immediately so the intro only plays once on a visitor's very first visit
    try { localStorage.setItem(INTRO_KEY, "1"); } catch (e) {}

    document.body.classList.add("intro-active");
    overlay.hidden = false;
    overlay.classList.remove("is-writing", "is-gliding", "is-leaving");
    sig.style.transform = "";
    if (state.lenis) state.lenis.stop();

    let dismissed = false, glideTimer = null, finishTimer = null;
    const cleanup = () => {
      if (glideTimer) window.clearTimeout(glideTimer);
      if (finishTimer) window.clearTimeout(finishTimer);
      document.removeEventListener("keydown", onKey);
    };

    const finishInstant = () => {
      if (dismissed) return;
      dismissed = true;
      cleanup();
      try { localStorage.setItem(INTRO_KEY, "1"); } catch (e) {}
      overlay.classList.add("is-leaving");
      document.body.classList.remove("intro-active");
      document.body.classList.add("intro-revealed");
      if (state.lenis) state.lenis.start();
      window.setTimeout(() => {
        overlay.hidden = true;
        overlay.classList.remove("is-leaving", "is-writing", "is-gliding");
        sig.style.transform = "";
      }, 280);
      window.setTimeout(() => document.body.classList.remove("intro-revealed"), 1050);
    };

    const startGlide = () => {
      if (dismissed) return;
      const targetWrap = document.querySelector("#hero-noteshub-target .hero-script-wrap");
      try { localStorage.setItem(INTRO_KEY, "1"); } catch (e) {}
      if (!targetWrap) return finishInstant();

      // Ensure page is at top so landing position matches hero slot pixel-exact
      if (state.lenis) state.lenis.scrollTo(0, { immediate: true });
      else window.scrollTo(0, 0);

      // Pure translation — NO scale change so Noteshub. stays the exact same 1:1 size
      const fromRect = sig.getBoundingClientRect();
      const toRect = targetWrap.getBoundingClientRect();
      overlay.classList.add("is-gliding");
      document.body.classList.add("intro-revealed");
      sig.style.transform = `translate3d(${toRect.left - fromRect.left}px, ${toRect.top - fromRect.top}px, 0)`;

      window.setTimeout(() => {
        if (!dismissed) {
          document.body.classList.remove("intro-active");
          const h = document.getElementById("hero-noteshub-target");
          if (h) h.style.opacity = "0";
        }
      }, 120);

      finishTimer = window.setTimeout(() => {
        if (dismissed) return;
        dismissed = true;
        cleanup();
        const h = document.getElementById("hero-noteshub-target");
        if (h) h.style.opacity = "1";
        overlay.hidden = true;
        overlay.classList.remove("is-writing", "is-gliding", "is-leaving");
        sig.style.transform = "";
        if (state.lenis) state.lenis.start();
        window.setTimeout(() => document.body.classList.remove("intro-revealed"), 550);
      }, 860);
    };

    let started = false;
    const kickOff = () => {
      if (started || dismissed) return;
      started = true;
      overlay.classList.add("is-writing");
      glideTimer = window.setTimeout(startGlide, 1860);
    };

    if (document.fonts && document.fonts.load) {
      Promise.race([
        document.fonts.load('400 104px "Satisfy"'),
        new Promise((r) => window.setTimeout(r, 600))
      ]).then(kickOff).catch(kickOff);
    } else kickOff();

    const onKey = (e) => {
      if (e.key === "Escape" || e.key === " " || e.key === "Enter") { e.preventDefault(); finishInstant(); }
    };
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay || e.target.classList.contains("intro-grid")) finishInstant();
    });
    document.addEventListener("keydown", onKey);
  }

  /* -----------------------------------------------------------------------
     Navbar, Footer (GitHub / LinkedIn hidden until real URLs are set)
     ----------------------------------------------------------------------- */
  function renderNavbar(currentHash) {
    const nav = document.getElementById("nav-links");
    const mobile = document.getElementById("mobile-menu-links");
    if (!nav || !mobile) return;
    const h = currentHash || "#/";

    function isActive(link) {
      if (link.key === "home") return h === "#/" || h === "" || h === "#";
      if (link.key === "syllabus") return h === "#/syllabus" || h.startsWith("#/syllabus/") || h.endsWith("/syllabus");
      if (link.key === "semesters") return h.startsWith("#/dept/") && h.includes("/sem/") && !h.endsWith("/syllabus");
      if (link.key === "departments") return h === "#/departments" || (h.startsWith("#/dept/") && !h.includes("/sem/"));
      return h === link.href;
    }

    nav.innerHTML = NAV_LINKS.map((l) => `<a href="${esc(l.href)}" class="nav-link${isActive(l) ? " is-active" : ""}"${isActive(l) ? ' aria-current="page"' : ""}>${esc(l.label)}</a>`).join("");
    mobile.innerHTML = NAV_LINKS.map((l) => `<a href="${esc(l.href)}" class="mobile-menu-link${isActive(l) ? " is-active" : ""}"><span>${esc(l.label)}</span>${icon("chevron-right", 16)}</a>`).join("");
  }

  function renderFooter() {
    const footer = document.getElementById("footer");
    if (!footer) return;
    const gh = SITE.githubUrl ? `<a href="${esc(SITE.githubUrl)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : "";
    const li = SITE.linkedinUrl ? `<a href="${esc(SITE.linkedinUrl)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>` : "";
    footer.innerHTML = `
      <div class="container">
        <div class="footer-grid">
          <div>
            <a href="#/" class="brand" aria-label="Noteshub Home">
              <span class="brand-script-wrap">
                <span class="brand-script">Noteshub<span class="brand-dot" aria-hidden="true">.</span></span>
                <svg class="brand-underline" viewBox="0 0 180 18" fill="none" aria-hidden="true"><path d="M 4 12 Q 62 3, 120 9 T 174 5" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/></svg>
              </span>
            </a>
            <p class="card-muted" style="margin-top: 10px; font-size: 0.88rem; max-width: 38ch;">${esc(SITE.universityFull)}.</p>
            <p style="margin-top: 8px; font-size: 0.78rem; color: var(--text-subtle); max-width: 44ch;">${esc(SITE.disclaimer)}</p>
          </div>
          <div>
            <h3 class="footer-title">Explore</h3>
            <div class="footer-links">
              <a href="#/about">About</a>
              ${hasContactEmail() ? `<a href="#/contact">Contact</a>
              <a href="#/feedback">Feedback</a>` : ""}
              <a href="#/calendar">Academic Calendar</a>
            </div>
          </div>
          <div>
            <h3 class="footer-title">Legal${(gh || li) ? " &amp; Social" : ""}</h3>
            <div class="footer-links">
              <a href="#/privacy">Privacy Policy</a>
              <a href="#/terms">Terms</a>
              ${gh}${li}
            </div>
          </div>
        </div>
        <div class="footer-bottom">
          <span>© ${esc(SITE.year)} ${esc(SITE.name)}. Sample entries clearly labelled.</span>
          <span>Shortcut: <kbd>/</kbd> or <kbd>Ctrl+K</kbd> to search</span>
        </div>
      </div>
    `;
  }

  function initMobileMenu() {
    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    if (!btn || !menu) return;
    const close = () => { btn.setAttribute("aria-expanded", "false"); menu.hidden = true; syncLenisLock(); };
    btn.addEventListener("click", () => {
      const open = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!open));
      menu.hidden = open;
      syncLenisLock();
    });
    menu.addEventListener("click", (e) => { if (e.target.closest("a")) close(); });
    window.addEventListener("hashchange", close);
    window.addEventListener("resize", () => { if (window.innerWidth > 900) close(); });
  }

  function clearQuoteTimer() {
    if (state.quoteTimer) { window.clearTimeout(state.quoteTimer); state.quoteTimer = null; }
  }

  /* -----------------------------------------------------------------------
     Last Viewed Subject (localStorage)
     ----------------------------------------------------------------------- */
  function recordLastViewed(sub) {
    if (!sub) return;
    try {
      localStorage.setItem("noteshub-last", JSON.stringify({
        key: `${sub.dept}/${sub.sem}/${sub.id}`,
        code: sub.code,
        name: sub.shortName || sub.name,
        href: `#/dept/${sub.dept}/sem/${sub.sem}/${sub.id}`
      }));
    } catch (e) {}
  }
  function loadLastViewed() {
    try { return JSON.parse(localStorage.getItem("noteshub-last") || "null"); } catch (e) { return null; }
  }

  /* -----------------------------------------------------------------------
     HOME PAGE (Original dark midnight hero + round orbs + resources + toolkit)
     ----------------------------------------------------------------------- */
  function renderHome(app) {
    const initialQuote = formatQuote(QUOTES[state.quoteIndex % QUOTES.length]);

    const deckCards = [
      {
        cls: "hero-suit-card--left",
        suit: "♠",
        top: { code: "CSE", name: "Computer Science and Engineering", label: "Computer Science and<br>Engineering", href: "#/dept/cse" },
        bot: { code: "ECE", name: "Electronics and Communication", label: "Electronics and<br>Communication", href: "#/dept/ece" }
      },
      {
        cls: "hero-suit-card--mid",
        suit: "♥",
        top: { code: "EEE", name: "Electrical and Electronics", label: "Electrical and Electronics", href: "#/dept/eee" },
        bot: { code: "MECH", name: "Mechanical Engineering", label: "Mechanical Engineering", href: "#/dept/me" }
      },
      {
        cls: "hero-suit-card--right",
        suit: "♣",
        top: { code: "ECS", name: "Electronics and Computer Science", label: "Electronics and<br>Computer Science", href: "#/dept/ecs" },
        bot: { code: "AI&DS", name: "Artificial Intelligence and Data Science", label: "Artificial Intelligence and<br>Data Science", href: "#/dept/aids" }
      }
    ];

    app.innerHTML = `
      <!-- Hero: Full-viewport Intro Fold | Search, S1-S8 & Subject Cards Appear After First Scroll -->
      <section class="hero-section">
        <div class="hero-ambient" aria-hidden="true">
          <span class="hero-glow hero-glow-blue"></span>
          <span class="hero-glow hero-glow-violet"></span>
        </div>

        <!-- First Viewport Fold -->
        <div class="hero-fold">
          <div class="container hero-container">
            <div class="hero-top-grid">
              <div class="hero-intro-col">
                <h1 class="hero-brand-heading" id="hero-noteshub-target">
                  <span class="hero-script-wrap">
                    <span class="hero-script-line">
                      <span class="hero-script-word">Noteshub</span><span class="hero-script-dot">.</span>
                    </span>
                    <svg class="hero-underline-svg" viewBox="0 0 360 22" preserveAspectRatio="none" fill="none" aria-hidden="true">
                      <defs>
                        <linearGradient id="hero-underline-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                          <stop offset="0%" stop-color="currentColor" stop-opacity="0.96"/>
                          <stop offset="68%" stop-color="#60a5fa" stop-opacity="0.9"/>
                          <stop offset="100%" stop-color="#8b5cf6" stop-opacity="0.72"/>
                        </linearGradient>
                      </defs>
                      <path d="M 3 15 Q 112 3, 220 12 T 357 6" stroke="url(#hero-underline-grad)" stroke-width="4" stroke-linecap="round"/>
                    </svg>
                  </span>
                </h1>

                <p class="hero-eyebrow">KTU 2024 Scheme · Built for Engineers</p>

                <h2 class="hero-headline">
                  <span class="hero-headline-line">Your Whole Semester.</span>
                  <span class="hero-headline-line hero-headline-accent">Sorted in One Place.</span>
                </h2>

                <p class="hero-subline">Built for KTU 2024 scheme students: notes, PYQs, important questions, syllabus and calendars for your branch. Less searching, more scoring.</p>

                <div class="hero-cta-row">
                  <a href="#/departments" class="hero-cta-btn hero-cta-primary" data-hero-scroll="departments-section">
                    <span>Explore Your Semester</span>
                    <span class="hero-cta-arrow" aria-hidden="true">→</span>
                  </a>
                  <a href="#/departments" class="hero-cta-btn hero-cta-secondary" data-hero-scroll="resources-section">
                    <span>Discover Resources</span>
                  </a>
                </div>
              </div>

              <div class="hero-visual-col hero-visual-spacer" aria-hidden="true"></div>
            </div>

            <button type="button" class="hero-scroll-cue" data-hero-scroll="departments-section">
              <span>Scroll to explore branches</span>
              <span class="hero-scroll-arrow" aria-hidden="true">↓</span>
            </button>
          </div>

          <!-- Right-side department card deck stage (1920px exact vw coordinate system) -->
          <div class="hero-deck-stage" id="hero-deck-stage">
            <div class="hero-deck-glow" aria-hidden="true"></div>

            <div class="hero-deck-cards">
              ${deckCards.map((c) => `
                <article class="hero-suit-card ${c.cls}">
                  <span class="hero-card-edge hero-card-edge--2" aria-hidden="true"></span>
                  <span class="hero-card-edge hero-card-edge--1" aria-hidden="true"></span>
                  <div class="hero-card-face">
                    <span class="hero-card-sheen" aria-hidden="true"></span>
                    <span class="hero-card-inner-border" aria-hidden="true"></span>
                    <span class="hero-card-bar" aria-hidden="true"></span>
                    <span class="hero-card-suit hero-card-suit--top" aria-hidden="true">${c.suit}</span>

                    <a class="hero-card-half hero-card-half--top" href="${esc(c.top.href)}" aria-label="${esc(c.top.code)} — ${esc(c.top.name)}: Notes, PYQs, Syllabus">
                      <span class="hero-card-code">${esc(c.top.code)}</span>
                      <span class="hero-card-name">${c.top.label}</span>
                      <span class="hero-card-sub">Notes, PYQs, Syllabus</span>
                    </a>

                    <span class="hero-card-divider" aria-hidden="true"></span>

                    <a class="hero-card-half hero-card-half--bot" href="${esc(c.bot.href)}" aria-label="${esc(c.bot.code)} — ${esc(c.bot.name)}: Notes, PYQs, Syllabus">
                      <span class="hero-card-code">${esc(c.bot.code)}</span>
                      <span class="hero-card-name">${c.bot.label}</span>
                      <span class="hero-card-sub">Notes, PYQs, Syllabus</span>
                    </a>

                    <span class="hero-card-suit hero-card-suit--bot" aria-hidden="true">${c.suit}</span>
                  </div>
                </article>
              `).join("")}
            </div>

            <aside class="hero-quote is-visible" id="quote-panel" aria-label="Study quotes">
              <p class="hero-quote-line hero-quote-line--1" id="hero-quote-line-1">${esc(initialQuote.line1)}</p>
              <p class="hero-quote-line hero-quote-line--2" id="hero-quote-line-2"><span class="hero-quote-lead">${esc(initialQuote.line2Lead)}</span>${initialQuote.line2Lead ? " " : ""}<span class="hero-quote-accent">${esc(initialQuote.line2Accent)}</span></p>
            </aside>
          </div>
        </div>
      </section>

      <!-- Departments: Round Branch Orbs + Creative 3x2 Bento Grid -->
      <section class="section-minimal branch-section" id="departments-section">
        <div class="container">
          <div class="section-header branch-section-head">
            <div>
              <span class="community-eyebrow branch-eyebrow">01 · DEPARTMENTS</span>
              <h2 class="branch-heading">Pick your <span class="stamp-highlight branch-highlight">branch</span></h2>
              <p class="desc-accent-bar"><strong class="desc-lead">Six departments, eight semesters each.</strong> Jump straight to the subjects you need.</p>
              <div class="desc-pills" aria-label="Catalog summary">
                <span class="desc-pill"><span class="desc-pill-dot" aria-hidden="true"></span>${DEPARTMENTS.length} Branches</span>
                <span class="desc-pill">${DEPARTMENTS.length * 8} Semesters</span>
                <span class="desc-pill">${SUBJECTS.length} Subjects</span>
              </div>
            </div>
            <a href="#/departments" class="btn btn-sm">Explore all →</a>
          </div>

          <div class="branch-orbs-wrap" aria-label="Quick branch links">
            ${DEPARTMENTS.map((d) => {
              const cnt = SUBJECTS.filter((s) => s.dept === d.id).length;
              return `<a href="#/dept/${esc(d.id)}" class="branch-orb" data-orb="${esc(d.id)}" title="${esc(d.name)}">
                <span class="branch-orb-short">${esc(d.short)}</span>
                <span class="branch-orb-count">${cnt} sub${cnt === 1 ? "" : "s"}</span>
              </a>`;
            }).join("")}
          </div>

          ${buildBranchBentoGrid({ mode: "dept" })}
        </div>
      </section>

      <!-- 8 Resource Types (open Department > Semester > Subject Picker Modal) -->
      <section class="section-minimal" id="resources-section">
        <div class="container">
          <div class="section-header">
            <div>
              <span class="section-eyebrow">02 · RESOURCES</span>
              <h2 class="section-heading">Resources inside every <span class="stamp-highlight">subject</span></h2>
              <p class="desc-token-line">Pick from <span class="desc-token">${RESOURCES_META.length} resource hubs</span> across <span class="desc-token">${SUBJECTS.length} subjects</span> and <span class="desc-token">${DEPARTMENTS.length} branches</span> — launch straight into any topic below.</p>
            </div>
            ${hasContactEmail() ? `<a href="mailto:${encodeURIComponent(SITE.contactEmail)}?subject=${encodeURIComponent("Sharing Notes for Noteshub")}" class="btn btn-sm">Share yours</a>` : ""}
          </div>
          <div class="grid-4">
            ${RESOURCES_META.map((r) => r.slug === "syllabus" ? `
              <a href="#/syllabus" class="card card-interactive">
                <div style="display: flex; width: 100%; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <div class="card-icon">${icon(r.icon, 20)}</div>
                  <span class="badge">${esc(r.tag)}</span>
                </div>
                <h3 style="font-size: 1rem; font-weight: 700;">${esc(r.title)}</h3>
                <p class="card-muted" style="margin-top: 6px; font-size: 0.82rem; font-weight: 300;">Pick your department first, then jump straight into any semester's syllabus.</p>
              </a>
            ` : `
              <button type="button" class="card card-interactive" data-open-picker="${esc(r.slug)}">
                <div style="display: flex; width: 100%; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                  <div class="card-icon">${icon(r.icon, 20)}</div>
                  <span class="badge">${esc(r.tag)}</span>
                </div>
                <h3 style="font-size: 1rem; font-weight: 700;">${esc(r.title)}</h3>
                <p class="card-muted" style="margin-top: 6px; font-size: 0.82rem; font-weight: 300;">${esc(r.description)}</p>
              </button>
            `).join("")}
          </div>
        </div>
      </section>

      <!-- Community & Note Sharing Section -->
      <section class="section-minimal community-section" id="community-section">
        <div class="container">
          <div class="community-grid">
            <div class="community-copy">
              <span class="section-eyebrow">03 · COMMUNITY</span>
              <h2 class="section-heading">
                Every share earns a <span class="stamp-highlight">stamp</span>
              </h2>
              <p class="desc-callout">
                <span class="desc-callout-lead">Got clean handwritten notes, solved PYQs, or a sharp revision sheet?</span>
                <span class="desc-callout-sub">Send it in and leave your mark for the next batch.</span>
              </p>

              <div class="community-actions">
                <a href="#/departments" class="hero-cta-btn hero-cta-primary">
                  <span>Browse notes</span>
                  <span class="hero-cta-arrow" aria-hidden="true">→</span>
                </a>
                ${hasContactEmail()
                  ? `<a href="mailto:${encodeURIComponent(SITE.contactEmail)}?subject=${encodeURIComponent("Sharing Notes for Noteshub")}" class="hero-cta-btn hero-cta-secondary">
                      <span>Share yours</span>
                    </a>`
                  : `<button type="button" class="hero-cta-btn hero-cta-secondary" id="share-yours-placeholder">
                      <span>Share yours</span>
                    </button>`}
              </div>

              <p class="community-hint" id="share-yours-status" role="status" aria-live="polite" hidden></p>

              ${(() => {
                const last = loadLastViewed();
                return last ? `<div class="quick-strip" style="margin-top: 18px;"><a href="${esc(last.href)}" class="quick-pill"><span class="quick-dot" aria-hidden="true"></span>Continue: <strong>${esc(last.code)} · ${esc(last.name)}</strong> →</a></div>` : "";
              })()}

              <p class="community-signature" aria-hidden="true">every upload earns a stamp</p>
            </div>

            <div class="contrib-stack">
              <span class="contrib-card-edge" aria-hidden="true"></span>
              <div class="contrib-card">
                <div class="contrib-head">
                  <span class="contrib-kicker">TOP CONTRIBUTORS${CONTRIBUTORS.some((c) => c.isSample) ? " (SAMPLE)" : ""}</span>
                  <span class="contrib-seal-tag">STAMPS</span>
                </div>

                ${(() => {
                  const maxCount = Math.max(1, ...CONTRIBUTORS.map((c) => Number(c.count) || 0));
                  return `<ul class="contrib-list">
                    ${CONTRIBUTORS.map((c) => {
                      const pct = Math.max(14, Math.round(((Number(c.count) || 0) / maxCount) * 100));
                      return `<li class="contrib-row" data-rank="${esc(c.rank)}">
                        <span class="contrib-rank" aria-label="Rank ${esc(c.rank)}">${esc(c.rank)}</span>
                        <div class="contrib-info">
                          <div class="contrib-top">
                            <span class="contrib-handle">${esc(c.handle)}</span>
                            <span class="contrib-count">${esc(c.count)} notes</span>
                          </div>
                          <div class="contrib-meta">
                            <span class="contrib-badge-label">${esc(c.badge)}</span>
                            <span class="contrib-bar" aria-hidden="true"><span class="contrib-bar-fill" style="width: ${pct}%;"></span></span>
                          </div>
                        </div>
                      </li>`;
                    }).join("")}
                  </ul>`;
                })()}

                <div class="contrib-stamps-footer">
                  <span class="contrib-stamps-caption">Collectible stamps:</span>
                  <div class="contrib-stamps-row">
                    ${STAMP_TYPES.map((st, i) => `<span class="mini-stamp mini-stamp--${i + 1}"><span class="mini-stamp-code">${esc(st.code)}</span> ${esc(st.label)}</span>`).join("")}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    `;

    bindBentoSpotlight(app);

    document.getElementById("share-yours-placeholder")?.addEventListener("click", () => {
      const note = document.getElementById("share-yours-status");
      if (!note) return;
      note.textContent = "Note submission is coming soon — functionality will be connected later.";
      note.hidden = false;
    });

    app.querySelectorAll("[data-hero-scroll]").forEach((link) => {
      link.addEventListener("click", (e) => {
        const targetId = link.getAttribute("data-hero-scroll");
        const target = targetId ? document.getElementById(targetId) : null;
        if (!target) return;
        e.preventDefault();
        if (state.lenis) state.lenis.scrollTo(target, { offset: -96 });
        else target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    });

    app.querySelectorAll("[data-open-picker]").forEach((btn) => {
      btn.addEventListener("click", () => openPickerModal(btn.getAttribute("data-open-picker")));
    });

    initQuoteCarousel();
  }

  function formatQuote(q) {
    const lines = (q && Array.isArray(q.lines)) ? q.lines : ["", "", ""];
    const line1 = lines[0] || "";
    const rest = lines.slice(1).filter(Boolean).join(" ").trim();
    const parts = rest.split(/\s+/).filter(Boolean);
    if (parts.length <= 1) {
      return { line1, line2Lead: "", line2Accent: parts[0] || "" };
    }
    const line2Accent = parts.pop();
    return { line1, line2Lead: parts.join(" "), line2Accent };
  }

  function initQuoteCarousel() {
    const box = document.getElementById("quote-panel");
    const l1 = document.getElementById("hero-quote-line-1");
    const l2 = document.getElementById("hero-quote-line-2");
    if (!box || !l1 || !l2 || !QUOTES.length) return;

    const renderQuote = (idx) => {
      const f = formatQuote(QUOTES[idx % QUOTES.length]);
      l1.textContent = f.line1;
      l2.innerHTML = `<span class="hero-quote-lead">${esc(f.line2Lead)}</span>${f.line2Lead ? " " : ""}<span class="hero-quote-accent">${esc(f.line2Accent)}</span>`;
    };

    if (prefersReducedMotion()) {
      renderQuote(state.quoteIndex % QUOTES.length);
      box.classList.add("is-visible");
      return;
    }

    let n = (state.quoteIndex + 1) % QUOTES.length;
    let hovering = false;

    const schedule = (ms) => {
      if (state.quoteTimer) window.clearTimeout(state.quoteTimer);
      state.quoteTimer = window.setTimeout(cycleOut, ms);
    };

    const show = () => {
      state.quoteIndex = n % QUOTES.length;
      renderQuote(state.quoteIndex);
      n = (state.quoteIndex + 1) % QUOTES.length;
      box.classList.add("is-visible");
      schedule(5500);
    };

    const cycleOut = () => {
      if (hovering) return schedule(800);
      box.classList.remove("is-visible");
      state.quoteTimer = window.setTimeout(show, 650);
    };

    box.addEventListener("mouseenter", () => { hovering = true; });
    box.addEventListener("mouseleave", () => { hovering = false; });
    schedule(5500);
  }

  /* -----------------------------------------------------------------------
     Inner Pages
     ----------------------------------------------------------------------- */
  function buildBreadcrumbs(items) {
    return `<nav class="breadcrumbs" aria-label="Breadcrumb">${items.map((it, i) => {
      const sep = i > 0 ? `<span aria-hidden="true">/</span>` : "";
      return (!it.href || i === items.length - 1)
        ? `${sep}<span aria-current="page" style="color: var(--text); font-weight: 600;">${esc(it.label)}</span>`
        : `${sep}<a href="${esc(it.href)}">${esc(it.label)}</a>`;
    }).join("")}</nav>`;
  }

  function subjectSummary(s) {
    if (s.description) return s.description;
    const parts = [];
    if (s.modules?.length) parts.push(`${s.modules.length} module${s.modules.length === 1 ? "" : "s"}`);
    if (s.experiments?.length) parts.push(`${s.experiments.length} lab item${s.experiments.length === 1 ? "" : "s"}`);
    if (s.credits != null && s.credits !== "") parts.push(`${s.credits} credit${Number(s.credits) === 1 ? "" : "s"}`);
    return parts.join(" · ") || "KTU 2024 syllabus";
  }

  function countLabel(arr) {
    if (!arr.length) return "0 subjects";
    const allSample = arr.every((s) => s.isSample);
    return `${arr.length} ${allSample ? "sample " : ""}subject${arr.length === 1 ? "" : "s"}`;
  }

  function buildBannerHead(eyebrow, lead, highlight, desc, variant, pills) {
    const descClass = variant === "token" ? "desc-token-line" : (variant === "callout" ? "desc-callout" : "desc-accent-bar");
    const pillRow = (pills && pills.length)
      ? `<div class="desc-pills">${pills.map((p, i) => `<span class="desc-pill">${i === 0 ? `<span class="desc-pill-dot" aria-hidden="true"></span>` : ""}${p}</span>`).join("")}</div>`
      : "";
    return `<div class="banner-head-stack">
      ${eyebrow ? `<span class="section-eyebrow">${esc(eyebrow)}</span>` : ""}
      <h1 class="page-banner-title">${lead ? `${esc(lead)} ` : ""}<span class="stamp-highlight stamp-highlight--sm">${esc(highlight)}</span></h1>
      ${desc ? `<p class="${descClass} page-banner-desc-v">${desc}</p>` : ""}
      ${pillRow}
    </div>`;
  }

  function splitTitleHighlight(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean);
    if (words.length <= 1) return { lead: "", highlight: words[0] || "" };
    const highlight = words.pop();
    return { lead: words.join(" "), highlight };
  }

  const BRANCH_SUITS = { cse: "♠", ece: "♠", eee: "♥", me: "♥", aids: "♣", ecs: "♣" };

  function bindBentoSpotlight(root) {
    if (prefersReducedMotion() || !root) return;
    root.querySelectorAll(".branch-bento-face").forEach((face) => {
      face.addEventListener("pointermove", (e) => {
        if (e.pointerType === "touch") return;
        const r = face.getBoundingClientRect();
        face.style.setProperty("--mx", `${Math.round(e.clientX - r.left)}px`);
        face.style.setProperty("--my", `${Math.round(e.clientY - r.top)}px`);
      });
    });
  }

  function buildBranchBentoGrid(opts) {
    const mode = (opts && opts.mode) || "dept";
    const isSyllabus = mode === "syllabus";
    return `<div class="branch-bento-grid">
      ${DEPARTMENTS.map((d) => {
        const suit = BRANCH_SUITS[d.id] || "♠";
        const subs = SUBJECTS.filter((s) => s.dept === d.id);
        const activeSems = new Set(subs.map((s) => Number(s.sem)));
        const hasReal = subs.some((s) => !s.isSample);
        const deptHref = isSyllabus ? `#/syllabus/${esc(d.id)}` : `#/dept/${esc(d.id)}`;
        const ctaLabel = isSyllabus ? "Open syllabus" : "Open department";
        return `<article class="branch-bento-card" data-branch="${esc(d.id)}">
          <span class="branch-bento-edge" aria-hidden="true"></span>
          <div class="branch-bento-face">
            <span class="branch-bento-spot" aria-hidden="true"></span>
            <span class="branch-bento-watermark" aria-hidden="true">${suit}</span>

            <div class="branch-bento-top">
              <span class="branch-seal">${icon(d.icon, 22)}</span>
              <div style="display:flex;align-items:center;gap:6px;">
                ${hasReal ? `<span class="branch-live-pill">KTU 2024</span>` : ""}
                <span class="branch-code-pill">${esc(d.short)}</span>
              </div>
            </div>

            <h3 class="branch-bento-title">
              <a href="${deptHref}" class="branch-bento-title-link">${esc(d.name)}</a>
            </h3>
            <p class="branch-bento-desc">${esc(d.description)}</p>

            <div class="branch-sem-strip" aria-label="${esc(d.short)} semesters">
              ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
                const chipHref = isSyllabus ? `#/syllabus/${esc(d.id)}/sem/${n}` : `#/dept/${esc(d.id)}/sem/${n}`;
                return `<a href="${chipHref}" class="branch-sem-chip${activeSems.has(n) ? " has-subs" : ""}" title="${esc(d.short)} Semester ${n}">${`S${n}`}</a>`;
              }).join("")}
            </div>

            <div class="branch-bento-foot">
              <span class="branch-bento-meta">${subs.length} subject${subs.length === 1 ? "" : "s"} · ${activeSems.size} active sem${activeSems.size === 1 ? "" : "s"}</span>
              <a href="${deptHref}" class="branch-bento-open">${ctaLabel} <span class="branch-bento-arrow" aria-hidden="true">→</span></a>
            </div>
          </div>
        </article>`;
      }).join("")}
    </div>`;
  }

  function buildDeptSwitcher(activeDeptId, mode) {
    const isSyllabus = mode === "syllabus";
    return `<div class="dept-switcher" role="navigation" aria-label="Switch department">
      <span class="dept-switcher-label">Branch</span>
      <div class="dept-switcher-pills">
        ${DEPARTMENTS.map((d) => {
          const href = isSyllabus ? `#/syllabus/${esc(d.id)}` : `#/dept/${esc(d.id)}`;
          return `<a href="${href}" class="dept-switch-pill${d.id === activeDeptId ? " is-active" : ""}" data-branch="${esc(d.id)}">${esc(d.short)}</a>`;
        }).join("")}
      </div>
    </div>`;
  }

  function buildSemPortalGrid(dept, mode) {
    const isSyllabus = mode === "syllabus";
    return `<div class="sem-portal-grid" data-branch="${esc(dept.id)}">
      ${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => {
        const semSubs = getSubjects(dept.id, n);
        const labs = semSubs.filter((s) => (s.type || "").toLowerCase() === "lab" || (s.experiments?.length && !s.modules?.length)).length;
        const theory = semSubs.length - labs;
        const allSample = semSubs.length > 0 && semSubs.every((s) => s.isSample);
        const href = isSyllabus ? `#/syllabus/${esc(dept.id)}/sem/${n}` : `#/dept/${esc(dept.id)}/sem/${n}`;
        const summary = !semSubs.length
          ? "No subjects listed yet"
          : (labs > 0 ? `${theory} theory · ${labs} lab${labs === 1 ? "" : "s"}` : `${countLabel(semSubs)}`);
        return `<a href="${href}" class="sem-portal-card${semSubs.length ? " has-subs" : " is-empty"}" data-branch="${esc(dept.id)}">
          <div class="sem-portal-top">
            <span class="sem-portal-badge">S${n}</span>
            ${!semSubs.length ? `<span class="badge">Empty</span>` : (allSample ? `<span class="badge badge-sample">Sample</span>` : `<span class="branch-live-pill">${semSubs.length}</span>`)}
          </div>
          <h2 class="sem-portal-title">Semester ${n}</h2>
          <p class="sem-portal-meta">${esc(summary)}</p>
          <span class="sem-portal-cta">${isSyllabus ? "Open syllabus" : "Explore subjects"} <span aria-hidden="true">→</span></span>
        </a>`;
      }).join("")}
    </div>`;
  }

  function buildSyllabusStepper(step, dept, sem) {
    const s1Done = step > 1;
    const s2Done = step > 2;
    return `<nav class="syl-stepper" aria-label="Syllabus selection steps">
      <a href="#/syllabus" class="syl-step${step === 1 ? " is-active" : ""}${s1Done ? " is-done" : ""}">
        <span class="syl-step-num">${s1Done ? "✓" : "1"}</span>
        <span class="syl-step-copy"><strong>Department</strong><small>${dept ? esc(dept.short) : "Choose branch"}</small></span>
      </a>
      <span class="syl-step-line${s1Done ? " is-done" : ""}" aria-hidden="true"></span>
      ${dept
        ? `<a href="#/syllabus/${esc(dept.id)}" class="syl-step${step === 2 ? " is-active" : ""}${s2Done ? " is-done" : ""}">
            <span class="syl-step-num">${s2Done ? "✓" : "2"}</span>
            <span class="syl-step-copy"><strong>Semester</strong><small>${sem ? `Semester ${sem}` : "Pick S1–S8"}</small></span>
          </a>`
        : `<span class="syl-step is-upcoming">
            <span class="syl-step-num">2</span>
            <span class="syl-step-copy"><strong>Semester</strong><small>Pick S1–S8</small></span>
          </span>`}
      <span class="syl-step-line${s2Done ? " is-done" : ""}" aria-hidden="true"></span>
      <span class="syl-step${step === 3 ? " is-active" : " is-upcoming"}">
        <span class="syl-step-num">3</span>
        <span class="syl-step-copy"><strong>Syllabus</strong><small>${sem ? "Pick subject" : "Open modules"}</small></span>
      </span>
    </nav>`;
  }

  function renderSyllabusPage(app, deptId, semRaw) {
    /* Step 1: Always ask for department first */
    if (!deptId) {
      const realDepts = DEPARTMENTS.filter((d) => SUBJECTS.some((s) => s.dept === d.id && !s.isSample));
      app.innerHTML = `<section class="page-section"><div class="container">
        ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "Syllabus" }])}
        <div class="page-banner">${buildBannerHead("SYLLABUS FINDER", "Choose your", "department", `First select your <span class="desc-token">branch</span> below, then pick your semester to open any subject's full syllabus or lab experiments.`, "token", [`${DEPARTMENTS.length} Departments`, `${SUBJECTS.length} Subjects`, `${realDepts.map((d) => d.short).join(" & ")} KTU 2024 Ready`])}</div>
        ${buildSyllabusStepper(1, null, null)}
        ${buildBranchBentoGrid({ mode: "syllabus" })}
      </div></section>`;
      bindBentoSpotlight(app);
      return;
    }

    const dept = getDept(deptId);
    if (!dept) return renderNotFound(app, `Department "${deptId}" not found.`);
    const deptSubs = SUBJECTS.filter((s) => s.dept === dept.id);
    const activeSemCount = new Set(deptSubs.map((s) => Number(s.sem))).size;

    /* Step 2: Department chosen — pick semester */
    if (semRaw == null) {
      const parts = splitTitleHighlight(dept.name);
      app.innerHTML = `<section class="page-section"><div class="container">
        ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "Syllabus", href: "#/syllabus" }, { label: dept.short }])}
        ${buildDeptSwitcher(dept.id, "syllabus")}
        <div class="page-banner dept-hero-banner" data-branch="${esc(dept.id)}">
          <span class="branch-bento-watermark" aria-hidden="true">${BRANCH_SUITS[dept.id] || "♠"}</span>
          ${buildBannerHead(`${dept.short} · SYLLABUS`, parts.lead, parts.highlight, `Now pick your <span class="desc-token">${esc(dept.short)} semester</span> below to view every course syllabus and lab manual.`, "token", [`${deptSubs.length} Subject${deptSubs.length === 1 ? "" : "s"}`, `${activeSemCount} Active Semester${activeSemCount === 1 ? "" : "s"}`])}
          <span class="branch-seal dept-hero-seal">${icon(dept.icon, 28)}</span>
        </div>
        ${buildSyllabusStepper(2, dept, null)}
        ${buildSemPortalGrid(dept, "syllabus")}
      </div></section>`;
      return;
    }

    /* Step 3: Department & Semester chosen — open any subject syllabus */
    const sem = Number(semRaw);
    if (!Number.isInteger(sem) || sem < 1 || sem > 8) return renderNotFound(app, "Invalid semester route.");
    const all = getSubjects(dept.id, sem);
    const types = [...new Set(all.map((s) => s.type).filter(Boolean))];
    let activeType = "all";

    const draw = (q) => {
      const term = (q || "").trim().toLowerCase();
      const kept = all.filter((s) => {
        if (activeType !== "all" && s.type !== activeType) return false;
        return !term || s.name.toLowerCase().includes(term) || (s.code || "").toLowerCase().includes(term) || (s.type || "").toLowerCase().includes(term);
      });
      if (!kept.length) {
        return `<div class="empty-state" style="grid-column: 1 / -1;">
          <h2 class="empty-state-title">${all.length ? "No matching subjects" : `No syllabus added for ${esc(dept.short)} S${sem} yet`}</h2>
          <p class="empty-state-text">Pick another semester above or switch departments.</p>
          <a href="#/syllabus/${esc(dept.id)}" class="btn btn-sm btn-primary">← Pick another semester</a>
        </div>`;
      }
      return kept.map((s) => {
        const isLab = (s.type || "").toLowerCase() === "lab" || (s.experiments?.length && !s.modules?.length);
        const modCount = isLab ? (s.experiments?.length || 0) : (s.modules?.length || 0);
        return `<a href="#/dept/${esc(dept.id)}/sem/${sem}/${esc(s.id)}/syllabus" class="card card-interactive syl-subject-card" data-branch="${esc(dept.id)}">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:12px;">
            <div class="card-icon">${icon(isLab ? "clipboard" : "list-checks", 20)}</div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
              ${s.isSample ? `<span class="badge badge-sample">Sample</span>` : ""}
              <span class="badge">${esc(s.code)}</span>
            </div>
          </div>
          <h2 style="font-size:1.08rem;font-weight:700;line-height:1.3;">${esc(s.name)}</h2>
          <p class="card-muted" style="margin-top:8px;font-size:0.84rem;flex:1;">${modCount ? `${modCount} ${isLab ? "lab item" : "module"}${modCount === 1 ? "" : "s"}` : "Syllabus pending"}${s.credits != null && s.credits !== "" ? ` · ${esc(s.credits)} credits` : ""}</p>
          <div style="margin-top:14px;display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:0.82rem;font-weight:700;">
            <span>${esc(s.type || (isLab ? "Lab" : "Theory"))}</span>
            <span>${isLab ? "Open Lab List →" : "Open Syllabus →"}</span>
          </div>
        </a>`;
      }).join("");
    };

    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "Syllabus", href: "#/syllabus" }, { label: dept.short, href: `#/syllabus/${dept.id}` }, { label: `S${sem}` }])}
      ${buildDeptSwitcher(dept.id, "syllabus")}
      <div class="page-banner dept-hero-banner" data-branch="${esc(dept.id)}">
        <span class="branch-bento-watermark" aria-hidden="true">${BRANCH_SUITS[dept.id] || "♠"}</span>
        ${buildBannerHead(`${dept.short} · S${sem} SYLLABUS`, `${dept.short} Semester`, String(sem), `Open any subject below to jump directly into its <span class="desc-token">module syllabus</span> or lab experiments.`, "token", [`${all.length} Subject${all.length === 1 ? "" : "s"}`, ...(types.slice(0, 3).map((t) => `${all.filter((s) => s.type === t).length} ${esc(t)}`))])}
        <a href="#/dept/${esc(dept.id)}/sem/${sem}" class="btn btn-sm">All S${sem} Resources →</a>
      </div>
      ${buildSyllabusStepper(3, dept, sem)}
      <div class="filter-bar">
        <div class="search-inline-wrap">${icon("search", 16)}<input id="syl-search" type="search" class="input-control" placeholder="Search ${esc(dept.short)} S${sem} syllabus..."></div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<a href="#/syllabus/${esc(dept.id)}/sem/${n}" class="chip${n === sem ? " is-active" : ""}" style="min-width:44px;height:38px;">S${n}</a>`).join("")}</div>
      </div>
      ${types.length > 1 ? `<div class="filter-bar type-filter-bar" role="group" aria-label="Filter by course type" style="margin-top:-8px;">
        <button type="button" class="chip is-active" style="height:34px;font-size:0.78rem;" data-syl-type="all">All (${all.length})</button>
        ${types.map((t) => `<button type="button" class="chip" style="height:34px;font-size:0.78rem;" data-syl-type="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>` : ""}
      <div class="grid-3 grid-swap-in" id="syl-grid">${draw("")}</div>
    </div></section>`;

    const searchEl = document.getElementById("syl-search");
    const gridEl = document.getElementById("syl-grid");
    const refreshGrid = () => {
      gridEl.innerHTML = draw(searchEl?.value || "");
      gridEl.classList.remove("grid-swap-in");
      void gridEl.offsetWidth;
      gridEl.classList.add("grid-swap-in");
    };
    searchEl?.addEventListener("input", () => { gridEl.innerHTML = draw(searchEl.value); });
    app.querySelectorAll("[data-syl-type]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeType = btn.getAttribute("data-syl-type") || "all";
        app.querySelectorAll("[data-syl-type]").forEach((b) => b.classList.toggle("is-active", b === btn));
        refreshGrid();
      });
    });
  }

  function renderDepartmentsPage(app) {
    const allSample = SUBJECTS.every((s) => s.isSample);
    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "Departments" }])}
      <div class="page-banner">${buildBannerHead("ALL BRANCHES", "Explore all", "departments", `Choose any branch to open its <span class="desc-token">Semesters 1–8</span> dashboard — complete with syllabus topics, labs, and study packs.`, "token", [`${DEPARTMENTS.length} Branches`, `${DEPARTMENTS.length * 8} Semesters`, `${SUBJECTS.length} Subjects`])}${sampleBadge(allSample)}</div>
      ${buildBranchBentoGrid({ mode: "dept" })}
    </div></section>`;
    bindBentoSpotlight(app);
  }

  function renderDepartmentPage(app, deptId) {
    const dept = getDept(deptId);
    if (!dept) return renderNotFound(app, `Department "${deptId}" not found.`);
    const parts = splitTitleHighlight(dept.name);
    const deptSubs = SUBJECTS.filter((s) => s.dept === dept.id);
    const activeSemCount = new Set(deptSubs.map((s) => Number(s.sem))).size;
    const realCount = deptSubs.filter((s) => !s.isSample).length;
    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "Departments", href: "#/departments" }, { label: dept.short }])}
      ${buildDeptSwitcher(dept.id, "dept")}
      <div class="page-banner dept-hero-banner" data-branch="${esc(dept.id)}">
        <span class="branch-bento-watermark" aria-hidden="true">${BRANCH_SUITS[dept.id] || "♠"}</span>
        ${buildBannerHead(`${dept.short} · SEMESTERS 1–8`, parts.lead, parts.highlight, `<strong class="desc-lead">${esc(dept.description)}</strong>`, "bar", [`${deptSubs.length} Subject${deptSubs.length === 1 ? "" : "s"}`, `${activeSemCount} Active Semester${activeSemCount === 1 ? "" : "s"}`, ...(realCount ? [`${realCount} KTU 2024 Official`] : ["Sample Preview"])])}
        <div class="dept-hero-actions">
          <span class="branch-seal dept-hero-seal">${icon(dept.icon, 28)}</span>
          <a href="#/syllabus/${esc(dept.id)}" class="btn btn-sm">View ${esc(dept.short)} Syllabus →</a>
        </div>
      </div>
      ${buildSemPortalGrid(dept, "dept")}
    </div></section>`;
  }

  function renderSemesterPage(app, deptId, semRaw) {
    const dept = getDept(deptId);
    const sem = Number(semRaw);
    if (!dept || !Number.isInteger(sem) || sem < 1 || sem > 8) return renderNotFound(app, "Invalid semester route.");
    const all = getSubjects(dept.id, sem);
    const allSample = all.length > 0 && all.every((s) => s.isSample);
    const types = [...new Set(all.map((s) => s.type).filter(Boolean))];
    let activeType = "all";

    const draw = (q) => {
      const term = (q || "").trim().toLowerCase();
      const kept = all.filter((s) => {
        if (activeType !== "all" && s.type !== activeType) return false;
        return !term || s.name.toLowerCase().includes(term) || (s.code || "").toLowerCase().includes(term) || (s.type || "").toLowerCase().includes(term);
      });
      if (!kept.length) return `<div class="empty-state" style="grid-column: 1 / -1;"><h2 class="empty-state-title">${all.length ? "No matching subjects" : `No subjects in ${esc(dept.short)} S${sem} yet`}</h2><p class="empty-state-text">Add subjects inside <code>js/data.js</code>.</p></div>`;
      return kept.map((s) => {
        const isLab = (s.type || "").toLowerCase() === "lab" || (s.experiments?.length && !s.modules?.length);
        return `<a href="#/dept/${esc(dept.id)}/sem/${sem}/${esc(s.id)}" class="card card-interactive">
          <div style="display: flex; justify-content: space-between; align-items: flex-start; gap: 8px; margin-bottom: 14px;">
            <div class="card-icon">${icon(isLab ? "clipboard" : "book-open", 20)}</div>
            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:flex-end;">
              ${subjectHasContent(s) ? "" : `<span class="badge">Coming soon</span>`}
              <span class="badge">${esc(s.code)}</span>
            </div>
          </div>
          <h2 style="font-size: 1.12rem; font-weight: 700; line-height: 1.28;">${esc(s.name)}</h2>
          <p class="card-muted" style="margin-top: 8px; font-size: 0.84rem; flex: 1;">${esc(subjectSummary(s))}</p>
          <div style="margin-top: 14px; display:flex; align-items:center; justify-content:space-between; gap:8px; font-size: 0.82rem; font-weight: 600;">
            <span>${s.type ? esc(s.type) : `${RESOURCES_META.length} resources`}</span>
            <span>Open →</span>
          </div>
        </a>`;
      }).join("");
    };
    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: dept.short, href: `#/dept/${dept.id}` }, { label: `Semester ${sem}` }])}
      <div class="page-banner">${buildBannerHead(`${dept.short} · S${sem} · ${all.length} SUBJECT${all.length === 1 ? "" : "S"}`, `${dept.short} Semester`, String(sem), `Browse <span class="desc-token">${esc(dept.name)}</span> courses for Semester ${sem} — open any card for syllabus, labs, and resources.`, "token", types.length ? types.map((t) => `${all.filter((s) => s.type === t).length} ${esc(t)}`) : [])}${sampleBadge(allSample)}</div>
      <div class="filter-bar">
        <div class="search-inline-wrap">${icon("search", 16)}<input id="sem-search" type="search" class="input-control" placeholder="Filter subjects in S${sem}..."></div>
        <div style="display: flex; flex-wrap: wrap; gap: 6px;">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<a href="#/dept/${esc(dept.id)}/sem/${n}" class="chip${n === sem ? " is-active" : ""}" style="min-width: 44px; height: 38px;">S${n}</a>`).join("")}</div>
      </div>
      ${types.length > 1 ? `<div class="filter-bar type-filter-bar" role="group" aria-label="Filter by course type" style="margin-top: -8px;">
        <button type="button" class="chip is-active" style="height:34px;font-size:0.78rem;" data-type-filter="all">All (${all.length})</button>
        ${types.map((t) => `<button type="button" class="chip" style="height:34px;font-size:0.78rem;" data-type-filter="${esc(t)}">${esc(t)}</button>`).join("")}
      </div>` : ""}
      <div class="grid-3" id="sem-grid">${draw("")}</div>
    </div></section>`;
    const searchEl = document.getElementById("sem-search");
    const gridEl = document.getElementById("sem-grid");
    searchEl?.addEventListener("input", (e) => { gridEl.innerHTML = draw(e.target.value); });
    app.querySelectorAll("[data-type-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeType = btn.getAttribute("data-type-filter") || "all";
        app.querySelectorAll("[data-type-filter]").forEach((b) => b.classList.toggle("is-active", b === btn));
        gridEl.innerHTML = draw(searchEl?.value || "");
        gridEl.classList.remove("grid-swap-in");
        void gridEl.offsetWidth;
        gridEl.classList.add("grid-swap-in");
      });
    });
  }

  function renderSubjectDashboard(app, deptId, semRaw, subjectId) {
    const dept = getDept(deptId);
    const sem = Number(semRaw);
    const sub = getSubject(deptId, sem, subjectId);
    if (!dept || !sub) return renderNotFound(app, `Subject "${subjectId}" not found.`);
    recordLastViewed(sub);
    const base = `#/dept/${dept.id}/sem/${sem}/${sub.id}`;
    const isLab = (sub.experiments?.length || 0) > 0 && !(sub.modules?.length || 0);
    const metaBits = [sub.code, `${dept.short} S${sem}`];
    if (sub.credits != null && sub.credits !== "") metaBits.push(`${sub.credits} credit${Number(sub.credits) === 1 ? "" : "s"}`);
    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: dept.short, href: `#/dept/${dept.id}` }, { label: `S${sem}`, href: `#/dept/${dept.id}/sem/${sem}` }, { label: sub.shortName || sub.name }])}
      <div class="page-banner">
        <div class="banner-head-stack">
          <span class="section-eyebrow">${esc(metaBits.join(" · "))}${sub.type ? ` · ${esc(sub.type)}` : ""}</span>
          <h1 class="page-banner-title">${(() => { const p = splitTitleHighlight(sub.name); return `${p.lead ? `${esc(p.lead)} ` : ""}<span class="stamp-highlight stamp-highlight--sm">${esc(p.highlight)}</span>`; })()}</h1>
          <p class="desc-accent-bar page-banner-desc-v"><strong class="desc-lead">${esc(subjectSummary(sub))}</strong> — pick any tab below to jump straight in.</p>
          <div class="desc-pills">
            <span class="desc-pill"><span class="desc-pill-dot" aria-hidden="true"></span>${esc(sub.code)}</span>
            ${sub.modules?.length ? `<span class="desc-pill">${sub.modules.length} Modules</span>` : ""}
            ${sub.experiments?.length ? `<span class="desc-pill">${sub.experiments.length} Lab Items</span>` : ""}
            ${sub.credits != null && sub.credits !== "" ? `<span class="desc-pill">${esc(sub.credits)} Credits</span>` : ""}
          </div>
        </div>
        ${sampleBadge(sub.isSample)}
      </div>
      <div class="grid-4">${RESOURCES_META.map((r) => {
        const desc = (r.slug === "syllabus" && isLab) ? "Full list of lab experiments and practical tasks." : r.description;
        return `<a href="${base}/${esc(r.slug)}" class="card card-interactive">
          <div class="card-icon" style="width: 48px; height: 48px; margin-bottom: 14px;">${icon(r.icon, 24)}</div>
          <h2 style="font-size: 1.05rem; font-weight: 700;">${esc(r.title)}</h2>
          <p class="card-muted" style="margin-top: 8px; font-size: 0.84rem; flex: 1;">${esc(desc)}</p>
        </a>`;
      }).join("")}</div>
    </div></section>`;
  }

  function renderResourcePage(app, deptId, semRaw, subjectId, slug) {
    const dept = getDept(deptId);
    const sem = Number(semRaw);
    const sub = getSubject(deptId, sem, subjectId);
    const meta = RESOURCES_META.find((r) => r.slug === slug);
    if (!dept || !sub || !meta) return renderNotFound(app, `Resource "${slug}" not found.`);
    const base = `#/dept/${dept.id}/sem/${sem}/${sub.id}`;
    const emptyCard = (title, text, actionHtml) => `<div class="empty-state" style="padding: 40px 24px;">
      <span class="badge" style="margin-bottom: 10px;">Coming soon</span>
      <h2 class="empty-state-title">${esc(title)}</h2>
      <p class="empty-state-text" style="${actionHtml ? "" : "margin-bottom: 0;"}">${esc(text)}</p>
      ${actionHtml || ""}
    </div>`;
    let body = "";

    if (slug === "notes") {
      if (sub.modules?.length) {
        body = `<div style="display: grid; gap: 16px;">${sub.modules.map((m) => {
          const pdf = resolvePdfUrl(m.pdf);
          const expected = `${SITE.pdfBase}/${sub.dept}/sem${sub.sem}/${sub.id}/module${m.no}.pdf`;
          return `<article class="card">
            <div style="display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px;">
              <div><span class="badge">Module ${m.no}</span> ${sampleBadge(m.isSample)}<h2 style="margin-top: 10px; font-size: 1.2rem; font-weight: 700;">${esc(m.title)}</h2>${m.description ? `<p class="card-muted" style="margin-top: 4px; font-size: 0.88rem;">${esc(m.description)}</p>` : ""}</div>
              <div style="display: flex; flex-wrap: wrap; gap: 8px;">${pdf ? `<button type="button" class="btn btn-sm btn-primary" data-preview-pdf="${esc(pdf)}" data-preview-title="${esc(sub.name + " · Module " + m.no)}" data-preview-sub="${esc(m.title)}">Preview</button><button type="button" class="btn btn-sm" data-preview-pdf="${esc(pdf)}" data-preview-title="${esc(sub.name + " · Module " + m.no)}" data-preview-sub="${esc(m.title)}" data-preview-fs="1">Full Screen</button><a href="${esc(pdf)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm">${icon("external", 14)} New Tab</a><a href="${esc(pdf)}" download class="btn btn-sm">${icon("download", 14)} Download</a>` : `<button type="button" class="btn btn-sm is-disabled" disabled>Coming soon</button>`}</div>
            </div>
            ${pdf ? `<div class="pdf-inline-box"><iframe class="pdf-inline-frame" src="${esc(pdf)}" title="Module ${m.no} PDF" loading="lazy"></iframe></div>` : `<div class="coming-soon-box"><div><strong>Module ${m.no} PDF — Coming soon</strong><div class="coming-soon-path">${esc(expected)}</div></div><span class="badge">Coming soon</span></div>`}
          </article>`;
        }).join("")}</div>`;
      } else if (sub.experiments?.length) {
        body = emptyCard("Lab course — view experiments in Syllabus", "This is a practical laboratory course with experiments listed in the Syllabus tab.", `<a href="${base}/syllabus" class="btn btn-sm btn-primary">Open Lab Experiments →</a>`);
      } else {
        body = emptyCard("Module notes coming soon", "No PDF notes have been uploaded for this subject yet.");
      }
    } else if (slug === "syllabus") {
      if (sub.modules?.length) {
        body = `<div class="filter-bar"><button type="button" class="btn btn-sm" id="acc-expand">Expand All</button><button type="button" class="btn btn-sm" id="acc-collapse">Collapse All</button></div>
        <div class="accordion-list">${sub.modules.map((m, i) => `<div class="accordion-item${i === 0 ? " is-open" : ""}">
          <button type="button" class="accordion-trigger" aria-expanded="${i === 0}" aria-controls="sp-${i}">
            <span><span class="badge" style="margin-right: 10px;">Module ${m.no}</span>${esc(m.title)}${m.description ? `<span class="card-muted" style="margin-left: 10px; font-weight: 400; font-size: 0.8rem;">${esc(m.description)}</span>` : ""}</span>
            <span class="accordion-chevron">${icon("chevron-down", 18)}</span>
          </button>
          <div class="accordion-panel" id="sp-${i}"${i === 0 ? "" : " hidden"}><ul class="topic-list">${(m.topics || []).map((t) => `<li><span class="topic-bullet"></span><span>${esc(t)}</span></li>`).join("")}</ul></div>
        </div>`).join("")}</div>`;
      } else if (sub.experiments?.length) {
        const isSectionHead = (line) => /^(part\s+[a-z0-9]|warm up|wireshark based|socket programming|cisco|microwave experiments|optical experiments|antenna experiments)/i.test(line.trim());
        body = `<div class="card"><div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;"><h2 style="font-size:1.18rem;font-weight:700;">Lab Experiments &amp; Practical List</h2><span class="badge">${sub.experiments.length} items</span></div>
        <ul class="exp-list">${sub.experiments.map((ex) => isSectionHead(ex)
          ? `<li class="exp-heading">${esc(ex)}</li>`
          : `<li class="exp-item"><span class="topic-bullet"></span><span>${esc(ex)}</span></li>`).join("")}</ul></div>`;
      } else {
        body = emptyCard("Syllabus coming soon", "Module topics haven't been added for this subject yet.");
      }
    } else if (["model", "series"].includes(slug)) {
      const list = sub[slug] || [];
      body = list.length ? `<div class="grid-3">${list.map((p, i) => {
        const pdf = resolvePdfUrl(p.pdf);
        const expected = `${SITE.pdfBase}/${sub.dept}/sem${sub.sem}/${sub.id}/${slug === "series" ? `series${i + 1}` : `${slug}-${p.year || i + 1}`}.pdf`;
        return `<article class="card" style="display: flex; flex-direction: column; justify-content: space-between; gap: 14px;">
          <div><div style="display: flex; justify-content: space-between; gap: 8px;"><span class="badge">${esc(p.year || p.label || slug.toUpperCase())}</span>${sampleBadge(p.isSample)}</div><h2 style="margin-top: 12px; font-size: 1.12rem; font-weight: 700;">${esc(p.title)}</h2><p class="card-muted" style="margin-top: 4px; font-size: 0.84rem;">${esc(p.university)}</p></div>
          ${pdf ? `<div style="display: flex; gap: 8px; flex-wrap: wrap;"><button type="button" class="btn btn-sm btn-primary" data-preview-pdf="${esc(pdf)}" data-preview-title="${esc(sub.name + " · " + p.title)}" data-preview-sub="${esc(p.university)}">Preview</button><a href="${esc(pdf)}" download class="btn btn-sm">${icon("download", 14)} Download</a></div>` : `<div><span class="badge" style="margin-bottom: 8px;">Coming soon</span><div class="coming-soon-path">${esc(expected)}</div></div>`}
        </article>`;
      }).join("")}</div>` : emptyCard(`${meta.title} coming soon`, `No ${meta.short.toLowerCase()} have been uploaded for ${sub.code} yet.`);
    } else if (slug === "youtube") {
      const vids = sub.videos || [];
      body = `${vids.length ? `<div class="grid-3">${vids.map((v) => `<article class="card" style="display: flex; flex-direction: column; justify-content: space-between;">
        <div><div class="video-thumb">${icon("play-circle", 42)}</div><span class="badge">${esc(v.channel)}</span> ${sampleBadge(v.isSample)}<h2 style="margin-top: 10px; font-size: 1.05rem; font-weight: 700;">${esc(v.title)}</h2><p class="card-muted" style="margin-top: 4px; font-size: 0.82rem;">Duration: ${esc(v.duration)}</p></div>
        <div style="margin-top: 14px;">${v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">Watch →</a>` : `<button type="button" class="btn btn-sm is-disabled" disabled>Coming soon</button>`}</div>
      </article>`).join("")}</div>` : emptyCard("Subject playlists coming soon", `No YouTube playlists linked for ${sub.code} yet. Check the recommended channels below.`)}
      <div class="card" style="margin-top: 22px;"><h2 style="font-size: 1.18rem; font-weight: 700;">Recommended Channels</h2><div class="grid-4" style="margin-top: 14px;">${RECOMMENDED_CHANNELS.map((c) => `<div class="list-row" style="flex-direction: column; align-items: flex-start; gap: 6px;"><strong>${esc(c.name)}</strong><span class="badge">${esc(c.focus)}</span><span class="card-muted" style="font-size: 0.8rem;">${esc(c.note)}</span></div>`).join("")}</div></div>`;
    } else if (slug === "important") {
      const items = sub.important || [];
      if (!items.length) {
        body = emptyCard("Important questions coming soon", `No important questions have been added for ${sub.code} yet.`);
      } else {
        const shown = state.importantFilter === "all" ? items : items.filter((q) => q.type === state.importantFilter);
        body = `<div class="filter-bar">${[["all", "All"], ["long", "Long Answer"], ["short", "Short Answer"], ["frequent", "Frequently Asked"]].map(([k, l]) => `<button type="button" class="chip${state.importantFilter === k ? " is-active" : ""}" data-imp-cat="${k}">${l}</button>`).join("")}</div>
        <div style="display: grid; gap: 12px;">${shown.map((q) => `<article class="card"><div style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 10px;"><span class="badge">${q.type === "long" ? "Long Answer" : q.type === "short" ? "Short Answer" : "Frequently Asked"}</span>${q.high ? `<span class="badge badge-high">High Importance</span>` : ""}${sampleBadge(q.isSample)}</div><p style="font-size: 0.96rem;">${esc(q.text)}</p></article>`).join("")}</div>`;
      }
    } else if (slug === "revision") {
      const revs = sub.revision || [];
      body = revs.length ? `<div style="display: grid; gap: 16px;">${revs.map((r) => `<article class="card" style="display: grid; gap: 14px;">
        <div style="display: flex; justify-content: space-between; gap: 10px; flex-wrap: wrap;"><h2 style="font-size: 1.2rem; font-weight: 700;">${esc(r.topic)}</h2>${sampleBadge(r.isSample)}</div>
        <p class="card-muted">${esc(r.summary)}</p>
        ${r.formulas?.length ? `<div class="formula-expr">${esc(r.formulas.join("   |   "))}</div>` : ""}
        ${r.points?.length ? `<ul class="topic-list">${r.points.map((pt) => `<li><span class="topic-bullet"></span><span>${esc(pt)}</span></li>`).join("")}</ul>` : ""}
        ${r.definitions?.length ? `<div class="grid-2">${r.definitions.map((d) => `<div class="list-row" style="flex-direction: column; align-items: flex-start;"><strong>${esc(d.term)}</strong><span class="card-muted" style="font-size: 0.84rem;">${esc(d.desc)}</span></div>`).join("")}</div>` : ""}
        ${r.flow?.length ? `<div class="flow-row">${r.flow.map((f, i) => `<span class="flow-step">${esc(f)}</span>${i < r.flow.length - 1 ? "→" : ""}`).join("")}</div>` : ""}
      </article>`).join("")}</div>` : emptyCard("Quick revision notes coming soon", `No revision sheets have been added for ${sub.code} yet.`);
    }

    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: dept.short, href: `#/dept/${dept.id}` }, { label: `S${sem}`, href: `#/dept/${dept.id}/sem/${sem}` }, { label: sub.shortName || sub.name, href: base }, { label: meta.short }])}
      <div class="page-banner">${buildBannerHead(`${sub.code} · ${meta.tag}`, sub.name, meta.short, `<strong class="desc-lead">${esc(meta.title)}</strong> — ${esc(subjectSummary(sub))}`, "bar", [esc(dept.short), `S${sem}`, ...(sub.type ? [esc(sub.type)] : [])])}${sampleBadge(sub.isSample)}</div>
      <nav class="resource-tabs" aria-label="Resources">${RESOURCES_META.map((r) => `<a href="${base}/${esc(r.slug)}" class="resource-tab${r.slug === slug ? " is-active" : ""}">${esc(r.short)}</a>`).join("")}</nav>
      ${body}
    </div></section>`;

    if (slug === "syllabus") {
      const items = Array.from(app.querySelectorAll(".accordion-item"));
      items.forEach((it) => {
        const t = it.querySelector(".accordion-trigger"), p = it.querySelector(".accordion-panel");
        t.addEventListener("click", () => {
          const open = t.getAttribute("aria-expanded") === "true";
          t.setAttribute("aria-expanded", String(!open)); it.classList.toggle("is-open", !open); p.hidden = open;
        });
      });
      document.getElementById("acc-expand")?.addEventListener("click", () => items.forEach((it) => { it.classList.add("is-open"); it.querySelector(".accordion-trigger").setAttribute("aria-expanded", "true"); it.querySelector(".accordion-panel").hidden = false; }));
      document.getElementById("acc-collapse")?.addEventListener("click", () => items.forEach((it) => { it.classList.remove("is-open"); it.querySelector(".accordion-trigger").setAttribute("aria-expanded", "false"); it.querySelector(".accordion-panel").hidden = true; }));
    }
    if (slug === "important") {
      app.querySelectorAll("[data-imp-cat]").forEach((btn) => btn.addEventListener("click", () => { state.importantFilter = btn.getAttribute("data-imp-cat"); renderResourcePage(app, deptId, semRaw, subjectId, slug); }));
    }
    bindPdfButtons(app);
  }

  function renderCalendarPage(app, isRerender) {
    const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
    const shortMonths = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const weekdays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    const meta = typeof CALENDAR_META !== "undefined" ? CALENDAR_META : null;
    const semOrder = ["S2", "S4", "S6", "S8"];

    const parseIso = (ds) => {
      const [y, m, d] = String(ds || "").split("-").map(Number);
      return new Date(y || 2026, (m || 1) - 1, d || 1);
    };
    const fmtShort = (ds) => {
      const dt = parseIso(ds);
      return `${dt.getDate()} ${shortMonths[dt.getMonth()]}`;
    };
    const fmtFull = (ds) => {
      const dt = parseIso(ds);
      return `${weekdays[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]} ${dt.getFullYear()}`;
    };
    const fmtRange = (ev) => ev.endDate && ev.endDate !== ev.date
      ? `${fmtShort(ev.date)} – ${fmtShort(ev.endDate)}`
      : `${fmtShort(ev.date)}`;
    const daysFromToday = (ds) => {
      const now = new Date();
      const t0 = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
      const t1 = parseIso(ds).getTime();
      return Math.round((t1 - t0) / 86400000);
    };
    const relLabel = (ds) => {
      const diff = daysFromToday(ds);
      if (diff === 0) return "Today";
      if (diff === 1) return "Tomorrow";
      if (diff > 1) return `In ${diff} days`;
      return `${Math.abs(diff)}d ago`;
    };
    const eventMatchesSem = (ev, sem) => sem === "all" || !Array.isArray(ev.sems) || ev.sems.includes(sem);
    const eventCoversDate = (ev, ds) => ev.date <= ds && ds <= (ev.endDate || ev.date);
    const typeRank = (t) => t === "exam" ? 0 : (t === "holiday" ? 1 : 2);
    const typeLabel = (t) => t === "exam" ? "Exam" : (t === "holiday" ? "Holiday" : "Academic");

    /* Crisp short labels so calendar cells are readable without "..." clutter */
    const shortLabel = (ev) => {
      const t = ev.title;
      if (/Reopening/i.test(t)) return "Reopens";
      if (/^Christmas Vacation/i.test(t)) return "Christmas";
      if (/Mannam/i.test(t)) return "Mannam";
      if (/Republic Day/i.test(t)) return "Republic Day";
      if (/CV Camp/i.test(t)) return "CV Camp";
      if (/Maha Shivaratri/i.test(t)) return "Shivaratri";
      if (/Id-ul-Fitr|Ramzan/i.test(t)) return "Ramzan";
      if (/Maundy/i.test(t)) return "Maundy Thu";
      if (/Good Friday/i.test(t)) return "Good Friday";
      if (/Ambedkar/i.test(t)) return "Ambedkar";
      if (/Vishu/i.test(t)) return "Vishu";
      if (/May Day/i.test(t)) return "May Day";
      if (/Bakrid/i.test(t)) return "Bakrid";
      if (/Muharam/i.test(t)) return "Muharam";
      if (/First Series/i.test(t)) return state.calSem === "all" ? `Series 1 · ${(ev.sems || []).join("/")}` : "Series 1";
      if (/Second Series/i.test(t)) return state.calSem === "all" ? `Series 2 · ${(ev.sems || []).join("/")}` : "Series 2";
      if (/End Semester Examinations/i.test(t)) return state.calSem === "all" ? `${(ev.sems || []).join("/")} Exam` : "End Sem Exam";
      if (/Lab Examinations/i.test(t)) return "Lab Exams";
      if (/Commencement of B\.Tech .*[Cc]lasses/i.test(t)) return state.calSem === "all" ? `${(ev.sems || []).join("/")} Starts` : "Classes Start";
      if (/Class Ends/i.test(t)) return state.calSem === "all" ? `${(ev.sems || []).join("/")} Ends` : "Classes End";
      if (/Reopening/i.test(t)) return "Reopens";
      if (/Semester Enrollment begins/i.test(t)) return "Enroll Opens";
      if (/Semester Enrollment ends/i.test(t)) return "Enroll Ends";
      if (/Course Selection and Mapping begins/i.test(t)) return "Course Pick";
      if (/Course Selection and Mapping ends/i.test(t)) return "Course Ends";
      if (/corrections related to Course Selection/i.test(t)) return "Course Fix";
      if (/Exam Registration begins/i.test(t)) return "Exam Reg";
      if (/Exam Registration ends/i.test(t)) return "Reg Ends";
      if (/College-level [Ss]ubmission/i.test(t)) return "Reg Submit";
      if (/First Advisory/i.test(t)) return "Advisory 1";
      if (/Second Advisory/i.test(t)) return "Advisory 2";
      if (/First Internal Audit/i.test(t)) return "IQAC Audit";
      if (/Midterm Survey/i.test(t)) return "Survey 1";
      if (/Survey 2/i.test(t)) return "Survey 2";
      if (/Feedback/i.test(t)) return "Feedback";
      if (/Mini Project/i.test(t)) return "Mini Project";
      if (/Entering Attendance & Internal Marks/i.test(t)) return "IA & Att. Due";
      if (/Entering Attendance/i.test(t)) return "Att. Due";
      if (/Entering Internal/i.test(t)) return "IA Marks Due";
      if (/Valuation Camp/i.test(t)) return "Valuation";
      return t.slice(0, 14);
    };

    /* Plain-English titles for lists & day details */
    const friendlyTitle = (ev) => {
      const t = ev.title;
      const semTxt = (ev.sems || []).join(", ");
      if (/Reopening/i.test(t)) return "Colleges Reopen After Vacation";
      if (/^Christmas Vacation/i.test(t)) return "Christmas Vacation";
      if (/CV Camp/i.test(t)) return "CV Camp — No Classes";
      if (/Commencement of B\.Tech .*[Cc]lasses/i.test(t)) return `Classes Begin (${semTxt})`;
      if (/Semester Enrollment begins/i.test(t)) return "Semester Enrollment Opens";
      if (/Semester Enrollment ends/i.test(t)) return "Semester Enrollment Closes";
      if (/Course Selection and Mapping begins/i.test(t)) return "Course Selection Opens";
      if (/Course Selection and Mapping ends/i.test(t)) return "Course Selection Closes";
      if (/corrections related to Course Selection/i.test(t)) return "Last Day to Fix Course Selection";
      if (/Exam Registration begins/i.test(t)) return "Exam Registration Opens";
      if (/Exam Registration ends/i.test(t)) return "Exam Registration Closes";
      if (/College-level [Ss]ubmission/i.test(t)) return "Exam Reg. Submission (College)";
      if (/First Advisory/i.test(t)) return "1st Advisory Meeting Deadline";
      if (/Second Advisory/i.test(t)) return "2nd Advisory Meeting Deadline";
      if (/First Internal Audit/i.test(t)) return "1st Internal Audit (IQAC)";
      if (/Midterm Survey/i.test(t)) return "KTU Midterm Survey";
      if (/Survey 2/i.test(t)) return "KTU Survey 2 (Syllabus)";
      if (/Feedback/i.test(t)) return "Student Feedback (Mandatory)";
      if (/First Series/i.test(t)) return `First Series Test Ends (${semTxt})`;
      if (/Second Series/i.test(t)) return `Second Series Test Ends (${semTxt})`;
      if (/Honours & Minor Mini Project/i.test(t)) return "Honours/Minor Mini Project Eval";
      if (/S6 Mini Project/i.test(t)) return "S6 Mini Project Evaluation";
      if (/Class Ends/i.test(t)) return `Classes End & IA Marks Out (${semTxt})`;
      if (/Entering Attendance & Internal Marks/i.test(t)) return "Attendance & IA Upload Deadline";
      if (/Entering Attendance/i.test(t)) return "Attendance Upload Deadline";
      if (/Entering Internals|Entering Internal Marks/i.test(t)) {
        return /table #34/i.test(t) ? "IA Marks Upload Deadline (Table #34)" : "IA Marks Upload Deadline";
      }
      if (/End Semester Examinations/i.test(t)) return `End Semester Exams Begin (${semTxt})`;
      if (/Lab Examinations/i.test(t)) return `Lab Exams Begin (${semTxt})`;
      if (/Valuation Camp/i.test(t)) return "University Valuation Camp Starts";
      return t;
    };

    const allConfirmed = EVENTS.filter((e) => e.isSample === false);
    const semEvents = allConfirmed.filter((e) => eventMatchesSem(e, state.calSem));
    const sortedAll = [...semEvents].sort((a, b) => a.date.localeCompare(b.date) || typeRank(a.type) - typeRank(b.type));

    const examsList = sortedAll.filter((e) => e.type === "exam");
    const holidaysList = sortedAll.filter((e) => e.type === "holiday");
    const monthPrefix = `${state.calYear}-${String(state.calMonth + 1).padStart(2, "0")}`;
    const monthStart = `${monthPrefix}-01`;
    const totalD = new Date(state.calYear, state.calMonth + 1, 0).getDate();
    const monthEnd = `${monthPrefix}-${String(totalD).padStart(2, "0")}`;
    const thisMonthList = sortedAll.filter((e) => e.date <= monthEnd && (e.endDate || e.date) >= monthStart);

    const getEventsForDate = (ds, list) =>
      list.filter((e) => eventCoversDate(e, ds)).sort((a, b) => {
        const aSpan = a.endDate && a.endDate !== a.date ? 1 : 0;
        const bSpan = b.endDate && b.endDate !== b.date ? 1 : 0;
        return aSpan - bSpan || typeRank(a.type) - typeRank(b.type) || a.title.localeCompare(b.title);
      });

    /* Find next upcoming key event (exam or holiday or milestone) */
    const nextUpcoming = sortedAll.find((e) => daysFromToday(e.date) >= 0 && (e.type === "exam" || e.milestone || e.type === "holiday"))
      || sortedAll.find((e) => daysFromToday(e.date) >= 0)
      || null;

    /* Visual Semester Overview: 4-step journey timeline for single sem, or 4 comparison cards for All */
    const buildOverview = () => {
      const steps = [
        { key: "start", label: "Classes Start", cls: "is-blue" },
        { key: "series1", label: "First Series", cls: "is-rose" },
        { key: "series2", label: "Second Series", cls: "is-rose" },
        { key: "ese", label: "End Sem Exam", cls: "is-amber" }
      ];
      if (state.calSem !== "all") {
        const classEndEv = semEvents.find((e) => e.milestone === "classEnd");
        const instDays = meta && meta.instructionalDays ? meta.instructionalDays[state.calSem] : null;
        return `<div class="card cal-journey-card">
          <div class="cal-journey-head">
            <div>
              <span class="cal-journey-eyebrow">B.TECH ${esc(state.calSem)} ROADMAP</span>
              <h2 class="cal-journey-title">Key dates at a glance${instDays ? ` <span class="badge">${instDays} class days</span>` : ""}${classEndEv ? ` <span class="cal-journey-sub">· Classes end ${esc(fmtShort(classEndEv.date))}</span>` : ""}</h2>
            </div>
            ${nextUpcoming ? `<button type="button" class="cal-next-pill" data-cal-jump="${esc(nextUpcoming.date)}">
              <span class="cal-next-dot ${esc(nextUpcoming.type)}" aria-hidden="true"></span>
              <span>Next: <strong>${esc(shortLabel(nextUpcoming))}</strong> · ${esc(fmtShort(nextUpcoming.date))} (${esc(relLabel(nextUpcoming.date))})</span>
            </button>` : ""}
          </div>
          <div class="cal-journey-track">
            ${steps.map((st, idx) => {
              const ev = semEvents.find((e) => e.milestone === st.key);
              const isPast = ev ? daysFromToday(ev.date) < 0 : false;
              const isNext = ev && nextUpcoming && ev.date === nextUpcoming.date && ev.milestone === nextUpcoming.milestone;
              return `<button type="button" class="cal-journey-step ${st.cls}${isPast ? " is-past" : ""}${isNext ? " is-next" : ""}" ${ev ? `data-cal-jump="${esc(ev.date)}"` : "disabled"}>
                <span class="cal-journey-node" aria-hidden="true">${idx + 1}</span>
                <span class="cal-journey-step-label">${esc(st.label)}</span>
                <strong class="cal-journey-step-date">${ev ? esc(fmtShort(ev.date)) : "—"}</strong>
                <span class="cal-journey-step-rel">${ev ? esc(relLabel(ev.date)) : ""}</span>
              </button>`;
            }).join("")}
          </div>
        </div>`;
      }
      return `<div class="cal-compare-grid" aria-label="Key dates by semester">
        ${steps.map((st) => {
          const items = semEvents.filter((e) => e.milestone === st.key).sort((a, b) => a.date.localeCompare(b.date));
          const firstDate = items.length ? items[0].date : "";
          return `<div class="card cal-compare-card ${st.cls}">
            <div class="cal-compare-head">
              <span class="cal-compare-label">${esc(st.label)}</span>
              ${firstDate ? `<span class="cal-compare-hint">${esc(relLabel(firstDate))}</span>` : ""}
            </div>
            <div class="cal-compare-rows">
              ${items.map((ev) => `<button type="button" class="cal-compare-row" data-cal-jump="${esc(ev.date)}">
                <span class="cal-sem-tag cal-sem-tag--${esc((ev.sems[0] || "s4").toLowerCase())}">${esc((ev.sems || []).join("/"))}</span>
                <strong>${esc(fmtShort(ev.date))}</strong>
              </button>`).join("")}
            </div>
          </div>`;
        }).join("")}
      </div>`;
    };

    const startW = new Date(state.calYear, state.calMonth, 1).getDay();
    const prevD = new Date(state.calYear, state.calMonth, 0).getDate();
    const today = isoDate(new Date());

    const cells = [];
    for (let i = startW - 1; i >= 0; i--) {
      cells.push(`<div class="calendar-day is-outside" aria-hidden="true"><span class="calendar-day-num">${prevD - i}</span></div>`);
    }
    for (let d = 1; d <= totalD; d++) {
      const ds = `${monthPrefix}-${String(d).padStart(2, "0")}`;
      const dow = (startW + d - 1) % 7;
      const isWeekend = dow === 0 || dow === 6;
      const evs = getEventsForDate(ds, semEvents);
      const hasExam = evs.some((e) => e.type === "exam");
      const hasHoliday = evs.some((e) => e.type === "holiday");
      const hasSpan = evs.some((e) => e.endDate && e.endDate !== e.date && e.type !== "holiday");
      const classes = [
        "calendar-day",
        ds === today ? "is-today" : "",
        ds === state.calSelectedDate ? "is-selected" : "",
        isWeekend ? "is-weekend" : "",
        hasExam ? "has-exam" : "",
        hasHoliday ? "has-holiday" : "",
        hasSpan ? "has-span" : ""
      ].filter(Boolean).join(" ");
      /* Keep max 2 readable pills per cell + clean "+N" count so nothing looks crowded */
      const visible = evs.slice(0, 2);
      const extra = evs.length - visible.length;
      const pillsHtml = visible.map((e) => `<span class="cal-event-tag ${esc(e.type)}">${esc(shortLabel(e))}</span>`).join("");
      const dotsMobile = evs.slice(0, 3).map((e) => `<span class="cal-mob-dot ${esc(e.type)}"></span>`).join("");
      cells.push(`<button type="button" class="${classes}" data-cal-day="${ds}" aria-label="${esc(fmtFull(ds))}${evs.length ? `, ${evs.map(friendlyTitle).join(", ")}` : ""}" aria-pressed="${ds === state.calSelectedDate ? "true" : "false"}" title="${esc(evs.map(friendlyTitle).join(" • "))}">
        <span class="calendar-day-num">${d}${ds === today ? `<span class="cal-today-dot" aria-hidden="true"></span>` : ""}</span>
        <span class="cal-cell-tags">${pillsHtml}${extra > 0 ? `<span class="cal-more-tag">+${extra} more</span>` : ""}</span>
        ${dotsMobile ? `<span class="cal-mob-dots" aria-hidden="true">${dotsMobile}</span>` : ""}
      </button>`);
    }
    for (let d = 1; d <= (7 - (cells.length % 7)) % 7; d++) {
      cells.push(`<div class="calendar-day is-outside" aria-hidden="true"><span class="calendar-day-num">${d}</span></div>`);
    }

    const selDt = parseIso(state.calSelectedDate);
    const selectedEvents = getEventsForDate(state.calSelectedDate, semEvents);
    const renderSemTags = (sems) => (sems || []).map((s) => `<span class="cal-sem-tag cal-sem-tag--${esc(s.toLowerCase())}">${esc(s)}</span>`).join("");

    const tabData = {
      month: { label: "This Month", count: thisMonthList.length, items: thisMonthList },
      exam: { label: "Exams", count: examsList.length, items: examsList },
      holiday: { label: "Holidays", count: holidaysList.length, items: holidaysList },
      all: { label: "All Dates", count: sortedAll.length, items: sortedAll }
    };
    const activeTab = tabData[state.calTab] ? state.calTab : "month";
    const activeItems = tabData[activeTab].items;

    const renderScheduleRow = (e) => {
      const dt = parseIso(e.date);
      const isSelected = eventCoversDate(e, state.calSelectedDate);
      return `<button type="button" class="cal-row-btn ${esc(e.type)}${isSelected ? " is-active" : ""}" data-cal-jump="${esc(e.date)}">
        <span class="cal-row-date">
          <strong>${dt.getDate()}</strong>
          <span>${shortMonths[dt.getMonth()]}</span>
        </span>
        <span class="cal-row-body">
          <span class="cal-row-title">${esc(friendlyTitle(e))}</span>
          <span class="cal-row-meta">
            ${e.endDate && e.endDate !== e.date ? `<span>${esc(fmtRange(e))}</span>` : `<span>${esc(weekdays[dt.getDay()])}</span>`}
            <span class="cal-sem-tags">${renderSemTags(e.sems)}</span>
          </span>
        </span>
      </button>`;
    };

    const monthPills = (meta && meta.months ? meta.months : []).map((m) => {
      const active = state.calYear === m.year && state.calMonth === m.month;
      return `<button type="button" class="cal-month-pill${active ? " is-active" : ""}" data-cal-ym="${m.year}-${m.month}">${esc(m.label)}</button>`;
    }).join("");

    const bannerPills = [
      state.calSem === "all" ? "B.Tech S2 · S4 · S6 · S8" : `B.Tech ${state.calSem}`,
      `${examsList.length} Exams & Series`,
      `${holidaysList.length} Holidays`
    ];
    const eyebrow = meta ? `KTU OFFICIAL · ${meta.orderNo}` : "SCHEDULE";
    const descHtml = `Pick your semester below to see <span class="desc-token">exams, holidays &amp; class dates</span> clearly at a glance.`;

    const defaultMonthYear = meta ? { y: meta.defaultYear, m: meta.defaultMonth } : { y: 2026, m: 11 };
    const showTodayBtn = today >= "2026-12-01" && today <= "2027-06-30";

    app.innerHTML = `<section class="page-section${isRerender ? " is-rerender" : ""}"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "Calendar" }])}
      <div class="page-banner">${buildBannerHead(eyebrow, "Academic", "Calendar", descHtml, "token", bannerPills)}</div>

      <div class="cal-sem-picker" role="group" aria-label="Choose your semester">
        <span class="cal-sem-picker-label">Your semester:</span>
        <div class="cal-sem-buttons">
          <button type="button" class="cal-sem-btn${state.calSem === "all" ? " is-active" : ""}" data-cal-sem="all">All Sems</button>
          ${semOrder.map((s) => `<button type="button" class="cal-sem-btn${state.calSem === s ? " is-active" : ""}" data-cal-sem="${s}">${s}</button>`).join("")}
        </div>
      </div>

      ${buildOverview()}

      <div class="calendar-layout">
        <div class="card cal-grid-card">
          <div class="cal-grid-top">
            <div class="cal-nav-row">
              <button type="button" class="icon-btn" id="cal-prev" aria-label="Previous month">${icon("chevron-left", 18)}</button>
              <h2 class="calendar-month-label">${months[state.calMonth]} ${state.calYear}</h2>
              <button type="button" class="icon-btn" id="cal-next" aria-label="Next month">${icon("chevron-right", 18)}</button>
              <button type="button" class="cal-jump-today" id="cal-today">${showTodayBtn ? "Today" : "Dec 26"}</button>
            </div>
            <div class="cal-legend" aria-label="Color legend">
              <span class="cal-legend-item"><span class="cal-legend-dot exam"></span>Exam</span>
              <span class="cal-legend-item"><span class="cal-legend-dot holiday"></span>Holiday</span>
              <span class="cal-legend-item"><span class="cal-legend-dot academic"></span>Academic</span>
            </div>
          </div>

          ${monthPills ? `<div class="cal-month-pills" role="tablist" aria-label="Jump to month">${monthPills}</div>` : ""}
          <div class="calendar-weekdays">${weekdays.map((w, idx) => `<div class="calendar-weekday${idx === 0 || idx === 6 ? " is-wknd" : ""}">${w}</div>`).join("")}</div>
          <div class="calendar-days">${cells.join("")}</div>
          <p class="cal-grid-hint">Tap any date to see full details on the right.</p>
        </div>

        <div class="cal-side-stack">
          <div class="card cal-selected-card">
            <div class="cal-sel-top">
              <div class="cal-sel-badge">
                <strong>${selDt.getDate()}</strong>
                <span>${shortMonths[selDt.getMonth()]}</span>
              </div>
              <div class="cal-sel-heading">
                <span class="cal-sel-kicker">${esc(weekdays[selDt.getDay()])}, ${selDt.getFullYear()} · ${esc(relLabel(state.calSelectedDate))}</span>
                <h3>${selectedEvents.length ? `${selectedEvents.length} Event${selectedEvents.length === 1 ? "" : "s"}` : "Free Day"}</h3>
              </div>
            </div>
            ${selectedEvents.length
              ? `<div class="cal-sel-list">${selectedEvents.map((e) => {
                  const nice = friendlyTitle(e);
                  const showOrig = nice.toLowerCase() !== e.title.toLowerCase() && !/^(Christmas Vacation|Mannam|Republic|Maha|Id-ul|Maundy|Good Friday|Dr\. B\.R|Vishu|May Day|Bakrid|Muharam)/i.test(e.title);
                  return `<div class="cal-sel-item ${esc(e.type)}">
                    <div class="cal-sel-item-top">
                      <span class="cal-type-pill ${esc(e.type)}">${esc(typeLabel(e.type))}</span>
                      <span class="cal-sem-tags">${renderSemTags(e.sems)}</span>
                    </div>
                    <strong class="cal-sel-title">${esc(nice)}</strong>
                    ${e.endDate && e.endDate !== e.date ? `<span class="cal-sel-sub">${esc(fmtRange(e))}</span>` : ""}
                    ${showOrig ? `<span class="cal-sel-sub">KTU order: ${esc(e.title)}</span>` : ""}
                  </div>`;
                }).join("")}</div>`
              : `<p class="cal-sel-empty">No scheduled exams, holidays, or deadlines${state.calSem !== "all" ? ` for ${state.calSem}` : ""} on this day.</p>`}
          </div>

          <div class="card cal-panel-card">
            <div class="cal-tabs" role="tablist" aria-label="Schedule views">
              ${Object.keys(tabData).map((k) => `<button type="button" role="tab" aria-selected="${activeTab === k}" class="cal-tab${activeTab === k ? " is-active" : ""}" data-cal-tab="${k}">${esc(tabData[k].label)} <span>${tabData[k].count}</span></button>`).join("")}
            </div>
            <div class="cal-list-scroll">
              ${activeItems.length
                ? activeItems.map(renderScheduleRow).join("")
                : `<p class="cal-sel-empty">No events in ${esc(tabData[activeTab].label.toLowerCase())} for this selection.</p>`}
            </div>
          </div>
        </div>
      </div>

      ${meta ? `<details class="card cal-note-card">
        <summary class="cal-note-summary">
          <span>Official KTU Order &amp; PDF Notes <small>(${esc(meta.orderNo)} · ${esc(meta.orderDateLabel)})</small></span>
          ${icon("chevron-down", 18)}
        </summary>
        <div class="cal-note-body">
          <div class="cal-note-meta">
            <span><strong>${esc(meta.university)}</strong></span>
            <span>File Ref: ${esc(meta.fileRef)}</span>
            <span>${esc(meta.signatory)}</span>
          </div>
          <p class="cal-note-text"><strong>Official Note:</strong> ${esc(meta.officialNote)}</p>
          ${(meta.pdfNotes || []).length ? `<ul class="cal-note-list">${meta.pdfNotes.map((n) => `<li>${esc(n)}</li>`).join("")}</ul>` : ""}
        </div>
      </details>` : ""}
    </div></section>`;

    const rerender = () => {
      renderCalendarPage(app, true);
      scheduleLenisResize();
    };
    const jumpToDate = (ds) => {
      const dt = parseIso(ds);
      state.calYear = dt.getFullYear();
      state.calMonth = dt.getMonth();
      state.calSelectedDate = ds;
      rerender();
    };

    document.getElementById("cal-prev").addEventListener("click", () => {
      if (--state.calMonth < 0) { state.calMonth = 11; state.calYear--; }
      rerender();
    });
    document.getElementById("cal-next").addEventListener("click", () => {
      if (++state.calMonth > 11) { state.calMonth = 0; state.calYear++; }
      rerender();
    });
    document.getElementById("cal-today").addEventListener("click", () => {
      if (showTodayBtn) jumpToDate(today);
      else {
        state.calYear = defaultMonthYear.y;
        state.calMonth = defaultMonthYear.m;
        state.calSelectedDate = "2026-12-07";
        rerender();
      }
    });
    app.querySelectorAll("[data-cal-ym]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [y, m] = btn.getAttribute("data-cal-ym").split("-").map(Number);
        state.calYear = y;
        state.calMonth = m;
        rerender();
      });
    });
    app.querySelectorAll("[data-cal-sem]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.calSem = btn.getAttribute("data-cal-sem");
        rerender();
      });
    });
    app.querySelectorAll("[data-cal-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.calTab = btn.getAttribute("data-cal-tab");
        rerender();
      });
    });
    app.querySelectorAll("[data-cal-day]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.calSelectedDate = btn.getAttribute("data-cal-day");
        rerender();
      });
    });
    app.querySelectorAll("[data-cal-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        jumpToDate(btn.getAttribute("data-cal-jump"));
      });
    });
  }

  function renderAboutPage(app) {
    const meta = typeof CALENDAR_META !== "undefined" ? CALENDAR_META : null;
    const realEvents = EVENTS.filter((e) => e.isSample === false);
    const officialSubs = SUBJECTS.filter((s) => !s.isSample).length;
    const sampleSubs = SUBJECTS.length - officialSubs;
    const maxDeptSubs = Math.max(1, ...DEPARTMENTS.map((d) => SUBJECTS.filter((s) => s.dept === d.id).length));
    const stats = [
      { value: DEPARTMENTS.length, label: "Departments", sub: DEPARTMENTS.map((d) => d.short).join(" · "), accent: "is-blue" },
      { value: SUBJECTS.length, label: "Subjects", sub: `${officialSubs} official · ${sampleSubs} sample`, accent: "is-indigo" },
      { value: realEvents.length, label: "Calendar Dates", sub: meta ? "B.Tech S2, S4, S6 & S8" : "Confirmed KTU dates", accent: "is-violet" },
      { value: RESOURCES_META.length, label: "Resource Hubs", sub: "Notes, syllabus, labs & more", accent: "is-emerald" }
    ];
    const pillars = [
      {
        num: "01",
        icon: "layers",
        title: "One Clean Hub",
        body: "Everything lives in a calm, distraction-free hierarchy — notes, syllabus accordions, lab experiment lists, model & series papers, videos, important questions, and revision sheets."
      },
      {
        num: "02",
        icon: "calendar",
        title: "Grounded in Official KTU Data",
        body: meta
          ? `Includes KTU 2024 scheme syllabi for CSE & ECE plus the verified Even Semester academic calendar (${meta.orderNo}). Other branches are clearly labelled as sample previews.`
          : "Includes verified KTU 2024 scheme syllabus data with placeholder entries clearly labelled as Sample."
      },
      {
        num: "03",
        icon: "bolt",
        title: "Fast, Private & Zero Clutter",
        body: "Runs purely in your browser as a static site — no logins, no tracking, no backend. Supports instant search (/ or Ctrl+K), dark & light modes, and smooth keyboard navigation."
      }
    ];
    const flowSteps = [
      { n: "1", title: "Pick your department", desc: "Start with your branch on Departments or Syllabus.", href: "#/departments" },
      { n: "2", title: "Choose your semester", desc: "Jump directly into Semesters 1–8 with live counts.", href: "#/syllabus" },
      { n: "3", title: "Open any subject hub", desc: "Switch cleanly between syllabus, labs, notes & revision.", href: "#/departments" },
      { n: "4", title: "Track key KTU dates", desc: "Check series tests, end sem exams & holidays in one glance.", href: "#/calendar" }
    ];

    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: "About" }])}

      <div class="page-banner about-hero">
        <span class="about-hero-watermark" aria-hidden="true">Noteshub.</span>
        <div class="banner-head-stack about-hero-copy">
          <span class="section-eyebrow">ABOUT · ${esc(SITE.scheme.toUpperCase())}</span>
          <h1 class="page-banner-title">About <span class="stamp-highlight stamp-highlight--sm">Noteshub</span></h1>
          <p class="desc-token-line page-banner-desc-v">Built for <span class="desc-token">KTU 2024 scheme</span> engineering students who want every syllabus, lab list, study resource, and exam date organized in one fast place.</p>
          <div class="about-hero-cta">
            <a href="#/syllabus" class="btn btn-primary btn-sm">Browse Syllabus →</a>
            <a href="#/calendar" class="btn btn-sm">Academic Calendar</a>
          </div>
        </div>
      </div>

      <div class="about-stats-grid" aria-label="Platform snapshot">
        ${stats.map((st) => `<div class="card about-stat-card ${st.accent}">
          <strong class="about-stat-value">${esc(st.value)}</strong>
          <span class="about-stat-label">${esc(st.label)}</span>
          <span class="about-stat-sub">${esc(st.sub)}</span>
        </div>`).join("")}
      </div>

      <div class="about-block">
        <div class="about-block-head">
          <span class="section-eyebrow">01 · WHY NOTESHUB</span>
          <h2 class="section-heading">Designed for <span class="stamp-highlight">clarity</span></h2>
        </div>
        <div class="about-pillars-grid">
          ${pillars.map((p) => `<article class="card about-pillar-card">
            <div class="about-pillar-top">
              <div class="card-icon">${icon(p.icon, 20)}</div>
              <span class="about-pillar-num">${esc(p.num)}</span>
            </div>
            <h3>${esc(p.title)}</h3>
            <p>${esc(p.body)}</p>
          </article>`).join("")}
        </div>
      </div>

      <div class="about-block about-split-grid">
        <div class="card about-flow-card">
          <span class="section-eyebrow">02 · HOW IT WORKS</span>
          <h2 class="about-card-title">Find anything in 4 steps</h2>
          <p class="about-card-desc">Every route follows the same predictable flow across desktop and mobile.</p>
          <div class="about-flow-list">
            ${flowSteps.map((st) => `<a href="${st.href}" class="about-flow-item">
              <span class="about-flow-num">${esc(st.n)}</span>
              <span class="about-flow-copy">
                <strong>${esc(st.title)}</strong>
                <small>${esc(st.desc)}</small>
              </span>
              <span class="about-flow-arrow" aria-hidden="true">→</span>
            </a>`).join("")}
          </div>
        </div>

        <div class="card about-coverage-card">
          <span class="section-eyebrow">LIVE COVERAGE</span>
          <h2 class="about-card-title">Subjects by department</h2>
          <p class="about-card-desc">Current status pulled directly from <code>js/data.js</code>.</p>
          <div class="about-coverage-list">
            ${DEPARTMENTS.map((d) => {
              const subs = SUBJECTS.filter((s) => s.dept === d.id);
              const real = subs.filter((s) => !s.isSample).length;
              const pct = Math.max(subs.length ? 8 : 0, Math.round((subs.length / maxDeptSubs) * 100));
              return `<a href="#/dept/${esc(d.id)}" class="about-cov-row" data-branch="${esc(d.id)}">
                <div class="about-cov-top">
                  <span class="about-cov-name"><strong>${esc(d.short)}</strong> <small>${esc(d.name)}</small></span>
                  <span class="about-cov-meta">${subs.length} sub${subs.length === 1 ? "" : "s"}${real ? ` <span class="branch-live-pill">KTU 2024</span>` : ` <span class="badge badge-sample">Sample</span>`}</span>
                </div>
                <div class="about-cov-track" aria-hidden="true"><span class="about-cov-bar" style="width:${pct}%"></span></div>
              </a>`;
            }).join("")}
          </div>
        </div>
      </div>

      <div class="about-block about-split-grid">
        <article class="card about-note-box">
          <div class="about-pillar-top">
            <div class="card-icon">${icon("doc", 20)}</div>
            <span class="badge">Zero Backend</span>
          </div>
          <h2 class="about-card-title">Simple to maintain &amp; grow</h2>
          <p class="about-note-p">All syllabus data, academic dates, and configuration live in <code>js/data.js</code>, while PDFs belong in <code>files/</code>. New subjects or semesters can be added without a build step or touching app logic.</p>
          <div class="about-note-links">
            <a href="#/privacy" class="btn btn-sm">Privacy Policy</a>
            <a href="#/terms" class="btn btn-sm">Terms of Use</a>
            ${hasContactEmail() ? `<a href="#/contact" class="btn btn-sm btn-primary">Contact →</a>` : ""}
          </div>
        </article>

        <article class="card about-note-box about-note-box--accent">
          <div class="about-pillar-top">
            <div class="card-icon">${icon("star", 20)}</div>
            <span class="badge badge-sample">Transparency</span>
          </div>
          <h2 class="about-card-title">Sample content &amp; accuracy notice</h2>
          <p class="about-note-p">Entries marked <strong>Sample</strong> are placeholder demo data so every branch and route works out of the box. Always verify official dates, regulations, and exam circulars directly with KTU.</p>
          <p class="about-note-meta-line">${meta ? `Calendar source: ${esc(meta.orderNo)} (${esc(meta.orderDateLabel)})` : esc(SITE.universityFull)}</p>
        </article>
      </div>

      <div class="card about-cta-card">
        <div>
          <span class="section-eyebrow">START STUDYING</span>
          <h2 class="about-cta-title">Ready to pick your branch?</h2>
          <p class="about-card-desc" style="margin-bottom:0;">Jump straight into your department, syllabus finder, or the official Even Semester calendar.</p>
        </div>
        <div class="about-cta-actions">
          <a href="#/departments" class="btn btn-primary">Explore Departments →</a>
          <a href="#/syllabus" class="btn">Open Syllabus</a>
        </div>
      </div>
    </div></section>`;
  }

  function renderInfoPage(app, key) {
    if (key === "about") return renderAboutPage(app);
    const info = INFO_PAGES[key];
    if (!info) return renderNotFound(app);
    const parts = splitTitleHighlight(info.title);
    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: info.title }])}
      <div class="page-banner">${buildBannerHead("INFO", parts.lead, parts.highlight, `<strong class="desc-lead">${esc(info.subtitle)}</strong>`, "bar")}</div>
      <div style="display: grid; gap: 16px; max-width: 800px;">${info.sections.map((s) => `<article class="card"><h2 style="font-size: 1.15rem; font-weight: 700;">${esc(s.heading)}</h2><p class="card-muted" style="margin-top: 8px; font-size: 0.92rem;">${esc(s.body)}</p></article>`).join("")}</div>
    </div></section>`;
  }

  function renderFormPage(app, mode) {
    const isContact = mode === "contact";
    const title = isContact ? "Contact" : "Feedback";
    if (!hasContactEmail()) {
      app.innerHTML = `<section class="page-section"><div class="container">
        ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: title }])}
        <div class="empty-state" style="padding: 48px 24px;">
          <h1 class="page-banner-title">${title} unavailable</h1>
          <p class="empty-state-text" style="margin-top: 8px;">No contact email has been configured yet. Set a real address for <code>SITE.contactEmail</code> in <code>js/data.js</code> to enable ${title.toLowerCase()}.</p>
          <a href="#/" class="btn btn-primary">Go Home</a>
        </div>
      </div></section>`;
      return;
    }
    app.innerHTML = `<section class="page-section"><div class="container">
      ${buildBreadcrumbs([{ label: "Home", href: "#/" }, { label: title }])}
      <div class="page-banner">${buildBannerHead("GET IN TOUCH", isContact ? "Get in" : "Share your", isContact ? "contact" : "feedback", `<span class="desc-callout-lead">${isContact ? "Reach out with questions, corrections, or suggestions." : "Help us improve Noteshub for every KTU batch."}</span>`, "callout")}</div>
      <div class="card" style="max-width: 680px;">
        <form id="mailto-form" class="form-stack">
          <div class="form-field"><label class="form-label" for="mf-name">Name</label><input id="mf-name" class="input-control" required placeholder="Your name"></div>
          <div class="form-field"><label class="form-label" for="mf-sub">${isContact ? "Subject" : "Category"}</label>${isContact ? `<input id="mf-sub" class="input-control" required placeholder="Subject">` : `<select id="mf-sub" class="select-control"><option>Feature Request</option><option>Missing Notes / PDF</option><option>Syllabus Correction</option><option>Bug Report</option></select>`}</div>
          <div class="form-field"><label class="form-label" for="mf-msg">Message</label><textarea id="mf-msg" class="textarea-control" rows="5" required placeholder="Write your message..."></textarea></div>
          <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap;"><button type="submit" class="btn btn-primary">Open Email Draft</button><span class="card-muted" style="font-size: 0.8rem;">To: <code>${esc(SITE.contactEmail)}</code></span></div>
          <div id="mf-status" class="form-notice" hidden></div>
        </form>
      </div>
    </div></section>`;
    document.getElementById("mailto-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const s = document.getElementById("mf-status");
      s.hidden = false;
      s.innerHTML = `Opening email draft for <code>${esc(SITE.contactEmail)}</code>.`;
      window.location.href = `mailto:${encodeURIComponent(SITE.contactEmail)}?subject=${encodeURIComponent(`[Noteshub ${title}] ${document.getElementById("mf-sub").value.trim()}`)}&body=${encodeURIComponent(`From: ${document.getElementById("mf-name").value.trim()}\n\n${document.getElementById("mf-msg").value.trim()}`)}`;
    });
  }

  function renderNotFound(app, msg) {
    app.innerHTML = `<section class="page-section"><div class="container"><div class="empty-state" style="padding: 60px 24px;">
      <span class="section-eyebrow" style="display:block;margin-bottom:10px;">ERROR 404</span>
      <h1 class="page-banner-title">Page <span class="stamp-highlight stamp-highlight--sm">not found</span></h1>
      <p class="empty-state-text" style="margin-top: 10px;">${esc(msg || "That route doesn't exist.")}</p>
      <a href="#/" class="btn btn-primary">Go Home</a>
    </div></div></section>`;
  }

  /* -----------------------------------------------------------------------
     Global Search Modal (filter chips + ArrowUp/ArrowDown/Enter + Esc)
     ----------------------------------------------------------------------- */
  const SEARCH_FILTERS = [
    ["all", "All"], ["cse", "CSE"], ["sem4", "Sem 4"], ["sem5", "Sem 5"],
    ["notes", "Notes"], ["syllabus", "Syllabus"], ["youtube", "Videos"]
  ];

  function matchesFilter(it, f) {
    if (f === "all") return true;
    if (f === "cse") return it.dept === "cse" || it.href.includes("/dept/cse");
    if (f === "sem4") return it.sem === 4 || it.href.includes("/sem/4");
    if (f === "sem5") return it.sem === 5 || it.href.includes("/sem/5");
    return it.kind === f || it.href.endsWith("/" + f);
  }

  function renderSearchFilters() {
    const bar = document.getElementById("search-filter-bar");
    if (bar) bar.innerHTML = SEARCH_FILTERS.map(([k, l]) => `<button type="button" class="chip${state.searchFilter === k ? " is-active" : ""}" style="min-width: 0; height: 32px; padding: 0 12px; font-size: 0.78rem;" data-search-filter="${k}">${l}</button>`).join("");
  }

  function renderSearchResults() {
    const input = document.getElementById("global-search-input");
    const box = document.getElementById("global-search-results");
    if (!input || !box) return;
    const tokens = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const hit = (h) => !tokens.length || tokens.every((t) => h.includes(t));
    const groups = [];
    const add = (title, items) => { const k = items.filter((it) => matchesFilter(it, state.searchFilter)).slice(0, 8); if (k.length) groups.push({ title, items: k }); };

    add("Departments", DEPARTMENTS.filter((d) => hit(`${d.short} ${d.name} ${d.description}`.toLowerCase())).map((d) => ({ title: `${d.short} — ${d.name}`, sub: "Semesters 1–8", href: `#/dept/${d.id}`, dept: d.id })));
    add("Subjects", SUBJECTS.filter((s) => hit(`${s.name} ${s.code} ${s.type || ""} ${s.dept} ${getDeptShort(s.dept)} sem ${s.sem} s${s.sem} ${s.description}`.toLowerCase())).map((s) => ({ title: `${s.name} (${s.code})`, sub: `${getDeptShort(s.dept)} · S${s.sem}${s.type ? " · " + s.type : ""}`, href: `#/dept/${s.dept}/sem/${s.sem}/${s.id}`, dept: s.dept, sem: s.sem })));

    const mods = [], papers = [], vids = [];
    SUBJECTS.forEach((s) => {
      const ds = getDeptShort(s.dept);
      const pre = `${s.name} ${s.id} ${s.code} ${s.dept} ${ds} sem ${s.sem} s${s.sem}`.toLowerCase();
      (s.modules || []).forEach((m) => { if (hit(`${pre} module ${m.no} unit ${m.no} ${m.title} notes`.toLowerCase())) mods.push({ title: `Module ${m.no}: ${m.title}`, sub: `${s.name} · Notes`, href: `#/dept/${s.dept}/sem/${s.sem}/${s.id}/notes`, dept: s.dept, sem: s.sem, kind: "notes" }); });
      ["model", "series"].forEach((kind) => (s[kind] || []).forEach((p) => { if (hit(`${pre} ${p.title} ${kind} ${p.year || ""}`.toLowerCase())) papers.push({ title: `${p.title} — ${s.shortName || s.name}`, sub: `${kind.toUpperCase()} · ${ds} S${s.sem}`, href: `#/dept/${s.dept}/sem/${s.sem}/${s.id}/${kind}`, dept: s.dept, sem: s.sem, kind }); }));
      (s.videos || []).forEach((v) => { if (hit(`${pre} ${v.title} ${v.channel} video youtube`.toLowerCase())) vids.push({ title: v.title, sub: `${v.channel} · ${s.shortName || s.name}`, href: `#/dept/${s.dept}/sem/${s.sem}/${s.id}/youtube`, dept: s.dept, sem: s.sem, kind: "youtube" }); });
    });
    add("Notes & Modules", mods);
    add("Question Papers", papers);
    add("YouTube Videos", vids);

    state.searchSelectedIdx = -1;
    if (!groups.length) { box.innerHTML = `<div class="empty-state"><p class="empty-state-title">No results found</p><p class="empty-state-text">Try another keyword or clear the active filter.</p></div>`; return; }
    let i = 0;
    box.innerHTML = groups.map((g) => `<section><h3 class="search-group-title">${esc(g.title)}</h3>${g.items.map((it) => `<a href="${esc(it.href)}" class="search-result-item" role="option" data-search-idx="${i++}" data-search-link><div><div class="search-result-title">${esc(it.title)}</div><div class="search-result-sub">${esc(it.sub)}</div></div><span>→</span></a>`).join("")}</section>`).join("");
  }

  function openSearchModal(prefill, filter) {
    const modal = document.getElementById("search-modal"), input = document.getElementById("global-search-input");
    if (!modal || !input) return;
    state.lastFocused = document.activeElement;
    state.searchFilter = filter || "all";
    input.value = prefill || "";
    renderSearchFilters(); renderSearchResults();
    modal.hidden = false;
    if (state.lenis) state.lenis.stop();
    window.setTimeout(() => input.focus(), 20);
  }

  function openPickerModal(slug) {
    const modal = document.getElementById("picker-modal");
    const dSel = document.getElementById("picker-dept"), sSel = document.getElementById("picker-sem"), subSel = document.getElementById("picker-subject");
    const empty = document.getElementById("picker-empty-note"), btn = document.getElementById("picker-submit-btn");
    const meta = RESOURCES_META.find((r) => r.slug === slug);
    if (!modal || !meta) return;
    state.lastFocused = document.activeElement;
    state.pickerResource = slug;
    document.getElementById("picker-modal-eyebrow").textContent = meta.tag;
    document.getElementById("picker-modal-title").textContent = `Open ${meta.title}`;
    btn.textContent = `Open ${meta.short} →`;
    dSel.innerHTML = DEPARTMENTS.map((d) => `<option value="${esc(d.id)}">${esc(d.short)} — ${esc(d.name)}</option>`).join("");
    dSel.value = "cse";
    const fillSems = () => {
      const avail = [...new Set(SUBJECTS.filter((s) => s.dept === dSel.value).map((s) => Number(s.sem)))].sort((a, b) => a - b);
      sSel.innerHTML = [1, 2, 3, 4, 5, 6, 7, 8].map((n) => `<option value="${n}">Semester ${n}${avail.includes(n) ? "" : " (empty)"}</option>`).join("");
      sSel.value = avail.includes(5) ? "5" : String(avail[0] || 1);
      fillSubs();
    };
    const fillSubs = () => {
      const subs = getSubjects(dSel.value, Number(sSel.value));
      subSel.disabled = !subs.length; btn.disabled = !subs.length; empty.hidden = !!subs.length;
      subSel.innerHTML = subs.map((s) => `<option value="${esc(s.id)}">${esc(s.code)} — ${esc(s.name)}</option>`).join("");
    };
    dSel.onchange = fillSems; sSel.onchange = fillSubs;
    fillSems();
    modal.hidden = false;
    if (state.lenis) state.lenis.stop();
  }

  function openPdfModal(url, title, sub, startFs) {
    const modal = document.getElementById("pdf-modal"), panel = document.getElementById("pdf-modal-panel"), body = document.getElementById("pdf-modal-body");
    if (!modal || !body || !url) return;
    state.lastFocused = document.activeElement;
    document.getElementById("pdf-modal-title").textContent = title || "PDF Preview";
    document.getElementById("pdf-modal-subtitle").textContent = sub || "";
    document.getElementById("pdf-modal-open").href = url;
    document.getElementById("pdf-modal-download").href = url;
    panel.classList.toggle("is-fullscreen", !!startFs);
    document.getElementById("pdf-modal-fullscreen").textContent = startFs ? "Exit Full Screen" : "Full Screen";
    body.innerHTML = `<iframe src="${esc(url)}" title="${esc(title || "PDF Preview")}"></iframe>`;
    modal.hidden = false;
    if (state.lenis) state.lenis.stop();
  }

  function bindPdfButtons(root) {
    root.querySelectorAll("[data-preview-pdf]").forEach((btn) => btn.addEventListener("click", () => openPdfModal(
      btn.getAttribute("data-preview-pdf"), btn.getAttribute("data-preview-title"), btn.getAttribute("data-preview-sub"), btn.getAttribute("data-preview-fs") === "1"
    )));
  }

  function closeModal(id) {
    const m = document.getElementById(id);
    if (!m || m.hidden) return;
    m.hidden = true;
    if (state.lenis) syncLenisLock();
    if (id === "pdf-modal") { document.getElementById("pdf-modal-body").innerHTML = ""; document.getElementById("pdf-modal-panel").classList.remove("is-fullscreen"); }
    if (state.lastFocused && typeof state.lastFocused.focus === "function") { state.lastFocused.focus(); state.lastFocused = null; }
  }

  function initModalsAndShortcuts() {
    document.getElementById("nav-search-btn")?.addEventListener("click", () => openSearchModal("", "all"));
    document.getElementById("fab-search")?.addEventListener("click", () => openSearchModal("", "all"));
    document.getElementById("search-filter-bar")?.addEventListener("click", (e) => {
      const b = e.target.closest("[data-search-filter]");
      if (!b) return;
      state.searchFilter = b.getAttribute("data-search-filter");
      renderSearchFilters(); renderSearchResults();
    });
    document.getElementById("global-search-input")?.addEventListener("input", renderSearchResults);
    document.getElementById("global-search-results")?.addEventListener("click", (e) => { if (e.target.closest("[data-search-link]")) closeModal("search-modal"); });
    document.getElementById("picker-form")?.addEventListener("submit", (e) => {
      e.preventDefault();
      const sub = document.getElementById("picker-subject").value;
      if (!sub) return;
      closeModal("picker-modal");
      window.location.hash = `#/dept/${document.getElementById("picker-dept").value}/sem/${document.getElementById("picker-sem").value}/${sub}/${state.pickerResource}`;
    });
    document.getElementById("pdf-modal-fullscreen")?.addEventListener("click", () => {
      const p = document.getElementById("pdf-modal-panel");
      document.getElementById("pdf-modal-fullscreen").textContent = p.classList.toggle("is-fullscreen") ? "Exit Full Screen" : "Full Screen";
    });
    document.querySelectorAll("[data-close-modal]").forEach((b) => b.addEventListener("click", () => closeModal(b.getAttribute("data-close-modal"))));
    document.querySelectorAll(".modal-backdrop").forEach((bd) => bd.addEventListener("click", (e) => { if (e.target === bd) closeModal(bd.id); }));

    document.addEventListener("keydown", (e) => {
      const sm = document.getElementById("search-modal"), pm = document.getElementById("pdf-modal"), km = document.getElementById("picker-modal");
      if (e.key === "Escape") {
        if (pm && !pm.hidden) return closeModal("pdf-modal");
        if (km && !km.hidden) return closeModal("picker-modal");
        if (sm && !sm.hidden) return closeModal("search-modal");
      }
      if (sm && !sm.hidden) {
        const items = Array.from(document.getElementById("global-search-results").querySelectorAll("[data-search-link]"));
        if (e.key === "ArrowDown" && items.length) { e.preventDefault(); state.searchSelectedIdx = (state.searchSelectedIdx + 1) % items.length; items.forEach((el, i) => el.classList.toggle("is-selected", i === state.searchSelectedIdx)); items[state.searchSelectedIdx].scrollIntoView({ block: "nearest" }); return; }
        if (e.key === "ArrowUp" && items.length) { e.preventDefault(); state.searchSelectedIdx = state.searchSelectedIdx <= 0 ? items.length - 1 : state.searchSelectedIdx - 1; items.forEach((el, i) => el.classList.toggle("is-selected", i === state.searchSelectedIdx)); items[state.searchSelectedIdx].scrollIntoView({ block: "nearest" }); return; }
        if (e.key === "Enter" && state.searchSelectedIdx >= 0 && items[state.searchSelectedIdx]) { e.preventDefault(); items[state.searchSelectedIdx].click(); return; }
      }
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); return openSearchModal("", "all"); }
      if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.altKey) {
        const tag = (document.activeElement && document.activeElement.tagName) || "";
        if (!["INPUT", "TEXTAREA", "SELECT"].includes(tag) && (!sm || sm.hidden)) { e.preventDefault(); openSearchModal("", "all"); }
      }
    });
  }

  /* -----------------------------------------------------------------------
     Lenis Smooth Scroll (Adaptive SPA Setup) + Scroll Reveals + Router
     ----------------------------------------------------------------------- */
  function updateNavbarScrollState() {
    const nav = document.getElementById("navbar");
    if (!nav) return;
    const cur = state.lenis ? state.lenis.scroll : (window.scrollY || window.pageYOffset || 0);
    nav.classList.toggle("is-scrolled", cur > 24);
  }

  function hasBlockingOverlay() {
    if (document.body.classList.contains("intro-active")) return true;
    const ids = ["search-modal", "picker-modal", "pdf-modal", "mobile-menu"];
    return ids.some((id) => {
      const el = document.getElementById(id);
      return Boolean(el && !el.hidden);
    });
  }

  function syncLenisLock() {
    if (!state.lenis) return;
    if (hasBlockingOverlay()) state.lenis.stop();
    else state.lenis.start();
  }

  function scheduleLenisResize() {
    if (!state.lenis) return;
    window.requestAnimationFrame(() => {
      if (state.lenis) {
        state.lenis.resize();
        updateNavbarScrollState();
      }
    });
  }

  function destroyLenis() {
    if (state.lenisRaf) { window.cancelAnimationFrame(state.lenisRaf); state.lenisRaf = null; }
    if (state.lenisResizeObs) { state.lenisResizeObs.disconnect(); state.lenisResizeObs = null; }
    if (state.lenis) {
      try { state.lenis.destroy(); } catch (e) {}
      state.lenis = null;
    }
    document.documentElement.classList.remove("lenis", "lenis-smooth", "lenis-stopped", "lenis-scrolling");
  }

  function initLenis() {
    const mq = window.matchMedia ? window.matchMedia("(prefers-reduced-motion: reduce)") : null;
    const setup = () => {
      if (prefersReducedMotion()) { destroyLenis(); updateNavbarScrollState(); return; }
      if (typeof window.Lenis !== "function" || state.lenis) return;
      try {
        const lenis = new window.Lenis({
          duration: 1.05,
          easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
          smoothWheel: true,
          wheelMultiplier: 1,
          touchMultiplier: 1.5,
          syncTouch: false,
          prevent: (node) => Boolean(node.closest && node.closest("[data-lenis-prevent], .modal-backdrop, .mobile-menu"))
        });
        state.lenis = lenis;
        lenis.on("scroll", updateNavbarScrollState);

        const raf = (t) => {
          if (!state.lenis) return;
          if (!document.hidden) lenis.raf(t);
          state.lenisRaf = window.requestAnimationFrame(raf);
        };
        state.lenisRaf = window.requestAnimationFrame(raf);

        // Keep Lenis scroll limits in sync when accordions, filters, or SPA views change height
        const appEl = document.getElementById("app");
        if (appEl && typeof window.ResizeObserver === "function") {
          state.lenisResizeObs = new window.ResizeObserver(scheduleLenisResize);
          state.lenisResizeObs.observe(appEl);
        }

        syncLenisLock();
        updateNavbarScrollState();
      } catch (e) {}
    };

    if (typeof window.Lenis === "function") setup();
    else window.addEventListener("load", setup, { once: true });

    // Native scroll fallback for navbar elevation when Lenis is offline or reduced motion is active
    window.addEventListener("scroll", () => { if (!state.lenis) updateNavbarScrollState(); }, { passive: true });
    window.addEventListener("resize", () => { scheduleLenisResize(); updateNavbarScrollState(); }, { passive: true });

    // Live reduced-motion preference adaptation
    if (mq && typeof mq.addEventListener === "function") {
      mq.addEventListener("change", (ev) => {
        if (ev.matches) destroyLenis();
        else setup();
      });
    }

    // Intercept same-page anchor links (e.g. skip-link) smoothly with Lenis
    document.addEventListener("click", (e) => {
      const a = e.target.closest('a[href="#app"]');
      if (!a) return;
      const target = document.getElementById("app");
      if (!target) return;
      e.preventDefault();
      if (state.lenis) state.lenis.scrollTo(target, { offset: -76 });
      else target.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth" });
      target.focus({ preventScroll: true });
    });
  }

  function initScrollReveals() {
    if (state.revealObserver) { state.revealObserver.disconnect(); state.revealObserver = null; }
    const sections = Array.from(document.querySelectorAll(".section-minimal, .page-banner, .calendar-layout, .footer"));
    const staggerGroups = Array.from(document.querySelectorAll(
      ".branch-orbs-wrap, .branch-bento-grid, #resources-section .grid-4, .page-section .grid-3, .page-section .grid-4, .accordion-list, .contrib-list"
    ));

    // Apply tasteful staggered deal-in delays to cards/items (capped so long lists feel snappy)
    staggerGroups.forEach((group) => {
      Array.from(group.children).forEach((child, idx) => {
        child.classList.add("reveal-stagger-item");
        child.style.setProperty("--reveal-delay", `${Math.min(idx, 7) * 55}ms`);
      });
    });

    const targets = [...sections];
    if (!targets.length) return;
    if (prefersReducedMotion() || typeof window.IntersectionObserver !== "function") {
      targets.forEach((el) => el.classList.add("is-inview"));
      document.querySelectorAll(".reveal-stagger-item").forEach((el) => el.classList.add("is-inview"));
      return;
    }

    targets.forEach((el) => el.classList.add("reveal-on-scroll"));
    // Also reveal individual stagger items as they enter viewport (bidirectional smooth fade/settle)
    const allItems = Array.from(document.querySelectorAll(".reveal-stagger-item"));
    const allObserved = [...targets, ...allItems];

    state.revealObserver = new window.IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add("is-inview");
        }
      });
    }, { threshold: 0.01, rootMargin: "0px 0px 40px 0px" });

    allObserved.forEach((el) => state.revealObserver.observe(el));

    // Immediately reveal anything already visible or scrolled past on initial render
    window.requestAnimationFrame(() => {
      allObserved.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.top < window.innerHeight * 1.05) {
          el.classList.add("is-inview");
        }
      });
    });
  }

  let routeLastHash = null;
  let routeNavDir = "swap";
  let routeExitTimer = null;
  let routeEnterTimer = null;
  let routeHandledByClick = false;
  let routeIsInitial = true;

  function normalizeRouteHash(raw) {
    const clean = (raw || "#/").trim();
    if (!clean || clean === "#") return "#/";
    return clean.startsWith("#") ? clean : `#${clean}`;
  }

  function getRouteMeta(hash) {
    const segs = (normalizeRouteHash(hash).replace(/^#/, "") || "/").split("/").filter(Boolean);
    if (!segs.length) return { group: "home", depth: 0 };
    if (segs[0] === "dept") return { group: "dept", depth: segs.length >= 6 ? 5 : segs.length === 5 ? 4 : segs.length === 4 ? 3 : 2 };
    if (segs[0] === "syllabus") return { group: "syllabus", depth: segs.length >= 4 ? 3 : segs.length === 2 ? 2 : 1 };
    if (segs[0] === "departments") return { group: "dept", depth: 1 };
    return { group: segs[0], depth: 1 };
  }

  function getTransitionDir(fromHash, toHash) {
    const a = getRouteMeta(fromHash);
    const b = getRouteMeta(toHash);
    if (a.depth === 0 && b.depth > 0) return "forward";
    if (b.depth === 0 && a.depth > 0) return "back";
    if (a.group === b.group && b.depth !== a.depth) return b.depth > a.depth ? "forward" : "back";
    return "swap";
  }

  function clearRouteClasses(app) {
    app.classList.remove("is-route-leaving", "is-route-enter-forward", "is-route-enter-back", "is-route-enter-swap");
    app.removeAttribute("data-nav-dir");
  }

  function navigateWithTransition(nextHash) {
    const app = document.getElementById("app");
    const target = normalizeRouteHash(nextHash);
    const current = normalizeRouteHash(window.location.hash || "#/");
    if (target === current) return;

    if (routeExitTimer) { window.clearTimeout(routeExitTimer); routeExitTimer = null; }
    if (routeEnterTimer) { window.clearTimeout(routeEnterTimer); routeEnterTimer = null; }

    routeNavDir = getTransitionDir(current, target);

    if (!app || prefersReducedMotion() || document.body.classList.contains("intro-active")) {
      routeHandledByClick = true;
      window.location.hash = target;
      return;
    }

    clearRouteClasses(app);
    void app.offsetWidth;
    app.setAttribute("data-nav-dir", routeNavDir);
    app.classList.add("is-route-leaving");

    routeExitTimer = window.setTimeout(() => {
      routeExitTimer = null;
      routeHandledByClick = true;
      window.location.hash = target;
    }, 125);
  }

  function initRouteLinkTransitions() {
    document.addEventListener("click", (e) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = e.target.closest('a[href^="#/"]');
      if (!link || link.hasAttribute("download") || link.getAttribute("target") === "_blank") return;
      const href = link.getAttribute("href");
      if (!href) return;
      const current = normalizeRouteHash(window.location.hash || "#/");
      const next = normalizeRouteHash(href);
      if (next === current) return;
      e.preventDefault();
      navigateWithTransition(next);
    });
  }

  function route() {
    clearQuoteTimer();
    const app = document.getElementById("app");
    if (!app) return;
    if (routeExitTimer) { window.clearTimeout(routeExitTimer); routeExitTimer = null; }
    if (routeEnterTimer) { window.clearTimeout(routeEnterTimer); routeEnterTimer = null; }

    const raw = normalizeRouteHash(window.location.hash || "#/");
    const dir = routeHandledByClick
      ? routeNavDir
      : (routeLastHash ? getTransitionDir(routeLastHash, raw) : "swap");
    routeHandledByClick = false;

    const segs = (raw.replace(/^#/, "") || "/").split("/").filter(Boolean);
    renderNavbar(raw);

    if (!segs.length) { document.title = `${SITE.name} — KTU 2024 Scheme`; renderHome(app); }
    else if (segs[0] === "syllabus" && segs.length === 1) { document.title = `Syllabus · Choose Department · ${SITE.name}`; renderSyllabusPage(app); }
    else if (segs[0] === "syllabus" && segs.length === 2) { document.title = `${getDeptShort(segs[1])} Syllabus · ${SITE.name}`; renderSyllabusPage(app, segs[1]); }
    else if (segs[0] === "syllabus" && segs[2] === "sem" && segs.length === 4) { document.title = `${getDeptShort(segs[1])} S${segs[3]} Syllabus · ${SITE.name}`; renderSyllabusPage(app, segs[1], segs[3]); }
    else if (segs[0] === "departments" && segs.length === 1) { document.title = `Departments · ${SITE.name}`; renderDepartmentsPage(app); }
    else if (segs[0] === "dept" && segs.length === 2) { document.title = `${getDeptShort(segs[1])} · ${SITE.name}`; renderDepartmentPage(app, segs[1]); }
    else if (segs[0] === "dept" && segs[2] === "sem" && segs.length === 4) { document.title = `${getDeptShort(segs[1])} S${segs[3]} · ${SITE.name}`; renderSemesterPage(app, segs[1], segs[3]); }
    else if (segs[0] === "dept" && segs[2] === "sem" && segs.length === 5) { document.title = `${segs[4].toUpperCase()} · ${SITE.name}`; renderSubjectDashboard(app, segs[1], segs[3], segs[4]); }
    else if (segs[0] === "dept" && segs[2] === "sem" && segs.length === 6) { document.title = `${segs[4].toUpperCase()} · ${segs[5].toUpperCase()} · ${SITE.name}`; renderResourcePage(app, segs[1], segs[3], segs[4], segs[5]); }
    else if (segs[0] === "calendar" && segs.length === 1) { document.title = `Calendar · ${SITE.name}`; renderCalendarPage(app); }
    else if (["about", "privacy", "terms"].includes(segs[0]) && segs.length === 1) { document.title = `${INFO_PAGES[segs[0]].title} · ${SITE.name}`; renderInfoPage(app, segs[0]); }
    else if (["contact", "feedback"].includes(segs[0]) && segs.length === 1) { document.title = `${segs[0] === "contact" ? "Contact" : "Feedback"} · ${SITE.name}`; renderFormPage(app, segs[0]); }
    else { document.title = `Not Found · ${SITE.name}`; renderNotFound(app); }

    if (state.lenis) state.lenis.scrollTo(0, { immediate: true, force: true });
    else window.scrollTo({ top: 0, behavior: "auto" });

    clearRouteClasses(app);
    if (!routeIsInitial && !prefersReducedMotion() && !document.body.classList.contains("intro-active")) {
      void app.offsetWidth;
      app.classList.add(`is-route-enter-${dir}`);
      routeEnterTimer = window.setTimeout(() => {
        routeEnterTimer = null;
        clearRouteClasses(app);
      }, 390);
    }

    routeLastHash = raw;
    routeIsInitial = false;
    syncLenisLock();
    scheduleLenisResize();
    initScrollReveals();
    updateNavbarScrollState();
  }

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initLenis();
    renderFooter();
    initMobileMenu();
    initModalsAndShortcuts();
    initRouteLinkTransitions();
    route();
    initIntro();
    window.addEventListener("hashchange", route);
  });
})();
