# Chongqing Trip Site Implementation Plan

> **For Codex:** Build a static GitHub Pages site directly in this repository.

**Goal:** Publish a polished, image-rich, practical itinerary website for a relaxed Chongqing city trip from July 3 night to July 7 noon.

**Architecture:** Use a static single-page site with local WebP images, a dense content model, and lightweight JavaScript for navigation affordances. Keep deployment simple through GitHub Pages from the main branch root.

**Tech Stack:** HTML, CSS, vanilla JavaScript, GitHub Pages.

---

### Task 1: Content And Sources

**Files:**
- Create: `index.html`
- Create: `README.md`

**Steps:**
1. Encode the itinerary as day sections from July 3 to July 7.
2. Add attraction detail cards with distance, transit time, cost, reservation need, student pricing notes, and review-based cautions.
3. Add source and image attribution blocks.

### Task 2: Visual Design

**Files:**
- Create: `styles.css`
- Use: `assets/*.webp`

**Steps:**
1. Create a full-bleed hero with a real Chongqing night image.
2. Add summary chips, route timeline cards, attraction grid, budget table, and mobile-friendly spacing.
3. Verify text does not overflow on narrow screens.

### Task 3: Interaction

**Files:**
- Create: `script.js`

**Steps:**
1. Add active navigation highlighting.
2. Add section reveal animation and back-to-top behavior.
3. Keep the page usable with JavaScript disabled.

### Task 4: Verification And Deployment

**Commands:**
- `python3 -m http.server 8765`
- Browser screenshot checks at desktop and mobile widths.
- `git diff --check`
- `gh repo create chongqing-trip-jul2026 --public --source=. --remote=origin --push`
- `gh api repos/Jokerlevel/chongqing-trip-jul2026/pages -f source.branch=main -f source.path=/`

