# Noteshub — KTU 2024 Scheme Academic Hub

A fast, minimal, dark-midnight academic hub for KTU engineering students built with plain HTML, CSS, and JavaScript — no frameworks, no build step, and no backend.

## Features

- **Dark Midnight Aesthetic**: `#020817` canvas, `#07142e` cards, faint `48px` grid, crisp white glow accents, derived high-contrast light mode toggle, and `Poppins` typography.
- **1:1 `Satisfy` Cursive Intro**: `Noteshub.` writes itself out with a curved underline and popping dot at screen center, then glides at the exact same size into the hero left slot before revealing the rest of the website (once per session, skippable, disabled for `prefers-reduced-motion`).
- **Transparent Popping Quotes (`Lexend`)**: Right-side translucent three-line study quotes with staggered slide-in, right accent bar, expanding rule, and hover pause.
- **Lenis Smooth Scrolling**: Inertial wheel/touch scrolling with scroll-reveal transitions and graceful native fallback when offline or reduced-motion.
- **All Spec Features & Routes**:
  - `S1`–`S8` CSE chips on Home (`S5` default: `PCCST501`–`PECST522`)
  - Minimal Study Pulse row: Trending (`OS Unit 3`, `DBMS PYQ`, `CN Revision`), live Exam Countdown from `EVENTS`, automatic daily `localStorage` Study Streak
  - 6 Department cards (`CSE`, `ECE`, `EEE`, `ME`, `AI&DS`, `ECS`) + 8 Resource cards opening a **Department → Semester → Subject Picker** modal
  - Full inner pages: `#/departments`, `#/dept/:dept`, `#/dept/:dept/sem/:n`, `#/dept/:dept/sem/:n/:subject`, all 8 resources (`notes`, `syllabus`, `model`, `pyq`, `series`, `youtube`, `important`, `revision`), `#/calendar`, `#/about`, `#/contact`, `#/privacy`, `#/terms`, `#/feedback`, and 404
  - Global Search (`/` or `Ctrl/Cmd+K`) with filter chips, grouped results, `ArrowUp`/`ArrowDown`/`Enter`, `Esc`, and empty states
  - PDF modal with Preview, Full Screen, Open in Tab, Download, and clean `"Coming soon"` states
  - Dynamic subject counts; GitHub & LinkedIn stay hidden until real URLs are set in `js/data.js`

## How to Add PDFs & Subjects

1. Place PDFs in `files/<dept>/sem<n>/<subject>/<name>.pdf` (lowercase).
2. Set `pdf` on the matching module or paper inside `js/data.js` (no changes needed to `js/app.js`).
3. Set `SITE.contactEmail`, `SITE.githubUrl`, and `SITE.linkedinUrl` in `js/data.js` before publishing.

## Deploy on Vercel

1. Push to GitHub (`git add .`, `git commit -m "Update Noteshub"`, `git push`).
2. Import in Vercel, set **Framework Preset** to `Other`, leave Build Command & Output Directory empty, and deploy.
3. Hard-refresh (`Ctrl+Shift+R`) to confirm `css/style.css`, `js/data.js`, and `js/app.js` load with no 404s.
