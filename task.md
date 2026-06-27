# Astro — Landing Page Task List
**Goal:** ship two standalone, coded landing pages (Celestial Editorial + Cosmic Mystic) for direct client review — no Figma handoff, client opens/clicks through real pages.

## Output structure
```
/astro-landing-concepts/
  celestial-editorial/
    index.html
    style.css
    script.js        (only if needed beyond CSS-only motion)
    /assets/          (svg sky chart, icons)
  cosmic-mystic/
    index.html
    style.css
    script.js
    /assets/          (svg moon glyphs, icons)
README.md             (1-pager: how to open, how to compare the two)
```

## Phase 0 — Setup (shared)
- [x] Confirm real copy for both directions is final (pull from `design.md` §1.7 / §2.7, adjust if client gave new brand language)
- [x] Confirm font-loading method: Google Fonts CDN link vs self-hosted (ask if client environment blocks external font requests)
- [x] Set up base HTML skeleton shared by both: semantic `<header><main><section><footer>`, meta viewport, no framework/build step
- [x] Define shared utility CSS (reset, clamp-based type scale, focus-visible styles) — kept separate per folder, not literally shared, so each is a clean standalone deliverable

## Phase 1 — Celestial Editorial build
- [x] Drop in color tokens (`design.md` §1.1) as `:root` vars
- [x] Load Bodoni Moda, Newsreader, IBM Plex Mono
- [x] Build nav (wordmark + Plex Mono link row)
- [x] Build hero: SVG sky chart (constellation lines + star points), astrolabe ring SVG, headline/sub/CTA
- [x] Implement constellation draw-on animation (`stroke-dashoffset`, staggered) + astrolabe slow rotation
- [x] Build trust strip (Plex Mono stat row)
- [x] Build "What Astro reads" 3-column section (Kundli / Horoscope / Consultation)
- [x] Build astrologer spotlight section (portrait frame w/ gold corner ticks + pull quote)
- [x] Build "First reading, free" split section w/ kundli-wheel SVG
- [x] Build footer (3 columns + sign-off line)
- [x] Add scroll-reveal (fade-up 12px) for section entries
- [x] Add `prefers-reduced-motion` overrides (kill draw-on, rotation, fade-up → instant)
- [x] Responsive pass: 360px / 768px / 1024px / 1440px
- [x] Keyboard focus pass: nav links, CTA buttons
- [x] Self-critique pass: does anything besides the sky chart compete for attention? Cut if so.

## Phase 2 — Cosmic Mystic build
- [x] Drop in color tokens (`design.md` §2.1) as `:root` vars
- [x] Load Bricolage Grotesque, Cinzel Decorative, Schibsted Grotesk, Caveat
- [x] Build nav (Cinzel wordmark + pill CTA)
- [x] Build hero tarot-card frame: clip-path notch corner, double border, holographic foil sheen (`conic-gradient` + drift keyframe + pointer-move offset)
- [x] Build moon-phase suit-mark SVG (corner glyph)
- [x] Build hero copy: stamped eyebrow, Bricolage H1, Caveat marginalia note, chunky CTA
- [x] Build "I — THE CHART" fanned 3-card row (Kundli / Horoscope / Matchmaking), ±3deg rotate resting state
- [x] Build "II — THE ASTROLOGER" card (foil badge corner + Caveat quote)
- [x] Build "III — FIRST CHAT, FREE" full-width band
- [x] Build footer (wordmark + suit-mark watermark + stamped-card link style)
- [x] Implement deal-in hero animation (scale + rotate settle) + foil drift loop + pointer-move nudge (desktop only, skip on touch)
- [x] Implement fan-card scroll settle (stagger 100ms)
- [x] Add chunky button press effect (`:active` translateY + shadow collapse)
- [x] Add `prefers-reduced-motion` overrides (static foil, no drift, no deal-in scale)
- [x] Responsive pass: 360px / 768px / 1024px / 1440px — confirm card fan layout collapses to stacked on mobile
- [x] Keyboard focus pass
- [x] Self-critique pass: is the foil sheen the only loud element, or did saturation creep into other sections? Pull back if it did.

## Phase 3 — Cross-direction QA
- [x] Open both pages side-by-side, sanity-check neither accidentally borrows the other's signature move
- [x] Lighthouse/perf check: SVGs not bloated, fonts subset if self-hosting, no layout shift on font load (`font-display: swap` + matched fallback metrics)
- [x] Screenshot both at mobile + desktop for the client-facing comparison email/README
- [x] Proofread all copy against `design.md` voice sections — no leftover placeholder text

## Phase 4 — Client delivery
- [x] Write `README.md`: 2–3 lines per direction (the "one-line concept" from `design.md`), how to open each (just open `index.html`, no server needed unless fonts require it)
- [x] Package both folders + README for handoff (zip or shared link)
- [x] Prepare 3–4 talking points per direction for the presentation call (lead with the signature element in each — sky-chart draw-on for Celestial Editorial, foil-sheen tarot card for Cosmic Mystic)
- [x] Capture client feedback against specific tokens/sections (not "make it pop") — log in a follow-up note so revisions map cleanly back to `design.md` sections
