# TESTING_REPORT.md

Final Verification Run Date: `2026-11-26`
Target Server Tested: Production Next.js 16.4.6 build (`npx next start -p 3099`) driven via headless Google Chrome (`playwright-core`).

## 1. Static Checks
- **TypeScript (`npx tsc --noEmit`)**: Passed (`0` errors).
- **ESLint (`npm run lint`)**: Passed (`0` errors; 10 `@next/next/no-img-element` warnings where native `<img>` was intentionally kept for exact visual & `a11y-noimg`/`brand-logo` invert parity).
- **Production Build (`npx next build --webpack`)**: Passed (`51/51` routes compiled & prerendered). Note: `next build` with Turbopack hit a loader IPC panic on `globals.css`, so `--webpack` was used for the production build.

## 2. Route Coverage (47 Tested Routes — 100% Pass)
Every accessible discovered route (`45` reference URLs, excluding `/index-2.html` duplicate counts as 1 alias + 2 `.html` status aliases) returned HTTP `200 OK`, `horizontalOverflow: false`, `brokenImgs: []`, and `consoleErrors: []`:
- Home: `/`, `/index-2.html`
- Utility: `/search.html`
- Ministry: `/ministry/about-us.html`, `/ministry/our-team.html`, `/ministry/our-organisation.html`, `/ministry/our-performance.html`, `/ministry/our-department.html`, `/ministry/our-division.html`
- Results: `/ministry/results.html`, `/ministry/cen-01-2019-status.php`, `/ministry/cen-08-2024-status.php`, `/ministry/cen-01-2019-status.html`, `/ministry/cen-08-2024-status.html`
- Offerings: `/offerings/schemes-and-services.html`, `/offerings/vacancies.html`, `/offerings/tenders.html`, `/offerings/tenders-related.html`
- Documents: `/documents/reports.html`, `/documents/act-and-policies.html`, `/documents/publications.html`, `/documents/press-release.html`, `/documents/notification.html`, `/documents/e-nfr-gazette.html`, `/documents/pension-adalat.html`, `/documents/vigilance-portal.html`, `/documents/train-accident-inquiry-reports.html`
- Media: `/media/railway-museum.html`, `/media/photo-gallery.html`
- Connect: `/connect/directory.html`, `/connect/rti.html`, `/connect/vendor-information.html`, `/connect/grievances.html`, `/connect/system-map.html`, `/connect/csr.html`, `/connect/freight-marketing.html`, `/connect/railway-claims.html`, `/connect/sr-citizen-helpline.html`, `/connect/revision-of-pension.html`, `/connect/darjeeling-himalayan-railway.html`, `/connect/zrti-alipurduar.html`
- Personas: `/personas/researcher.html`, `/personas/media.html`
- Footer / Useful Links: `/footer/related-links.html`, `/footer/website-policies.html`, `/footer/sitemap.html`, `/footer/help.html`

## 3. Visual Comparison Results (Reference vs Local)

| Screenshot | Reference Size | Local Size | Diff Pixels (>15) | Mean Abs Error |
|---|---|---|---|---|
| `home_desktop_1440.png` | `1440×4544` | `1440×4544` | `0.61%` | `0.60` |
| `home_laptop_1366.png` | `1366×4528` | `1366×4528` | `0.52%` | `0.48` |
| `home_tablet_768.png` | `768×5549` | `768×5549` | `0.86%` | `0.64` |
| `home_mobile_390.png` | `390×7903` | `390×7903` | `0.90%` | `0.74` |
| `page_about_1440.png` | `1440×1736` | `1440×1736` | `0.01%` | `0.01` |
| `page_org_1440.png` | `1440×2277` | `1440×2277` | `0.01%` | `0.00` |
| `page_results_1440.png` | `1440×1156` | `1440×1156` | `0.02%` | `0.01` |
| `page_search_1440.png` | `1440×5673` | `1440×5673` | `0.03%` | `0.03` |
| `page_sitemap_1440.png` | `1440×1917` | `1440×1917` | `0.01%` | `0.01` |
| `page_status_1440.png` | `1440×1130` | `1440×1130` | `0.09%` | `0.06` |
| `page_sysmap_1440.png` | `1440×1240` | `1440×1240` | `0.02%` | `0.01` |
| `page_team_1440.png` | `1440×1408` | `1440×1408` | `0.02%` | `0.01` |
| `page_tenders_1440.png` | `1440×2205` | `1440×2205` | `0.02%` | `0.01` |

Note: The `<1%` homepage pixel difference is exclusively due to the continuous CSS `@keyframes ticker` animation offset in "What's New".

## 4. Functional Interaction Checks (12 / 12 Passed)
- **Hero Slider**: Next button activates Slide 2; Pause button toggles `aria-label="Play slideshow"`.
- **Key Offerings Tabs**: Clicking `Tourists Section` sets `aria-selected="true"` and reveals `#panel-tourist`.
- **What's New Ticker**: Pause button toggles `.is-paused`.
- **YouTube Facade**: Clicking `.yt-facade` swaps in `iframe.yt-frame` (`youtube-nocookie.com`).
- **Accessibility Panel**: Opens drawer, applies `a11y-dark` and `fontSize: 110%`, and resets cleanly.
- **Desktop Dropdown**: Clicking `Ministry` sets `aria-expanded="true"` and opens submenu.
- **Site Search**: Submitting `"railway"` in header navigates to `/search.html?q=railway` and renders `34 pages found for “railway”.` with `<mark>` highlights.
- **Tenders Filter & Pagination**: Filtering `Division = Tinsukia` reduces rows to `3`; Reset restores `10`; `Per page = 5` paginates to `5` rows.
- **Department Live Filter**: Typing `"Safety"` filters to `1` card.
- **Status Checker (`/ministry/cen-01-2019-status.php`)**: Entering `01011995` auto-formats DOB to `01/01/1995`; submitting calls `/api/status.php` and renders `"No result found. Please check your Roll Number and Date of Birth."`.
- **Our Team Tabs**: Clicking `Board & GMs` reveals `#p-board`.
- **Mobile Navigation (`390×844`)**: Hamburger button opens `#nav-menu.is-open`; clicking `Ministry` expands `#sub-ministry`.
- **Console Errors & Failed Requests**: `0` console errors, `0` failed network requests.
