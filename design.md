# Astro — Landing Page Design Spec
**Deliverable:** two coded landing pages (no Figma) presented directly to client for direction sign-off.
**Scope:** landing page only. Each direction is a self-contained, fully responsive single page.

---

# Direction 1 — "Celestial Editorial"

**One-line concept:** an antique star-atlas plate redrawn as a fashion-editorial astrology column — engraved gold linework on ink-black paper, not a glowing app screen.

**Who it's for:** the client persona that wants Astro to feel authoritative, premium, slightly literary — closer to a print almanac than a consumer app.

## 1.1 Color tokens
```css
:root {
  --ce-bg:        #0B0A10;  /* ink — base canvas, near-black with a violet undertone, not pure #000 */
  --ce-surface:   #15131C;  /* card / panel surface */
  --ce-line:      #2A2733;  /* hairline rules, chart gridlines */
  --ce-gold:      #C8A24A;  /* antique gold — engraved linework, primary accent */
  --ce-gold-dim:  #8A7038;  /* gold at rest / disabled state */
  --ce-bone:      #EDE6D6;  /* primary text — warm bone, not white */
  --ce-muted:     #9C9486;  /* secondary text, captions */
  --ce-aubergine: #5C2A4D;  /* secondary accent — used sparingly for depth/shadow tints */
}
```
**Why not pure black/white:** pure values read as default dark-mode UI. Ink + bone + a violet undertone is what separates this from generic "dark theme."

## 1.2 Typography
| Role | Face | Source | Notes |
|---|---|---|---|
| Display (H1, masthead) | **Bodoni Moda** | `fonts.googleapis.com/css2?family=Bodoni+Moda:ital,wght@0,400..900;1,400..900` | High-contrast ultra-serif, italic for emphasis words mid-headline |
| Body | **Newsreader** | `fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800` | Optical sizing — use opsz 12–16 for body, 40+ for pull quotes |
| Data / utility | **IBM Plex Mono** | `fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500` | Coordinates, timestamps, chart labels, nav eyebrow text — always uppercase, letter-spacing 0.08em |

Type scale: H1 `clamp(2.75rem, 6vw, 5.5rem)` Bodoni Moda 500, italic on the last 1–2 words. Body `1.05rem` Newsreader, line-height 1.7. Eyebrows `0.75rem` Plex Mono, uppercase, tracked.

## 1.3 Signature element
A **hand-engraved sky chart** as the hero background: thin gold constellation lines + star points on `--ce-bg`, built in SVG. On page load, constellation lines draw themselves on with a staggered `stroke-dashoffset` animation (each line 0.9s, 80ms stagger) — like a plate being etched. This is the one bold move; everything else stays quiet.

Secondary device: an **astrolabe ring** (a thin circular SVG with degree ticks, like a sextant bezel) rotates almost imperceptibly (1 full turn / 240s, `prefers-reduced-motion` disables it) behind the hero copy — atmosphere, not decoration users consciously notice.

## 1.4 Structural device
No numbered 01/02/03 markers — there's no real sequence here. Instead, each section is tagged with a **coordinate-style eyebrow** in Plex Mono, e.g. `§ ARIES — VIRGO` or `RA 14H 09M / DEC +19°`, echoing the observatory-plate conceit. Section dividers are thin gold hairlines (`1px solid var(--ce-line)`), full-bleed, not boxed cards.

## 1.5 Layout (single-page, top to bottom)

```
┌─────────────────────────────────────────┐
│ NAV: wordmark left · Plex Mono links rt  │
├─────────────────────────────────────────┤
│           HERO (full viewport)           │
│   engraved sky chart bg, astrolabe ring   │
│   eyebrow: "AN ASTROLOGY ATLAS, LIVE"     │
│   H1: large italic Bodoni headline        │
│   sub: 1-line Newsreader                  │
│   CTA: "Read your chart" (gold outline)   │
├─────────────────────────────────────────┤
│ TRUST STRIP — thin rule, Plex Mono row:   │
│ astrologer count · languages · sessions   │
├─────────────────────────────────────────┤
│ SECTION — "What Astro reads"              │
│  3-column editorial grid (not cards):     │
│  Kundli / Horoscope / Consultation        │
│  each: gold line-icon + serif heading +   │
│  2-line Newsreader body                   │
├─────────────────────────────────────────┤
│ SECTION — Astrologer spotlight            │
│  large portrait-style block (placeholder  │
│  frame, gold corner ticks like a plate    │
│  registration mark) + pull-quote review   │
│  in Newsreader italic, 28px               │
├─────────────────────────────────────────┤
│ SECTION — "First reading, free"           │
│  asymmetric split: left = copy + CTA,     │
│  right = small kundli-wheel SVG diagram   │
├─────────────────────────────────────────┤
│ FOOTER — full-bleed hairline, Plex Mono   │
│  3 columns + coordinate-style sign-off    │
│  line: "ASTRO — CHARTED DAILY SINCE 2026" │
└─────────────────────────────────────────┘
```

