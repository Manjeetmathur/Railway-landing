# WEBSITE_STRUCTURE.md

Reference Website: `https://rrcnefr.org/` (Northeast Frontier Railway - Ministry of Railways, Government of India)

## Sitemap Hierarchy

```text
/ (and /index-2.html, /index.html)
├── /search.html
├── Ministry
│   ├── /ministry/about-us.html
│   ├── /ministry/our-team.html
│   ├── /ministry/our-organisation.html
│   ├── /ministry/our-performance.html
│   ├── /ministry/our-department.html
│   └── /ministry/our-division.html
├── Results
│   ├── /ministry/results.html
│   ├── /ministry/cen-01-2019-status.php
│   └── /ministry/cen-08-2024-status.php
├── Offerings
│   ├── /offerings/schemes-and-services.html
│   ├── /offerings/vacancies.html
│   ├── /offerings/tenders.html
│   └── /offerings/tenders-related.html
├── Documents
│   ├── /documents/reports.html
│   ├── /documents/act-and-policies.html
│   ├── /documents/publications.html
│   ├── /documents/press-release.html
│   ├── /documents/notification.html
│   ├── /documents/e-nfr-gazette.html
│   ├── /documents/pension-adalat.html
│   ├── /documents/vigilance-portal.html
│   └── /documents/train-accident-inquiry-reports.html
├── Media
│   ├── /media/railway-museum.html
│   └── /media/photo-gallery.html
├── Connect
│   ├── /connect/directory.html
│   ├── /connect/rti.html
│   ├── /connect/vendor-information.html
│   ├── /connect/grievances.html
│   ├── /connect/system-map.html
│   ├── /connect/csr.html
│   ├── /connect/freight-marketing.html
│   ├── /connect/railway-claims.html
│   ├── /connect/sr-citizen-helpline.html
│   ├── /connect/revision-of-pension.html
│   ├── /connect/darjeeling-himalayan-railway.html
│   ├── [External] https://safety.indianrail.gov.in/sims/publicInfoAccidentSelectionList
│   └── /connect/zrti-alipurduar.html
├── User Personas
│   ├── /personas/researcher.html
│   └── /personas/media.html
└── Useful Links (Footer)
    ├── /footer/related-links.html
    ├── /footer/website-policies.html
    ├── /footer/sitemap.html
    ├── /footer/help.html
    └── /media/photo-gallery.html (Archives)
```

## Navigation Structure

### Top Header (`<header class="site-header">`)
- **Brand block**: State Emblem (`assets/images/emblem.png`), `भारत सरकार | Government of India`, `Ministry of Railways`, `Northeast Frontier Railway` -> links to `/index-2.html` (or `/`)
- **Search form**: `Keyword Search` input + submit button -> navigates to `/search.html?q=<query>`
- **Header tools**:
  - `Old Website` external link (`https://oldnfr.indianrailways.gov.in/`)
  - `Skip to main content` anchor (`#main`)
  - `Accessibility options` button (`[data-a11y-open]`)
- **Indian Railways Logo**: `assets/images/indian-railways-logo.png` -> external link to `https://indianrailways.gov.in/`

### Main Navigation (`<nav class="main-nav">`)
1. **Home** -> `/index-2.html`
2. **Ministry** (dropdown, 6 items)
3. **Results** -> `/ministry/results.html`
4. **Offerings** (dropdown, 4 items)
5. **Documents** (dropdown, 9 items)
6. **Media** (dropdown, 2 items)
7. **Connect** (dropdown, 13 items — 12 internal + 1 external Safety SIMS link)

### Footer (`<footer class="site-footer">`)
- **Useful Links**: Archives (`/media/photo-gallery.html`), Related Links (`/footer/related-links.html`), Website Policies (`/footer/website-policies.html`), Sitemap (`/footer/sitemap.html`), Help (`/footer/help.html`)
- **Subscribe for Updates**: X (`@RailNf`), YouTube (`tdA8gt9hm_Y`), Facebook (`NFRailway`), Instagram (`@railnf`)
- **Gov Badges**: `MyGov (मेरी सरकार)` (`https://www.mygov.in/`), `india.gov.in (National Portal of India)` (`https://www.india.gov.in/`)
- **Last Updated On**: `09-11-2026`
- **Disclaimer**: Official Northeast Frontier Railway portal note.
