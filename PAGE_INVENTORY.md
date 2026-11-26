# PAGE_INVENTORY.md

Reference Website: `https://rrcnefr.org/` (Northeast Frontier Railway - Ministry of Railways, Government of India)
Total Accessible HTML/PHP URLs Discovered: **45** (plus **2** broken `.html` status links referenced in `footer/sitemap.html` that return HTTP 404 on the origin server, and **1** POST API endpoint `/api/status.php`).

| # | Page Name | URL | Page Category | Parent Page | Important Sections | Implementation Status | Testing Status |
|---|---|---|---|---|---|---|---|
| 1 | Home | `/` | Home | — | Header, Main Nav, 4-slide Hero Carousel, Four Pillars Vision Strip, About Us + Quick Cards + Leaders, Key Offerings Tabs + What's New Ticker, Recent Documents, Explore User Personas Carousel + Important Links, In Social Media (X, YouTube facade, Facebook, Instagram), Campaigns + Portals Carousel, Footer | Implemented | Tested (200 OK) |
| 2 | Home (Alias) | `/index-2.html` | Home | `/` | Identical to `/` (used as Home link across all static pages) | Implemented | Tested (200 OK) |
| 3 | Search | `/search.html` | Utility | `/` | Page Banner, Search Form (`#search-q`), Live Search Summary, Highlighted Search Results (`NFR_INDEX`), Page Meta | Implemented | Tested (200 OK) |
| 4 | About Us | `/ministry/about-us.html` | Ministry | `/` | Banner + Subnav, Prose intro, At a glance fact-grid (4 cards), What we do, Customer Commitment Charter, Aside (Headquarters + In this section) | Implemented | Tested (200 OK) |
| 5 | Our Team | `/ministry/our-team.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Ministry of Railways leaders + contact tables (Shri Ashwini Vaishnaw, Shri V. Somanna), Board & GMs cards (Board Members, List of General Managers, Organisation Structure) | Implemented | Tested (200 OK) |
| 6 | Our Organisation | `/ministry/our-organisation.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Org chart (GM -> AGM / PHODs / DRMs / Workshops), Documents cards, Other zonal railways table (17 rows) | Implemented | Tested (200 OK) |
| 7 | Our Performance | `/ministry/our-performance.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Prose intro, 3 Performance Booklet cards | Implemented | Tested (200 OK) |
| 8 | Department | `/ministry/our-department.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Live Department filter (`[data-list-filter]`), 16 Department cards, No-results state | Implemented | Tested (200 OK) |
| 9 | Our Division | `/ministry/our-division.html` | Ministry | `/ministry/about-us.html` | Banner + Subnav, Prose intro, 5 Division cards (Katihar, Alipurduar, Rangiya, Lumding, Tinsukia) | Implemented | Tested (200 OK) |
| 10 | Results | `/ministry/results.html` | Results | `/` | Page Banner, Two red notice headings (CEN 01/2019 & CEN 08/2024), Check your status online cards | Implemented | Tested (200 OK) |
| 11 | Notice No. CEN-01/2019 Status | `/ministry/cen-01-2019-status.php` | Results | `/ministry/results.html` | Banner + Subnav, Status Lookup Form (`Roll No.`, `DOB`), Result Table, Print & Clear actions | Implemented | Tested (200 OK) |
| 12 | Notice No. CEN-08/2024 Status | `/ministry/cen-08-2024-status.php` | Results | `/ministry/results.html` | Banner + Subnav, Status Lookup Form (`Roll No.`, `DOB`), Result Table, Print & Clear actions | Implemented | Tested (200 OK) |
| 13 | Schemes And Services | `/offerings/schemes-and-services.html` | Offerings | `/` | Banner + Subnav, 4 Scheme cards, 4 Online enquiry/booking link cards, Safety callout | Implemented | Tested (200 OK) |
| 14 | Vacancies | `/offerings/vacancies.html` | Offerings | `/` | Banner + Subnav, Anti-fraud warning callout, Live Vacancy filter, 6 Vacancy cards | Implemented | Tested (200 OK) |
| 15 | Tenders | `/offerings/tenders.html` | Offerings | `/` | Banner + Subnav, Info callout, Filter bar (Search, Division, Department, Reset), 10-row Tenders Table + Pagination + Per-page selector | Implemented | Tested (200 OK) |
| 16 | Tenders Related | `/offerings/tenders-related.html` | Offerings | `/` | Banner + Subnav, 4 Tender-related cards, E-procurement cards (IREPS, GeM) | Implemented | Tested (200 OK) |
| 17 | Reports | `/documents/reports.html` | Documents | `/` | Banner + Subnav, Empty state with cross-links to Performance & Publications | Implemented | Tested (200 OK) |
| 18 | Act And Policies | `/documents/act-and-policies.html` | Documents | `/` | Banner + Subnav, 6 Central Acts cards, 2 Policy cards | Implemented | Tested (200 OK) |
| 19 | Publications | `/documents/publications.html` | Documents | `/` | Banner + Subnav, 3 Publication cards | Implemented | Tested (200 OK) |
| 20 | Press Release | `/documents/press-release.html` | Documents | `/` | Banner + Subnav, Press releases table (2 entries) + PIB callout | Implemented | Tested (200 OK) |
| 21 | Notification | `/documents/notification.html` | Documents | `/` | Banner + Subnav, 4 Notification cards | Implemented | Tested (200 OK) |
| 22 | E-NFR Gazette | `/documents/e-nfr-gazette.html` | Documents | `/` | Banner + Subnav, Empty state with link to Notifications | Implemented | Tested (200 OK) |
| 23 | Pension Adalat NFR | `/documents/pension-adalat.html` | Documents | `/` | Banner + Subnav, Prose + 3 Pension Adalat/Portal cards | Implemented | Tested (200 OK) |
| 24 | Documents (Vigilance Portal) | `/documents/vigilance-portal.html` | Documents | `/` | Banner + Subnav, Prose + 3 Vigilance/CVC cards | Implemented | Tested (200 OK) |
| 25 | Train Accidents Inquiry Reports | `/documents/train-accident-inquiry-reports.html` | Documents | `/` | Banner + Subnav, Prose + 2 Inquiry report cards | Implemented | Tested (200 OK) |
| 26 | Railway Museum Of NFR | `/media/railway-museum.html` | Media | `/` | Banner + Subnav, Prose + 3 Heritage/Museum cards | Implemented | Tested (200 OK) |
| 27 | Photo Gallery | `/media/photo-gallery.html` | Media | `/` | Banner + Subnav, 4 Gallery/YouTube cards | Implemented | Tested (200 OK) |
| 28 | Directory | `/connect/directory.html` | Connect | `/` | Banner + Subnav, 3 Contact cards (139, 112, HQ), 2 Directory cards | Implemented | Tested (200 OK) |
| 29 | RTI | `/connect/rti.html` | Connect | `/` | Banner + Subnav, Prose + How to apply steps + Useful links + 4 RTI Document cards | Implemented | Tested (200 OK) |
| 30 | Vendor Information | `/connect/vendor-information.html` | Connect | `/` | Banner + Subnav, Prose + 2 E-Procurement cards + 3 NFR Tender/Store cards | Implemented | Tested (200 OK) |
| 31 | Grievances | `/connect/grievances.html` | Connect | `/` | Banner + Subnav, Prose + 4 Grievance numbered steps | Implemented | Tested (200 OK) |
| 32 | System Map | `/connect/system-map.html` | Connect | `/` | Banner + Subnav, Prose + West-to-East Division SVG Schematic + 2 Cards | Implemented | Tested (200 OK) |
| 33 | CSR | `/connect/csr.html` | Connect | `/` | Banner + Subnav, Empty state | Implemented | Tested (200 OK) |
| 34 | Freight Marketing | `/connect/freight-marketing.html` | Connect | `/` | Banner + Subnav, Prose + 4 Freight/RailSAHAY/EOI cards | Implemented | Tested (200 OK) |
| 35 | Railway Claims | `/connect/railway-claims.html` | Connect | `/` | Banner + Subnav, Prose + Railway Claims card | Implemented | Tested (200 OK) |
| 36 | Sr. Citizen Helpline | `/connect/sr-citizen-helpline.html` | Connect | `/` | Banner + Subnav, 3 Contact cards (139, Lower berths, Station assistance) + 1 Card | Implemented | Tested (200 OK) |
| 37 | Revision Of Pension | `/connect/revision-of-pension.html` | Connect | `/` | Banner + Subnav, Prose + 4 Pension cards + Cyber fraud warning callout | Implemented | Tested (200 OK) |
| 38 | Darjeeling Himalayan Railway | `/connect/darjeeling-himalayan-railway.html` | Connect | `/` | Banner + Subnav, Prose + Plan your trip + 4 Fact-grid cards + 1 Card | Implemented | Tested (200 OK) |
| 39 | ZRTI Alipurduar | `/connect/zrti-alipurduar.html` | Connect | `/` | Banner + Subnav, Prose + 1 ZRTI card | Implemented | Tested (200 OK) |
| 40 | For Researcher | `/personas/researcher.html` | User Personas | `/` | Banner + Subnav, Persona illustration + Prose + 7 Researcher resource cards | Implemented | Tested (200 OK) |
| 41 | For Media | `/personas/media.html` | User Personas | `/` | Banner + Subnav, Persona illustration + Prose + 6 Media resource cards | Implemented | Tested (200 OK) |
| 42 | Related Links | `/footer/related-links.html` | Useful Links | `/` | Banner + Subnav, 9 Portal cards | Implemented | Tested (200 OK) |
| 43 | Website Policies | `/footer/website-policies.html` | Useful Links | `/` | Banner + Subnav, 6 Policy sections + Aside (On this page anchors + Official document) | Implemented | Tested (200 OK) |
| 44 | Sitemap | `/footer/sitemap.html` | Useful Links | `/` | Banner + Subnav, 9-column Sitemap grid | Implemented | Tested (200 OK) |
| 45 | Help | `/footer/help.html` | Useful Links | `/` | Banner + Subnav, 4 Help sections + 1 Help card | Implemented | Tested (200 OK) |

## Blocked / Error URLs Observed on Reference Server

| URL | Referenced From | Reference Server Status | Notes |
|---|---|---|---|
| `https://rrcnefr.org/ministry/cen-01-2019-status.html` | `/footer/sitemap.html` | `404 Not Found` | Actual live page is `/ministry/cen-01-2019-status.php`. Local app will serve `/ministry/cen-01-2019-status.php` and also handle `.html` cleanly so sitemap links do not break. |
| `https://rrcnefr.org/ministry/cen-08-2024-status.html` | `/footer/sitemap.html` | `404 Not Found` | Actual live page is `/ministry/cen-08-2024-status.php`. Local app will serve `/ministry/cen-08-2024-status.php` and also handle `.html` cleanly so sitemap links do not break. |
| `https://rrcnefr.org/api/status.php` | Status forms (`status.js`) | `404` JSON API on dummy payload | POST endpoint returning `{ success, message, data }`. Recreated locally at `/api/status.php` without fake PII or credential harvesting. |
