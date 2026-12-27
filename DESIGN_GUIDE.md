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
  - Bronze (stars on light cards): `#9A7236` · Bright Saffron Gold (badges & CTAs on dark green/photos): `#F2B632` with `#132D21` text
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

## 3. Pro Graphic Designer Rules (Signature Split Design Language)
1. **Signature Feed Post Layout (`1080 × 1350 px`, 4:5):**
   - **Top (`710px`):** Clean, unobstructed daylight food photograph with ONLY:
     - Top-left: single-line category/status pill (`30px`, e.g., `PURE VEG MEAL`, `HOUSE BESTSELLER`, `20 – 100 GUESTS`)
     - Top-right: `Grill & Chill` cream logo (`94px` tall)
     - Subtle top-to-bottom gradient scrim so logo & pill stay crisp without darkening the food.
   - **Bottom (`640px`):** Solid **Forest Green (`#1C4130`)** panel (no floating cards covering the food!):
     - Bold white 2-line `Bricolage Grotesque` headline (**`70px`**)
     - Clean 2-line light cream description (**`38px`**)
     - Subtle horizontal divider (`rgba(247,243,234,.2)`)
     - Bottom row: single-line **CTA pill** (**`30px`**, `white-space: nowrap`) on the left + **`grillandchill.in`** (**`30px`**) on the right.
2. **Signature Promo Story Layout (`1080 × 1920 px`, 9:16):**
   - Same clean split: **Top `940–1000px`** unobstructed food photo (pill `30px` top-left + cream logo top-right positioned below the `250px` IG top safe zone) + **Bottom `920–980px`** solid **Forest Green (`#1C4130`)** panel (headline `84–100px`, description `38–45px`, hairline divider, CTA / Link Sticker zone `>= 30px` positioned above the `280px` IG bottom safe zone).
3. **1.5-Second Rule:** One clear hero focus per graphic (never 5 competing messages).
4. **3-Step Visual Hierarchy:**
   - **Hero:** Unobstructed food photo matching the exact headline dish + bold `Bricolage Grotesque` headline.
   - **Proof / Value:** Clear `₹` price, top pill badge, and crisp menu details.
   - **Action:** Clean CTA pill + `grillandchill.in`.
5. **Show the Actual Dish:**
   - Never use generic/random food photos when promoting a specific item (e.g., Thali posts must show a real Indian brass/metal thali platter; Biryani posts must show Matka Biryani; Butter Chicken posts must show Butter Chicken + Naan; Veg & Non-Veg Thalis must be separate posts).
   - Match the bright natural daylight + oak table + forest-green café aesthetic.
6. **No Redundant IG Handle:** Do **not** print `@grill.and.chill_` on Instagram graphics (the viewer is already on `@grill.and.chill_`). Keep the URL clean as `grillandchill.in`.
7. **Keep Graphics Punchy:** Put short scannable lines on the image; put hashtags, full descriptions, and address details in the **Suggested Instagram Caption** box below the card.
8. **Minimum Font Sizes (Phone-First Readability on `1080px` Canvas):**
   - **STRICT RULE: NO TEXT less than `30px`** anywhere on any Post, Promo Story, or Menu Story:
   - **Feed Post Headline:** **`70px`** (`Bricolage Grotesque`, `800`)
   - **Feed Post Description:** **`38px`** (`Manrope`, `500`)
   - **Story Headlines:** **`84px – 100px`** (`Bricolage Grotesque`, `800`)
   - **Story Descriptions:** **`38px – 45px`** (`Manrope`, `500`)
   - **Absolute Floor (`30px`):** All pills, CTA buttons, footers, sticker boxes, legends, and menu notes must be **`>= 30px`**. Never go below `30px`.

---

## 4. Technical & Deployment Rules
- **Plain HTML/CSS/JS only** (no framework, no build step).
- **Self-contained assets:** Every image/logo must live in `assets/img/` and be referenced via relative paths (`assets/img/` or `../assets/img/`).
- **Single-line pills & buttons:** Always set `white-space: nowrap; width: max-content; flex-shrink: 0; line-height: 1;` on badges, pills, and CTA buttons so exported PNGs never wrap onto two lines.
- **No `exports/` in Git:** Keep `exports/` ignored in `.gitignore` and `.assetsignore`. Users download PNGs directly from `https://studio.grillandchill.in` via `assets/studio.js`.
- **Privacy / SEO:** Every HTML page must include `<meta name="robots" content="noindex, nofollow">`.
- **Dashboard Hub (`index.html`):** Every new Feed Post or Promo Story must be added to `index.html` wrapped in `.hub-card-wrap[data-id="..."]` with the `○ Mark as Posted` button.
- **Visual Verification:** After creating or editing any poster/story, render it in headless Chrome and inspect the image before pushing to `main` (Cloudflare Workers auto-deploys from `main`).

---

## 5. Poster Design System v2 (Single-Item Commercial Food Posters)
In addition to the legacy Signature Split cards above (kept untouched), all new dish promotions use `assets/posters.css`:
- **Strict 1-Item-Per-Poster Rule:** Each poster/story spotlights **1 single dish** with its matching single-dish studio photograph in `assets/img/dishes/<slug>.jpg`.
- **Mandatory Visible Elements on Every Poster & Story:**
  - Unmistakable **Item Name** (synced with `menu.json`) + exact **Price (`₹`)** inside a circular, double-ring, or scalloped starburst seal
  - **Grill & Chill Logo** (`logo-cream.png` on dark backgrounds, `logo-forest.png` on gold/cream backgrounds)
  - **Shop Location:** `Near VR Mall, Magdalla, Surat`
  - **Phone Number:** `+91 89803 56776`
  - **No `@grill.and.chill_`** handle on graphics; **no Zomato** anywhere (Swiggy only)
- **8 Feed Poster Templates (`1080 × 1350 px`, `.poster.t1` .. `.t8`):**
  - `T1` — Giant repeating yellow watermark word behind circular plate (Dark / Forest)
  - `T2` — Saffron Gold or Forest top + smooth inline-SVG Cream bottom wave
  - `T3` — Fiery ember spotlight hero (Crimson / Charcoal)
  - `T4` — Wavy pattern + scalloped starburst seal + saffron corner splash
  - `T5` — Deep emerald volumetric light-beam circular bowl + double-ring seal
  - `T6` — Royal clay-pot Matka hero with Half/Full dual price seal
  - `T7` — Split poster + giant vertical repeat word behind rounded skewer capsule (Gold / Cream)
  - `T8` — Diagonal graphic ribbon + left stacked title / right dish + scalloped seal
- **6 Promo Story Templates (`1080 × 1920 px`, `.story-poster.st1` .. `.st6`):** Vertical adaptations with `.sp-safe` padding (`268px` top, `298px` bottom) keeping all text, logo, price seal, CTA pill, phone, and Surat location strictly inside IG safe zones.
- **`html-to-image` Export Safety:** Never use CSS `mask-image` (drops in Safari). Use circular `border-radius: 50%` plates, rounded capsules, or edge-matched `linear-gradient` scrims. Load `Anton`, `Bricolage Grotesque`, `Manrope`, and `Yellowtail` with `crossorigin="anonymous"`. All readable text `>= 30px`.