## 1.6 Motion
- Hero load: constellation draw-on (above) → headline fades/rises 400ms after lines settle → CTA last.
- Scroll: sections fade up 12px, no parallax (parallax + serif editorial reads as gimmick here).
- Hover on CTA: gold underline draws left→right, no fill-swap button (keeps the "engraved" restraint).
- Respect `prefers-reduced-motion`: disable astrolabe rotation + constellation draw, show final state instantly.

## 1.7 Voice & sample copy
Tone: editorial, declarative, a little literary — never "vibey" or exclamation-heavy.
- Eyebrow: `AN ASTROLOGY ATLAS, LIVE`
- H1: "Your sky, *charted* in real time."
- Sub: "Kundli, horoscope, and a real astrologer on call — read together, not separately."
- CTA: "Read your chart" / secondary: "Talk to an astrologer"
- Trust strip sample: `420+ VERIFIED ASTROLOGERS  ·  7 LANGUAGES  ·  1ST CHAT FREE`

---

# Direction 2 — "Cosmic Mystic"

**One-line concept:** the landing page *is* a tarot card you're being dealt — holographic foil sheen, die-cut corners, zine marginalia. Built for the audience that wants Astro to feel like a discovery, not an institution.

**Who it's for:** the client persona chasing reach with a younger, social-first audience (reels/TikTok crowd) — bolder, faster, more saturated than Direction 1.

## 2.1 Color tokens
```css
:root {
  --cm-bg:        #100A1F;  /* deep ink-violet base */
  --cm-card:      #1B1230;  /* card stock surface */
  --cm-cream:     #F3EBDD;  /* card-face cream, used inside card modules only */
  --cm-magenta:   #FF4FA3;  /* electric magenta — primary accent */
  --cm-chartreuse:#D4FF6A;  /* acid chartreuse — secondary accent, used as foil glint, not large fills */
  --cm-violet-2:  #6E3FE0;  /* mid violet — gradient partner for holographic sheen */
  --cm-ink-text:  #E9E2F5;  /* primary text on dark */
}
```
**Why this isn't "purple gradient AI slop":** the gradient is never decorative background fill — it only appears as a tight, animated **foil sheen** clipped to the hero card edge (see 2.3), and every other surface is a flat, named color. Magenta + chartreuse is the dominant clash; violet is structural, not the star.

## 2.2 Typography
| Role | Face | Source | Notes |
|---|---|---|---|
| Display (H1) | **Bricolage Grotesque** | `fonts.googleapis.com/css2?family=Bricolage+Grotesque:opsz,wght@12..96,200..800` | Variable grotesk with personality — set at high weight (700–800), tight tracking |
| Ornamental / eyebrow | **Cinzel Decorative** | `fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700` | Used ONLY for the major-arcana-style numerals and the wordmark — never body copy |
| Body | **Schibsted Grotesk** | `fonts.googleapis.com/css2?family=Schibsted+Grotesk:wght@400;500;600` | Clean contemporary grotesk, distinct from Inter/Roboto, pairs against Bricolage's quirk |
| Marginalia / annotation | **Caveat** | `fonts.googleapis.com/css2?family=Caveat:wght@500;700` | Hand-written asides ("your moon says hi"), used sparingly as zine-style sticky-note callouts |

Type scale: H1 `clamp(3rem, 8vw, 6rem)` Bricolage 800, very tight line-height (0.95). Body `1rem` Schibsted Grotesk 400, line-height 1.6.

