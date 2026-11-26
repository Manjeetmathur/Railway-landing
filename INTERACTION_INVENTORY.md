# INTERACTION_INVENTORY.md

All interactive controls extracted from `assets/js/main.js`, `assets/js/status.js`, and `assets/js/search-index.js`.

| # | Component / Page | Interaction | Trigger / Controls | Expected Behavior |
|---|---|---|---|---|
| 1 | Header Search | Global keyword search | `#site-q` + submit | Navigates to `/search.html?q=<query>` |
| 2 | Main Navigation | Desktop dropdowns & mobile drawer | `.nav-toggle`, `.has-sub > .nav-link` | Opens/closes submenus on click/hover (`>=900px`); closes on Escape, outside click, or route change; mobile drawer toggles `.is-open` |
| 3 | Accessibility Panel | Global display & font preferences | `[data-a11y-open]`, `[data-a11y]` | Slide-over drawer; text size (`80%`–`140%`, step `10%`, reset); 6 toggles (`dark`, `invert`, `sat`, `links`, `noimg`, `cursor`); `Reset all`; persisted in `localStorage` (`nfr-a11y`) & applied pre-paint |
| 4 | Back to Top | Floating scroll button | `.to-top` | Appears when `scrollY >= 400`; smooth scrolls to top & focuses `#main` |
| 5 | Hero Slider (Home) | 4-slide banner carousel | `.hero-prev`, `.hero-next`, `.hero-dot`, `.hero-pause`, touch swipe | Auto-advances every `6500ms`; pauses on hover/focus/button; updates `aria-hidden`, `tabIndex`, `aria-current`; supports reduced motion |
| 6 | Key Offerings Tabs (Home) | Accessible tabpanel switcher | `[role="tab"]` (`Passenger Section` / `Tourists Section`) | Click & keyboard (`ArrowLeft`, `ArrowRight`, `Home`, `End`) switch active tab and panel `hidden` state |
| 7 | What's New Ticker (Home) | Continuous vertical news marquee | `.ticker-toggle` + hover/focus | Clones items for seamless loop (`45s linear`); pauses on hover/focus or toggle click |
| 8 | User Personas & Portals Carousels (Home) | Horizontal snap carousels | `[data-prev]`, `[data-next]`, `.carousel-dot` | Scrolls track smoothly; wraps around on `next` at end; updates active dot on scroll |
| 9 | YouTube Video Facade (Home) | Lazy-load embed | `.yt-facade[data-youtube]` | Replaces facade button with `youtube-nocookie.com/embed/tdA8gt9hm_Y?autoplay=1&rel=0` iframe on click |
| 10 | Live Card Filter (`Department`, `Vacancies`) | Client-side text filter | `[data-list-filter]` | Filters `[data-filter-item]` cards live on `input`, updates `Showing X of Y` count and `.no-results` |
| 11 | Tenders Table (`/offerings/tenders.html`) | Multi-filter + pagination | `#f-keyword`, `#f-division`, `#f-department`, `[data-tender-reset]`, `#f-size`, `.pager-btns` | Filters 10 tender records by keyword, division, department; paginates (`10`/`25`/`50`); resets filters |
| 12 | Recruitment Status Checker (`CEN-01/2019`, `CEN-08/2024`) | Status lookup + print | `[data-status-form]`, `[name="dob"]`, `[data-status-clear]`, `[data-status-print]` | Auto-formats `DD/MM/YYYY`, validates calendar date & Roll No., POSTs FormData to `/api/status.php`, displays message or result table, opens clean print window |
| 13 | Site Search (`/search.html`) | Client-side full-site search | `#search-q`, `URLSearchParams(?q=)` | Scores 45 pages in `NFR_INDEX` (title `+10`, section `+3`, body `+1..5`), renders highlighted `<mark>` snippets |
