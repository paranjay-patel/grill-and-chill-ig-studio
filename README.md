# Grill & Chill — Instagram Content Studio

Internal static web studio for designing, previewing, and exporting crisp Instagram Menu Stories (`1080×1920`, 9:16) and Feed Posts (`1080×1350`, 4:5).

## Structure
- `index.html` — Central Studio Hub
- `assets/brand.css` — Shared colors, fonts, safe-zone overlay, card styles
- `assets/studio.js` — PNG download, safe-zone toggle, caption copy
- `assets/img/` — Self-contained brand logos and food photography
- `menu/index.html` — 11-slide Menu Story Highlights (`250px` top / `280px` bottom / `76px` sides)
- `posts/` — Individual Feed Posts (`1080×1350`, 4:5 portrait)
- `stories/` — Promo Stories & Offer Posters (`1080×1920`, 9:16 vertical)
- `exports/` — Pre-exported ready-to-upload PNGs

## Deploy to Cloudflare Pages
- **Framework preset:** `None`
- **Build command:** *(leave empty)*
- **Build output directory:** `/` (root)
- **Recommended subdomain:** `studio.grillandchill.in`
- **Recommended privacy:** Enable **Cloudflare Access** (Zero Trust) to keep it private.

## Local Preview
Double-click `open-studio.command` (macOS) or run:
```bash
python3 -m http.server 8000
```
