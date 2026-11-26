# ASSET_INVENTORY.md

All static assets collected directly from `https://rrcnefr.org/assets/images/` and stored in `public/assets/images/` preserving original filenames.

| Filename | Original Location | Local Path | Size (Bytes) | Usage | Status |
|---|---|---|---|---|---|
| `emblem.png` | `https://rrcnefr.org/assets/images/emblem.png` | `public/assets/images/emblem.png` | 29,687 | Header State Emblem of India (`40×68`) | Collected |
| `favicon.png` | `https://rrcnefr.org/assets/images/favicon.png` | `public/assets/images/favicon.png` | 8,076 | Site favicon & Apple touch icon (`180×180`) | Collected |
| `favicon.ico` | Derived from `rrcnefr.org/assets/images/favicon.png` | `app/favicon.ico` | 6,195 | Multi-size ICO (`16×16`–`64×64`) replacing Next.js starter icon | Collected |
| `indian-railways-logo.png` | `https://rrcnefr.org/assets/images/indian-railways-logo.png` | `public/assets/images/indian-railways-logo.png` | 43,164 | Header Indian Railways emblem (`64×64`) | Collected |
| `hero-northeast.svg` | `https://rrcnefr.org/assets/images/hero-northeast.svg` | `public/assets/images/hero-northeast.svg` | 3,853 | Home Hero Slide 1 artwork | Collected |
| `hero-helpline.svg` | `https://rrcnefr.org/assets/images/hero-helpline.svg` | `public/assets/images/hero-helpline.svg` | 1,695 | Home Hero Slide 2 artwork | Collected |
| `hero-recruitment.svg` | `https://rrcnefr.org/assets/images/hero-recruitment.svg` | `public/assets/images/hero-recruitment.svg` | 1,567 | Home Hero Slide 3 artwork | Collected |
| `hero-dhr.svg` | `https://rrcnefr.org/assets/images/hero-dhr.svg` | `public/assets/images/hero-dhr.svg` | 2,255 | Home Hero Slide 4 artwork | Collected |
| `minister-railways.jpg` | `https://rrcnefr.org/assets/images/minister-railways.jpg` | `public/assets/images/minister-railways.jpg` | 23,945 | Shri Ashwini Vaishnaw portrait (Home & Our Team) | Collected |
| `mos-railways.jpg` | `https://rrcnefr.org/assets/images/mos-railways.jpg` | `public/assets/images/mos-railways.jpg` | 21,916 | Shri V. Somanna portrait (Home & Our Team) | Collected |
| `persona-researcher.svg` | `https://rrcnefr.org/assets/images/persona-researcher.svg` | `public/assets/images/persona-researcher.svg` | 980 | Researcher persona icon (Home & Researcher page) | Collected |
| `persona-media.svg` | `https://rrcnefr.org/assets/images/persona-media.svg` | `public/assets/images/persona-media.svg` | 1,083 | Media persona icon (Home & Media page) | Collected |

## Fonts & Inline SVG Assets
- **Fonts**: `Noto Sans` (400, 500, 600, 700) and `Noto Sans Devanagari` (500, 600) loaded via `next/font/google`.
- **Icons**: 69 inline `<symbol>` SVG icons in `IconSprite` (`#i-search` through `#i-quote`), identical to the reference HTML.
- **System Map**: Inline responsive SVG schematic (`viewBox`) preserved inside `/connect/system-map.html`.