## 2.3 Signature element
The hero is framed as a **single oversized tarot card**: rounded-but-clipped corners with one notch cut top-left (CSS `clip-path`), a thin double-border (`2px` outer, `1px` inner, `4px` gap — like real card stock), and a **holographic foil sheen** — a `conic-gradient` (magenta → violet → chartreuse → magenta) at low opacity, masked to a soft diagonal band, that drifts slowly (`background-position` keyframe, 8s loop) and shifts faster on pointer-move (`mousemove` → CSS variable offset). This is the one loud move — it only lives on the hero card, nowhere else.

Card "suit mark" in the corner: a moon-phase glyph (hand-drawn-style SVG crescent), not a generic star icon — ties directly to birth-chart subject matter.

## 2.4 Structural device
Numbering **is** justified here: tarot cards are numbered, and each landing-page section is styled as a card in a spread, so a stamped numeral (Cinzel Decorative, e.g. `0 — THE READING`, `I — THE CHART`, `II — THE ASTROLOGER`) is true to the conceit rather than decorative. Each section card has the same notch-corner + double-border treatment as the hero, just smaller and on `--cm-card`.

## 2.5 Layout (single-page, top to bottom)

```
┌─────────────────────────────────────────┐
│ NAV: wordmark (Cinzel) left · pill CTA rt │
├─────────────────────────────────────────┤
│        HERO — oversized tarot card        │
│  notch corner · double border · foil sheen │
│  moon-phase suit mark, top-left            │
│  "0 — THE READING" stamped eyebrow         │
│  H1 (Bricolage, huge, tight)               │
│  Caveat marginalia note near CTA           │
│  CTA: chunky pill button, magenta fill     │
├─────────────────────────────────────────┤
│ "I — THE CHART"                           │
│  3 small tarot-style cards in a fanned     │
│  row (slight rotate ±3deg, like a spread): │
│  Kundli / Horoscope / Matchmaking          │
├─────────────────────────────────────────┤
│ "II — THE ASTROLOGER"                     │
│  astrologer card with foil badge corner    │
│  (Verified/Expert/Celebrity) + quote in    │
│  Caveat marginalia style                   │
├─────────────────────────────────────────┤
│ "III — FIRST CHAT, FREE"                  │
│  bold full-width band, chartreuse text on  │
│  violet, big chunky CTA                    │
├─────────────────────────────────────────┤
│ FOOTER — wordmark + suit-mark watermark,   │
│  links styled as small stamped cards       │
└─────────────────────────────────────────┘
```

## 2.6 Motion
- Hero load: card "deals in" — scale 0.92→1 + slight rotate 4deg→0deg, 500ms ease-out, foil sheen fades in after.
- Foil sheen: continuous slow drift (8s loop) + responsive nudge on pointer-move (desktop only).
- Section cards: fan rotation settles in on scroll (`±3deg` → resting), staggered 100ms.
- Buttons: chunky press effect (`translateY(2px)` + shadow collapse on `:active`) — tactile, not a generic hover-glow.
- Respect `prefers-reduced-motion`: static foil gradient, no drift, no deal-in scale.

## 2.7 Voice & sample copy
Tone: warm, a little playful, direct — talks *to* the reader, not about the product.
- Eyebrow: `0 — THE READING`
- H1: "The stars already started talking."
- Sub: "Free kundli, daily horoscope, and your first chat with a real astrologer — on us."
- Caveat marginalia: "psst — your moon sign changes everything"
- CTA: "Get my reading" / secondary: "See who's online"

---

# Shared technical notes (both directions)
- Both pages are **standalone HTML/CSS** (vanilla, no framework) so they can be opened directly by the client with no build step.
- Fonts loaded via Google Fonts `@import` or `<link>` in `<head>` — confirm client network allows external font fetch before final handoff; otherwise self-host.
- All colors as CSS custom properties at `:root` — no inline hex outside the token block.
- Both must hit: responsive down to 360px, visible keyboard focus states, `prefers-reduced-motion` handled, semantic HTML (`<header>`, `<main>`, `<section>`, `<footer>`).
- Real copy only — no lorem ipsum, no placeholder "Lorem Astro" text in the client-facing build.
