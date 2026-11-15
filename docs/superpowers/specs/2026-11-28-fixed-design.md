# Fixed™ — Mōno™ Framer Template Clone — Design Doc

Date: 2026-11-28 · Status: approved (approach A chosen by user)

## Intent

Rebuild the Framer template **"Mōno™"** (monod.framer.website, by Flowmance) as a
stand-alone front-end project named **Fixed™**, with near-exact visual + motion
fidelity. Front-end only: no backend, forms are static UI. Everything lives in
`/Volumes/DEVELOP/DEV/STUDIO/project-cloning/fixed`.

Why: user's project-cloning series (zamoz, matana, wongpee, …) — each clone must
match design, animation and responsive behavior of the source 1:1.

## Goals

- Pixel-faithful layout of all pages: `/`, `/studio`, `/work`, `/work/[slug]` ×4,
  `/news`, `/contact`.
- Motion parity: every animation below with the exact parameters extracted from
  the site's compiled bundles (see `docs/reference/`).
- Responsive at the source's own breakpoints: phone ≤809.98px, tablet
  810–1199.98px, desktop ≥1200px.
- Rebrand: Mōno™ → **Fixed™** ("Fixed™" wordmark, "Fixed™ Studio" legal name,
  "© 2026 Fixed™ Studio", "Created by" line kept generic).

## Non-goals / Anti-goals

- No template-store chrome ("Buy Template — $99", "Unlock 52+ Templates",
  "Page Layouts", "Made in Framer" badges).
- No backend, no real form submission, no CMS — content is typed data modules.
- No WebGL/three.js — the source has none; all "3D" is CSS (perspective, blend).
- Do not replace the original template's sample project/blog content names
  (Forma Digital, Nero Vision, One Step, 4th project) — they are the template's
  demo content; only imagery is replaced (Unsplash).

## Constraints

- Stack pinned as in the approved approach (below). TypeScript ^5 (never 7 —
  breaks Next 15).
- Images: Unsplash only, art-directed to match the source's subjects (red-hat
  portrait, blue-background portraits, white horse, b/w portraits, fashion).
- Showreel video: one stock clip stored in `public/videos/showreel.mp4`
  (muted, loopable).
- One git commit per task (user workflow requirement).
- Never run `next build` while a dev server is running.
- Tests must be robust to the IAB screenshot rAF-freeze: assert computed
  styles / component structure / tween creation — never "screenshot looks right".

## Approaches considered

1. **Next.js 15 + Tailwind 4 + framer-motion + Lenis (chosen)** — the source is
   100% framer-motion; every spring/tween value copies verbatim. Lenis mirrors
   the source's own smooth scroll (it bundles Lenis too).
2. Next.js + GSAP + Lenis (house default) — familiar, but would translate every
   spring by hand and drift from the source feel. Rejected.
3. Static HTML + motion CDN — fast to start, unmaintainable for 6 pages +
   component variants. Rejected.

## Design decisions (builder-facing)

### Tokens (extracted verbatim from `monod-inline.css`)

- Colors: `--bg #ffffff`, `--bg-gray #f5f5f5`, `--ink #141414` (dark sections
  base `#141414`, vision panel `#1b1b1b`), accent `--red #ff2244`,
  link-hover-blue `rgb(0,153,255)` (services rows), grays `#222 #333 #444
  #8888889c #b2b2b2 #d3d3d3`, white-alpha `.1a/.26/.3d/.4d/.73/.e0`,
  black-alpha `.1a/.1f/.26/.73`.
- Font: Inter only (next/font/google, weights 400–600, `--font-inter`).
- Radii: blog/work cards 7px, services number pill 10px, pills 99px,
  chat/stat cards 12–16px.
- Hero wordmark: 176px / weight 600 / line-height 149.6px / letter-spacing −8px
  (phone: 75px / −3.5px).
- Breakpoints (Tailwind 4 `@theme`, mobile-first): base = phone, `tablet: 810px`,
  `desktop: 1200px`.

### Motion parameter table (from compiled code — copy verbatim)

