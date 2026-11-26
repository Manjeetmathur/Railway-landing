# PAGE_INVENTORY.md

Reference Website: `https://rrcnefr.org/` (Northeast Frontier Railway - Ministry of Railways, Government of India)
Total Accessible HTML/PHP URLs Discovered: **45** (plus **2** broken `.html` status links referenced in `footer/sitemap.html` that return HTTP 404 on the origin server, and **1** POST API endpoint `/api/status.php`).

| # | Page Name | URL | Page Category | Parent Page | Important Sections | Implementation Status | Testing Status |
|---|---|---|---|---|---|---|---|
| 1 | Home | `/` | Home | — | Header, Main Nav, 4-slide Hero Carousel, Four Pillars Vision Strip, About Us + Quick Cards + Leaders, Key Offerings Tabs + What's New Ticker, Recent Documents, Explore User Personas Carousel + Important Links, In Social Media (X, YouTube facade, Facebook, Instagram), Campaigns + Portals Carousel, Footer | Pending | Pending |
| 2 | Home (Alias) | `/index-2.html` | Home | `/` | Identical to `/` (used as Home link across all static pages) | Pending | Pending |
| 3 | Search | `/search.html` | Utility | `/` | Page Banner, Search Form (`#search-q`), Live Search Summary, Highlighted Search Results (`NFR_INDEX`), Page Meta | Pending | Pending |
| 4 | About Us | `/ministry/about-us.html` | Ministry | `/` | Banner + Subnav, Prose intro, At a glance fact-grid (4 cards), What we do, Customer Commitment Charter, Aside (Headquarters + In this section) | Pending | Pending |
| 5 | Our Team | `/ministry/our-team.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Ministry of Railways leaders + contact tables (Shri Ashwini Vaishnaw, Shri V. Somanna), Board & GMs cards (Board Members, List of General Managers, Organisation Structure) | Pending | Pending |
| 6 | Our Organisation | `/ministry/our-organisation.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Org chart (GM -> AGM / PHODs / DRMs / Workshops), Documents cards, Other zonal railways table (17 rows) | Pending | Pending |
| 7 | Our Performance | `/ministry/our-performance.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Prose intro, 3 Performance Booklet cards | Pending | Pending |
| 8 | Department | `/ministry/our-department.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Live Department filter (`[data-list-filter]`), 16 Department cards, No-results state | Pending | Pending |
| 9 | Our Division | `/ministry/our-division.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Prose intro, 5 Division cards (Katihar, Alipurduar, Rangiya, Lumding, Tinsukia) | Pending | Pending |
| 10 | Results | `/ministry/results.html` | Results | `/` | Page Banner, Two red notice headings (CEN 01/2019 & CEN 08/2024), Check your status online cards | Pending | Pending |
| 11 | Notice No. CEN-01/2019 Status | `/ministry/cen-01-2019-status.php` | Results | `/ministry/results.html` | Banner + Subnav, Status Lookup Form (`Roll No.`, `DOB`), Result Table, Print & Clear actions | Pending | Pending |
| 12 | Notice No. CEN-08/2024 Status | `/ministry/cen-08-2024-status.php` | Results | `/ministry/results.html` | Banner + Subnav, Status Lookup Form (`Roll No.`, `DOB`), Result Table, Print & Clear actions | Pending | Pending |
| 13 | Schemes And Services | `/offerings/schemes-and-services.html` | Offerings | `/` | Banner + Subnav, 4 Scheme cards, 4 Online enquiry/booking link cards, Safety callout | Pending | Pending |
| 14 | Vacancies | `/offerings/vacancies.html` | Offerings | `/` | Banner + Subnav, Anti-fraud warning callout, Live Vacancy filter, 6 Vacancy cards | Pending | Pending |
| 15 | Tenders | `/offerings/tenders.html` | Offerings | `/` | Banner + Subnav, Info callout, Filter bar (Search, Division, Department, Reset), 10-row Tenders Table + Pagination + Per-page selector | Pending | Pending |
| 16 | Tenders Related | `/offerings/tenders-related.html` | Offerings | `/` | Banner + Subnav, 4 Tender-related cards, E-procurement cards (IREPS, GeM) | Pending | Pending |
| 17 | Reports | `/documents/reports.html` | Documents | `/` | Banner + Subnav, Empty state with cross-links to Performance & Publications | Pending | Pending |
| 18 | Act And Policies | `/documents/act-and-policies.html` | Documents | `/` | Banner + Subnav, 6 Central Acts cards, 2 Policy cards | Pending | Pending |
| 19 | Publications | `/documents/publications.html` | Documents | `/` | Banner + Subnav, 3 Publication cards | Pending | Pending |
| 20 | Press Release | `/documents/press-release.html` | Documents | `/` | Banner + Subnav, Press releases table (2 entries) + PIB callout | Pending | Pending |
| 21 | Notification | `/documents/notification.html` | Documents | `/` | Banner + Subnav, 4 Notification cards | Pending | Pending |
| 22 | E-NFR Gazette | `/documents/e-nfr-gazette.html` | Documents | `/` | Banner + Subnav, Empty state with link to Notifications | Pending | Pending |
| 23 | Pension Adalat NFR | `/documents/pension-adalat.html` | Documents | `/` | Banner + Subnav, Prose + 3 Pension Adalat/Portal cards | Pending | Pending |
| 24 | Documents (Vigilance Portal) | `/documents/vigilance-portal.html` | Documents | `/` | Banner + Subnav, Prose + 3 Vigilance/CVC cards | Pending | Pending |
| 25 | Train Accidents Inquiry Reports | `/documents/train-accident-inquiry-reports.html` | Documents | `/` | Banner + Subnav, Prose + 2 Inquiry report cards | Pending | Pending |
| 26 | Railway Museum Of NFR | `/media/railway-museum.html` | Media | `/` | Banner + Subnav, Prose + 3 Heritage/Museum cards | Pending | Pending |
| 27 | Photo Gallery | `/media/photo-gallery.html` | Media | `/` | Banner + Subnav, 4 Gallery/YouTube cards | Pending | Pending |
| 28 | Directory | `/connect/directory.html` | Connect | `/` | Banner + Subnav, 3 Contact cards (139, 112, HQ), 2 Directory cards | Pending | Pending |
| 29 | RTI | `/connect/rti.html` | Connect | `/` | Banner + Subnav, Prose + How to apply steps + Useful links + 4 RTI Document cards | Pending | Pending |
| 30 | Vendor Information | `/connect/vendor-information.html` | Connect | `/` | Banner + Subnav, Prose + 2 E-Procurement cards + 3 NFR Tender/Store cards | Pending | Pending |
| 31 | Grievances | `/connect/grievances.html` | Connect | `/` | Banner + Subnav, Prose + 4 Grievance numbered steps | Pending | Pending |
| 32 | System Map | `/connect/system-map.html` | Connect | `/` | Banner + Subnav, Prose + West-to-East Division SVG Schematic + 2 Cards | Pending | Pending |
| 33 | CSR | `/connect/csr.html` | Connect | `/` | Banner + Subnav, Empty state | Pending | Pending |
| 34 | Freight Marketing | `/connect/freight-marketing.html` | Connect | `/` | Banner + Subnav, Prose + 4 Freight/RailSAHAY/EOI cards | Pending | Pending |
| 35 | Railway Claims | `/connect/railway-claims.html` | Connect | `/` | Banner + Subnav, Prose + Railway Claims card | Pending | Pending |
| 36 | Sr. Citizen Helpline | `/connect/sr-citizen-helpline.html` | Connect | `/` | Banner + Subnav, 3 Contact cards (139, Lower berths, Station assistance) + 1 Card | Pending | Pending |
| 37 | Revision Of Pension | `/connect/revision-of-pension.html` | Connect | `/` | Banner + Subnav, Prose + 4 Pension cards + Cyber fraud warning callout | Pending | Pending |
| 38 | Darjeeling Himalayan Railway | `/connect/darjeeling-himalayan-railway.html` | Connect | `/` | Banner + Subnav, Prose + Plan your trip + 4 Fact-grid cards + 1 Card | Pending | Pending |
| 39 | ZRTI Alipurduar | `/connect/zrti-alipurduar.html` | Connect | `/` | Banner + Subnav, Prose + 1 ZRTI card | Pending | Pending |
| 40 | For Researcher | `/personas/researcher.html` | User Personas | `/` | Banner + Subnav, Persona illustration + Prose + 7 Researcher resource cards | Pending | Pending |
| 41 | For Media | `/personas/media.html` | User Personas | `/` | Banner + Subnav, Persona illustration + Prose + 6 Media resource cards | Pending | Pending |
| 42 | Related Links | `/footer/related-links.html` | Useful Links | `/` | Banner + Subnav, 9 Portal cards | Pending | Pending |
| 43 | Website Policies | `/footer/website-policies.html` | Useful Links | `/` | Banner + Subnav, 6 Policy sections + Aside (On this page anchors + Official document) | Pending | Pending |
| 44 | Sitemap | `/footer/sitemap.html` | Useful Links | `/` | Banner + Subnav, 9-column Sitemap grid | Pending | Pending |
| 45 | Help | `/footer/help.html` | Useful Links | `/` | Banner + Subnav, 4 Help sections + 1 Help card | Pending | Pending |

## Blocked / Error URLs Observed on Reference Server

| URL | Referenced From | Reference Server Status | Notes |
|---|---|---|---|
| `https://rrcnefr.org/ministry/cen-01-2019-status.html` | `/footer/sitemap.html` | `404 Not Found` | Actual live page is `/ministry/cen-01-2019-status.php`. Local app will serve `/ministry/cen-01-2019-status.php` and also handle `.html` cleanly so sitemap links do not break. |
| `https://rrcnefr.org/ministry/cen-08-2024-status.html` | `/footer/sitemap.html` | `404 Not Found` | Actual live page is `/ministry/cen-08-2024-status.php`. Local app will serve `/ministry/cen-08-2024-status.php` and also handle `.html` cleanly so sitemap links do not break. |
| `https://rrcnefr.org/api/status.php` | Status forms (`status.js`) | `404` JSON API on dummy payload | POST endpoint returning `{ success, message, data }`. Recreated locally at `/api/status.php` without fake PII or credential harvesting. |
