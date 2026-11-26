# DESIGN_REFERENCE.md

Observed directly from `https://rrcnefr.org/assets/css/style.css` and Playwright DOM/computed-style measurements across `1440×900`, `1366×768`, `768×1024`, and `390×844`.

## Design Tokens (`:root` CSS Variables)

### Light Mode (Default)
- `--brand-900`: `#12235a` (footer background, deep navy)
- `--brand`: `#1e3578` (primary navy: active tabs, buttons, ticker box, subnav bar, table headers)
- `--brand-600`: `#2a4597` (primary hover)
- `--brand-ink`: `#1e3578` (headings & brand text)
- `--link`: `#2f4fc0`
- `--on-brand`: `#ffffff`
- `--ink`: `#1a2233` (body text)
- `--muted`: `#535d70` (secondary text)
- `--line`: `#d4d9e4` (borders & dividers)
- `--surface`: `#ffffff` (page background, cards)
- `--surface-alt`: `#eceef2` (alternating bands, vision strip, aside boxes)
- `--tint`: `#eef2fc` (light blue pill/icon/hover tint)
- `--focus`: `#f5b301` (3px solid focus-visible ring)
- `--shadow`: `0 4px 16px rgba(16, 31, 79, .10)`
- `--container`: `1200px`

### Dark Contrast Mode (`html.a11y-dark`)
- `--brand-900`: `#000000`, `--brand`: `#1c1c1c`, `--brand-600`: `#2c2c2c`
- `--brand-ink`: `#ffe066`, `--link`: `#8fd3ff`, `--ink`: `#ffffff`, `--muted`: `#d4d4d4`
- `--line`: `#5e5e5e`, `--surface`: `#000000`, `--surface-alt`: `#111111`, `--tint`: `#1d1d1d`, `--shadow`: `none`

## Typography
- **Font Family**: `"Noto Sans", "Noto Sans Devanagari", system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`
- **Google Fonts**: `Noto Sans` (400, 500, 600, 700), `Noto Sans Devanagari` (500, 600)
- **Base Body**: `16px` (`1rem`), `line-height: 1.6` (`25.6px`), `font-weight: 400`
- **Headings**: `font-weight: 700`, `line-height: 1.25`, `color: var(--brand-ink)`
- **Hero H2 (Desktop 1440)**: `41.6px` (`clamp(1.8rem, 3.2vw, 2.6rem)`), `line-height: 52px`, `#ffffff`
- **Hero H2 (Tablet 768)**: `28.8px`, `line-height: 36px`
- **Hero H2 (Mobile 390)**: `25.6px` (`1.6rem`), `line-height: 32px`
- **Page Banner H1**: `1.7rem` mobile, `2.1rem` desktop (`>= 900px`), `#ffffff`
- **Section H2**: `1.35rem`

## Measured Layout Dimensions (Reference Site)

| Viewport | `docWidth` | `docHeight` | `.site-header` H | `.main-nav` H | `.hero-track` H | `.vision` H | `.social-section` H | `.site-footer` H |
|---|---|---|---|---|---|---|---|---|
| Desktop `1440×900` | `1440px` | `4544px` | `107px` | `54.59px` | `480px` | `362.02px` | `697px` | `355.86px` |
| Laptop `1366×768` | `1366px` | `4528px` | `107px` | `54.59px` | `464.44px` | `362.02px` | `697px` | `355.86px` |
| Tablet `768×1024` | `768px` | `5549px` | `139.31px` | `54px` | `380px` | `566.02px` | `697px` | `355.86px` |
| Mobile `390×844` | `390px` | `7903px` | `129.31px` | `54px` | `420px` | `795.88px` | `1237px` | `588.19px` |

## Breakpoints (Mobile-First)
- `640px`: `.ir-logo` shown, `.pillars` 2-col, `.quick-cards` 3-col, `.recent-grid` 2-col, `.status-fields` 3-col
- `720px`: `.card-grid` 2-col, `.filters` 2-col
- `768px`: `.container` padding `0 24px`, hero desktop gradient & arrow buttons, `.social-grid` 2-col, `.campaigns` 3-col, `.footer-top` 2-col
- `900px`: Desktop single-row header (`flex-wrap: nowrap`), `.btn-old` shown, `.main-nav` horizontal dropdown menu replaces hamburger toggle, `.vision-inner` 2-col (`220px 1fr`), `.page-banner` desktop padding
- `960px`: `.split` (`3fr 2fr`), `.split-even` (`1fr 1fr`), `.content-grid` (`1fr 320px`)
- `1000px`: `.card-grid.cols-3` 3-col, `.filters` 4-col (`1.4fr 1fr 1fr auto`)