| Effect | Params |
|---|---|
| Intro appear (hero elements) | spring `bounce 0.2, duration 0.4`, delays 2.2s / 2.8s; second spring `stiffness 450, damping 60` |
| Text stagger (headings, appear/inView) | per char/word, delay = index × stagger, hidden `opacity 0 + x/y offset`, inView threshold per instance, optional reverse |
| Stagger Hover Text (nav/buttons) | char y 30, stagger 0.02s, spring `stiffness 500, damping 60`, chars wrapped in `overflow: clip` spans |
| Custom cursor follow | spring `bounce 0, duration 0.4`, centered `translate(-50%,-50%)` |
| Cursor image strip | Framer-style slideshow: autoplay 1.5s, spring `stiffness 200, damping 40`, 9 covers 70px square |
| Floating bottom nav | y 120→0 + opacity, spring `stiffness 220, damping 28`; shows on scroll-up when hero out of view (IntersectionObserver threshold 0.1) |
| Stats flip cards | rotateY 0→180 (perspective 1000), tween 1s ease `[.15,.45,.15,1.35]`, auto-flip every 3s + progress dots |
| Scroll-height mask | wrapper height 100→0px, `useScroll offset ['start end','start 0.2']`, sections use ±100px negative margins |
| Blog card hover | two 16px arrow icons swap positions, spring `bounce 0.2, duration 0.4` |
| Generic hover transitions | tween 0.3–0.4s ease `[.44,0,.56,1]` |
| Showreel | video scales to full-bleed on scroll (`video-scale`), title fades (`showreel-text`), plays in view (`video-play`) |
| Services rows | giant gray rows highlight to black as they cross the viewport (`service-001…005`) |
| Vision | dark section, images fade/scale in with scroll (`vision-img-1/2`, `vision-img-opacity`, `vision-text`) |
| Hero reveal | white card contains wordmark "Mōno™ Studio"-style lockup; scrolls over a 4-image collage (~2,700px runway); "Scroll Down" pill |

### Custom cursor (5 states)

Crosshair default: full-viewport 1px lines + 20px center box,
`mix-blend-mode: difference`. Hover targets switch state via a global
`pointerover` listener on `[data-cursor]` elements: `work` → 9-image strip
(70px, autoplay), `email`, `view-work`, `read-more` → label pills. Blend mode
unset on non-circle states. Hidden on touch (pointer: coarse) and until first
pointermove.

### Page structure (landing order)

Start/loader → Hero → Work (4 rows + client logo strip) → Who we are (2 cards:
dark noise team card + gray chat-UI collaboration card) → Vision (full-bleed
red portrait scroll reveal) → Services (001 Web Design, 002 Social Media,
003 Development, 004 SEO Optimization, 005 Marketing — exact copy from
`docs/reference/monod-home.html`) → Showreel (26©) → Pricing (2 cards, exact
copy from reference HTML) → Testimonials (3-col) → Stats (3 flip cards:
$174M / 92% / projects) → Blog (4 cards) → Contact form card (glass, over
photo) → Footer (Let's Collaborate, newsletter, legal row).

### Pages

- `/` landing (above)
- `/studio` — hero heading stagger reveal + full-bleed b/w portrait + content
  blocks (copy from reference HTML)
- `/work` — index of 4 projects, full-width rows
- `/work/[slug]` — per-char opacity-reveal title, curved divider, hero image,
  facts/paragraph content, Related Works (other 3 projects)
- `/news` — blog grid
- `/contact` — form card + details

Copy for all sections is extracted from `docs/reference/monod-home.html` at
implementation time; rebrand rule applies only to brand strings.

### What's left to the builder

- Exact Unsplash photo picks, showreel clip pick, 4th project slug
  (read from reference HTML), favicon/orb logo (CSS gradient orb + "Fixed™").
- Test IDs and file-internal naming, as long as interfaces below hold.

## Limitations (accepted)

- No live interaction preview during dev screenshots (rAF freeze) — verified
  via computed styles/tests instead.
- Forms do not submit anywhere (front-end only).
- Imagery differs from the original (licensing) but matches subject/palette.
