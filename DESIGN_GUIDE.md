# Grill & Chill — Instagram Studio Design & Technical Rules

Follow every rule below before generating or editing any HTML poster, Feed Post, or Story in `grill-and-chill-ig-studio`.

---

## 1. Exact Canvas Dimensions & Safe Zones
- **Feed Posts (`posts/`):** `1080 × 1350 px` (`4:5` portrait).
- **Stories & Menu Highlights (`stories/`, `menu/`):** `1080 × 1920 px` (`9:16` vertical).
  - **Story Safe Zones (mandatory):**
    - Top margin: **`250 px`** (clears IG profile pic, username, progress bar)
    - Bottom margin: **`280 px`** (clears IG reply / Send Message bar & icons)
    - Side margins: **`76 px`** left & right
  - Background photos/colors must fill `1080 × 1920 px`, while all text, logos, prices, and interactive sticker zones stay strictly inside the safe box.
  - **Never** use tiny/cramped text on Menu Stories — split sections across slides so all menu items stay readable (`31px` normal size).

---

## 2. Brand Identity & Source of Truth
- **Name:** `Grill & Chill`
- **Colors:**
  - Forest Green: `#1C4130` (Deep `#132D21`)
  - Warm Cream: `#F7F3EA` / `#EFE6D5`
  - Bronze / Gold: `#9A7236` / `#C8A260`
  - Swiggy Accent: `#FC8019`
  - Veg Indicator: `#2E7D4F` | Non-Veg Indicator: `#A8372F`
- **Fonts:** `Bricolage Grotesque` (headings, prices, badges) & `Manrope` (body, descriptions).
  - Always include `crossorigin="anonymous"` on the Google Fonts `<link>` so `html-to-image` embeds the real fonts when exporting PNGs.
- **Business Details:**
  - **Location:** Near VR Mall, Magdalla, Dumas Road, Surat
  - **Timings:** `11:00 AM – 4:00 PM & 6:00 PM – 11:00 PM (Daily)`
  - **Phone / WhatsApp:** `+91 89803 56776`
  - **Website:** `grillandchill.in`
  - **Swiggy:** `https://www.swiggy.com/city/surat/grill-and-chill-piplod-rest1492850` (Zomato is NOT active — never mention Zomato)
  - **Parcel Charge:** `₹10 per container`

---

## 3. Pro Graphic Designer Rules (Purpose-First)
1. **1.5-Second Rule:** One clear hero focus per graphic (never 5 competing messages).
2. **3-Step Visual Hierarchy:**
   - **Hero:** Full-bleed daylight food photo (`60–70%` of frame) or bold `Bricolage Grotesque` headline.
   - **Proof / Value:** Clear `₹` price badge, Veg/Non-Veg square-dot mark, `★` bestseller star, or "What's Inside" item chips.
   - **Action:** Clean CTA button + `grillandchill.in`.
3. **Show the Actual Dish:**
   - Never use generic/random food photos when promoting a specific item (e.g., Thali posts must show a real Indian brass/metal thali platter; Biryani posts must show Matka Biryani; Veg & Non-Veg Thalis must be separate posts).
   - Match the bright natural daylight + oak table + forest-green café aesthetic.
4. **No Redundant IG Handle:** Do **not** print `@grill.and.chill_` on Instagram graphics (the viewer is already on `@grill.and.chill_`). Keep the URL clean as `grillandchill.in`.
5. **Keep Graphics Punchy:** Put short scannable lines on the image; put hashtags, full descriptions, and address details in the **Suggested Instagram Caption** box below the card.
6. **Minimum Font Sizes (Phone-First Readability on `1080px` Canvas):**
   - Remember: a `1080px` graphic shrinks to `~390px` (`0.36×`) on a phone screen. Never use tiny text that strains the eyes:
   - **Headlines / Dish Titles:** `52px – 90px` (`Bricolage Grotesque`, weight `800`)
   - **Prices / Hero Numbers:** `40px – 56px` (`Bricolage Grotesque`, weight `800`)
   - **Body / Descriptions / Menu Items:** **`28px – 34px`** (`Manrope`, weight `500–600`) — never smaller than `26px` for key info
   - **Pills / CTA Buttons / Chips:** `20px – 26px` (bold, uppercase or high-contrast)
   - **Absolute Floor (`20px`):** Only for secondary footer URL (`grillandchill.in`) or legend notes — **never** go below `20px` anywhere on a Post or Story.

---

## 4. Technical & Deployment Rules
- **Plain HTML/CSS/JS only** (no framework, no build step).
- **Self-contained assets:** Every image/logo must live in `assets/img/` and be referenced via relative paths (`assets/img/` or `../assets/img/`).
- **Single-line pills & buttons:** Always set `white-space: nowrap; width: max-content; flex-shrink: 0; line-height: 1;` on badges, pills, and CTA buttons so exported PNGs never wrap onto two lines.
- **No `exports/` in Git:** Keep `exports/` ignored in `.gitignore` and `.assetsignore`. Users download PNGs directly from `https://studio.grillandchill.in` via `assets/studio.js`.
- **Privacy / SEO:** Every HTML page must include `<meta name="robots" content="noindex, nofollow">`.
- **Dashboard Hub (`index.html`):** Every new Feed Post or Promo Story must be added to `index.html` wrapped in `.hub-card-wrap[data-id="..."]` with the `○ Mark as Posted` button.
- **Visual Verification:** After creating or editing any poster/story, render it in headless Chrome and inspect the image before pushing to `main` (Cloudflare Workers auto-deploys from `main`).
