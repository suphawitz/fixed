# Fixed™ (Mōno™ clone) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the Framer "Mōno™" template as "Fixed™" — 6 routes, every animation from the source reproduced with its exact parameters.

**Architecture:** Next.js App Router; all scroll/mouse motion via framer-motion (the source's own engine); Lenis smooth scroll; static typed data modules instead of CMS; custom cursor driven by global `pointerover` on `[data-cursor]` targets.

**Tech Stack:** Next.js ^15, React ^19, TypeScript ^5.7, Tailwind CSS ^4, framer-motion ^12, lenis ^1.3, vitest ^3 + @testing-library/react + jsdom.

**Spec:** `docs/superpowers/specs/2026-11-28-fixed-design.md` (read together with `docs/reference/monod-home.html` — it contains all copy, class values and trigger ids).

## Global Constraints

- Pin deps (proven combo): `next ^15.0.0`, `react ^19.0.0`, `react-dom ^19.0.0`, `typescript ^5.7.0`, `tailwindcss ^4.0.0`, `@tailwindcss/postcss ^4.0.0`, `framer-motion ^12.0.0`, `lenis ^1.3.0`, `vitest ^3.0.0`, `@vitejs/plugin-react ^4.3.0`, `jsdom ^25.0.0`, `@testing-library/react ^16.1.0`, `@testing-library/jest-dom ^6.6.0`, `@types/node ^22.0.0`, `@types/react ^19.0.0`, `@types/react-dom ^19.0.0`. **Never TypeScript 7** (breaks Next 15).
- Brand strings: wordmark `Fixed™`, legal `© 2026 Fixed™ Studio`, studio name `Fixed™ Studio`. Zero occurrences of "Mōno" allowed anywhere in `src/`.
- Copy of sections (services, pricing, stats, testimonials, posts) = exact text from `docs/reference/monod-home.html`. Imagery = Unsplash with subjects from the spec; showreel clip in `public/videos/showreel.mp4`.
- Motion params must equal the spec's table verbatim — do not "improve" springs.
- Internal links use `next/link` (plain `<a>` kills client-side transitions). Images use plain `<img>` (next/image `fill` renders empty src under jsdom).
- Full-height sections use `h-dvh`.
- Tailwind 4 breakpoints via `@theme`: base = phone, `--breakpoint-tablet: 810px`, `--breakpoint-desktop: 1200px`.
- vitest: `environment jsdom`, `css: false`, setup stubs for IntersectionObserver / ResizeObserver / matchMedia / scrollTo / pointer APIs, `vi.mock('next/font/google', …)`.
- One commit per task; message style `feat: …` / `chore: …` / `test: …`.
- Never run `next build` while a dev server is running.
- Animation verification under jsdom = assert component structure, style objects, and tween/spring values passed to framer-motion — never rely on visual screenshots.

## Review Focus

1. **Lenis + scroll-linked motion coexistence** — scrolling with Lenis active must still drive `useScroll`-based effects (Lenis scrolls natively by default). Test: Task 3's SmoothScroll test dispatches `window.scrollTo`/scroll event and asserts a `useScroll` consumer updates.
2. **Touch devices** — custom cursor must not render and Lenis must not smooth-scroll touch; pointer `coarse` detection. Test: Task 6 Cursor test with stubbed `matchMedia('(pointer: coarse)')`.
3. **Hydration determinism** — cursor, slideshow index, flip-card index must render identical SSR/CSR output on first paint. Test: render twice, compare HTML (Task 6/12).
4. **Runway/mask collapse on phone** — hero runway and scroll-mask wrappers must not trap scroll at 390px. Test: Task 14 renders landing at phone layout and asserts mask height tween targets (100→0) exist per section.
5. **Missing browser APIs in jsdom** — every component must survive the stubbed environment (no direct `IntersectionObserver` use without the setup stub). Test: the full suite passing is the gate (Task 16).

---

### Task 1: Scaffold + tokens + layout

**Files:**
- Create: `package.json`, `next.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `vitest.config.ts`, `vitest.setup.ts`, `.gitignore`
- Create: `src/app/layout.tsx`, `src/app/globals.css`, `src/app/template.tsx`
- Test: `tests/app/layout.test.tsx`

**Interfaces:**
- Produces: CSS custom props `--color-bg #fff`, `--color-bg-gray #f5f5f5`, `--color-ink #141414`, `--color-ink-dark #1b1b1b`, `--color-red #ff2244`, `--color-gray-1 #222`, `--color-gray-2 #333`, `--color-gray-3 #444`, `--color-gray-4 #8888889c`, `--color-gray-5 #b2b2b2`, `--color-gray-6 #d3d3d3`, font var `--font-inter`; Tailwind screens `tablet:`/`desktop:`; route group mount points used by every later task.

- [ ] **Step 1: Write the failing test** — `tests/app/layout.test.tsx`

```ts
import { render } from '@testing-library/react';
import Layout from '@/app/layout';
it('mounts Inter font var and brand metadata', () => {
  const { container } = render(<Layout><p>x</p></Layout>);
  expect(container.querySelector('html')?.className).toContain('--font-inter');
});
```

(mock `next/font/google` in `vitest.setup.ts` to return `{ variable: '--font-inter', style: {} }`; mock `next/navigation` if layout uses it.)

- [ ] **Step 2: Run** `npx vitest run tests/app/layout.test.tsx` → FAIL (no files).
- [ ] **Step 3: Implement** — package.json with pinned deps + scripts `dev/build/start/test`; Next 15 default config + `postcss.config.mjs` with `@tailwindcss/postcss`; `globals.css`: `@import "tailwindcss"`, `@theme inline { --font-sans: var(--font-inter); }`, `@theme { --breakpoint-tablet: 810px; --breakpoint-desktop: 1200px; --color-*: <token values from spec>; }`, body `bg-white text-[#141414] antialiased`, utility classes `.noise-bg` (dark card grain via CSS gradient data-URI) and `.curve-mask`; `layout.tsx` loads Inter (weights 400/500/600), metadata `title: 'Fixed™ — Design Studio'`, mounts `<html className={inter.variable}>`, body children wrapped in `<CursorProvider>` placeholder-free order: `{children}` only for now; `template.tsx` re-mounts on navigation (appear replay hook point).
- [ ] **Step 4: Run** same command → PASS.
- [ ] **Step 5: Commit** `chore: scaffold next15+tailwind4+vitest with design tokens`

### Task 2: Motion constants + data modules

**Files:**
- Create: `src/lib/motion.ts`, `src/lib/data/projects.ts`, `src/lib/data/posts.ts`, `src/lib/data/content.ts`
- Test: `tests/lib/motion.test.ts`, `tests/lib/data.test.ts`

**Interfaces:**
- Produces (later tasks import these exact names):
  - `APPEAR_SPRING = { type: 'spring', bounce: 0.2, duration: 0.4 }`
  - `APPEAR_SPRING_2 = { type: 'spring', stiffness: 450, damping: 60 }`
  - `HOVER_TWEEN = { type: 'tween', duration: 0.3, ease: [0.44, 0, 0.56, 1] }`
  - `CURSOR_SPRING = { type: 'spring', bounce: 0, duration: 0.4 }`
  - `SLIDESHOW_SPRING = { type: 'spring', stiffness: 200, damping: 40 }`
  - `NAV_SPRING = { type: 'spring', stiffness: 220, damping: 28 }`
  - `FLIP_TWEEN = { type: 'tween', duration: 1, ease: [0.15, 0.45, 0.15, 1.35] }`
  - `STAGGER_HOVER_SPRING = { type: 'spring', stiffness: 500, damping: 60 }`
  - `HERO_APPEAR_DELAYS = { main: 2.2, secondary: 2.8 }`
  - `type Project = { slug: string; title: string; client: string; year: string; cover: string; images: string[]; description: string }` and `PROJECTS: Project[]` (4 items: forma-digital, nero-vision, one-step, 4th slug read from reference HTML `./work/...` links)
  - `type Post = { slug: string; title: string; date: string; cover: string; excerpt: string }` and `POSTS: Post[]` (4 items — titles/dates from reference HTML blog cards)
  - `SERVICES` (5 rows, numbered 001–005: Web Design, Social Media, Development, SEO Optimization, Marketing — order per reference), `STATS` (3 cards: $174M Value created, 92% Return client rate, projects-delivered card — copy from reference), `TESTIMONIALS` (3 quotes + authors), `PRICING` (2 plans), `NAV_ITEMS` (Home, Studio, Work, News, Contact)

- [ ] **Step 1: Write failing tests** — assert each constant deep-equals the spec value; assert `PROJECTS.length === 4`, `POSTS.length === 4`, `SERVICES.length === 5`, `STATS.length === 3`, every `cover` is an `images.unsplash.com` URL, no string in any data file contains "Mōno".
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** — extract copy via `grep -o` on `docs/reference/monod-home.html` (service rows under `data-framer-name="Services List"`, pricing under `id="pricing"`, testimonials under `data-framer-name="Testimonials"`, stats under `data-framer-name="Stats"`). Pick Unsplash IDs matching subjects: red-hat portrait, blue-bg portraits ×2, white horse, b/w male portrait, fashion/interior shots for project covers.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: motion constants + typed content data`

### Task 3: Shared primitives (smooth scroll, mask, curves, dots, labels)

**Files:**
- Create: `src/components/shared/smooth-scroll.tsx`, `scroll-mask.tsx`, `curve-divider.tsx`, `dot-row.tsx`, `section-label.tsx`
- Test: `tests/components/shared/*.test.tsx`

**Interfaces:**
- Produces:
  - `<SmoothScroll>` — mounts Lenis (`lerp` default) in a `useEffect` RAF loop; exports `useLenis()` context hook; no-ops under jsdom (no rAF loop → safe SSR/tests).
  - `<ScrollMask>{children}</ScrollMask>` — wrapper whose height is motion-linked: `useScroll({ target, offset: ['start end', 'start 0.2'] })` → `useTransform(progress, [0,1], [100,0])` on an `overflow-hidden` div (the ScrollHeightOverride behavior).
  - `<CurveDivider flip?: boolean tone: 'white' | 'black'>` — full-width SVG ellipse edge (curved section boundary).
  - `<DotRow count={n} />` — 8px dots, `gap` per reference.
  - `<SectionLabel text="(Who we are)" />` — 14px micro label.

- [ ] **Step 1: Failing tests** — SmoothScroll: renders children; after mount, `useLenis()` returns the instance (or null pre-mount); dispatching a `scroll` event on `window` while a small harness component consumes `useScroll()` inside the provider updates the consumer's scroll value (proves Lenis + framer-motion scroll-linked effects coexist under jsdom stubs). ScrollMask: renders child, style contains `overflow: hidden` and motion values wired (assert `useScroll` target ref attached). CurveDivider: renders svg with `preserveAspectRatio="none"`; DotRow: renders `count` divs; SectionLabel: renders text verbatim including parentheses.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** per signatures. Lenis import guarded (`if (typeof window !== 'undefined')`).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: shared primitives — lenis, scroll mask, curve divider, dots, labels`

### Task 4: Text components (StaggerText, StaggerHoverText)

**Files:**
- Create: `src/components/text/stagger-text.tsx`, `src/components/text/stagger-hover-text.tsx`
- Test: `tests/components/text/*.test.tsx`

**Interfaces:**
- Produces:
  - `<StaggerText text as ('h1'|'h2'|'p'|'span') split ('char'|'word') stagger x y trigger ('appear'|'inView') delay once reverse className>` — children = N motion spans (each `inline-block` inside `overflow-clip` wrapper); variants `hidden {opacity 0, x, y}` / `visible {opacity 1, x 0, y 0, transition {...transition, delay: i * stagger}}`; `inView` uses framer-motion `useInView`; `appear` starts visible after optional delay.
  - `<StaggerHoverText text as className>` — chars, on enter replays `hidden→visible` reversed direction, on leave forward; spring `STAGGER_HOVER_SPRING`, per-char y 30, stagger 0.02.

- [ ] **Step 1: Failing tests** — StaggerText `text="Fixed" split="char"` renders 4 spans; word split renders 2 wrappers for `"Brand Studio"`; hidden variant of span 2 contains `delay: 2 * stagger`. StaggerHoverText: mouseEnter then `animate` controls replay (assert framer-motion `useAnimation` start called — spy via render output state: first char span style contains `overflow: clip` wrapper).
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** per signatures; every span gets `willChange: transform, opacity`.
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: stagger text reveal + hover-roll text components`

### Task 5: Buttons (pill, underline)

**Files:**
- Create: `src/components/shared/pill-button.tsx`, `underline-button.tsx`
- Test: `tests/components/shared/buttons.test.tsx`

**Interfaces:**
- Produces: `<PillButton label href? variant ('dark'|'light') dataCursor? className onClick?>` — black/white pill radius 99px, label wrapped in StaggerHoverText, hover shadow + slight scale (HOVER_TWEEN), renders `next/link` when `href` internal. `<UnderlineButton label href?>` — text with animated underline width 0→100% on hover (HOVER_TWEEN).
- [ ] **Step 1: Failing test** — PillButton renders link `href="/contact"` with `data-cursor` attr passthrough; UnderlineButton renders span whose underline div has transition matching HOVER_TWEEN.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: pill + underline buttons with hover motion`

### Task 6: Custom cursor system

**Files:**
- Create: `src/components/cursor/cursor.tsx`
- Test: `tests/components/cursor/cursor.test.tsx`

**Interfaces:**
- Consumes: `CURSOR_SPRING`, `SLIDESHOW_SPRING`; cover images from `PROJECTS` + 5 extra Unsplash squares (9 total strip).
- Produces: `<Cursor />` mounted once in root layout — fixed overlay following pointer via `useMotionValue` + `useSpring(CURSOR_SPRING)` centered `translate(-50%,-50%)`. States: `circle` (1px full-viewport crosshair lines + 20px center box, `mix-blend-mode: difference`), `work` (9-image 70px strip, autoplay index advance every 1.5s with `animate` spring SLIDESHOW_SPRING, blend unset), `email` / `view-work` / `read-more` (blend unset, label pill). Activation: global `pointerover` listener reads closest `[data-cursor]` value; `pointerout` → circle. Hidden until first `pointermove`; not rendered when `matchMedia('(pointer: coarse)')` matches.

- [ ] **Step 1: Failing tests** — (a) renders nothing before pointermove; (b) after firing `pointermove` + `pointerover` on element `[data-cursor="email"]`, output contains label "Email"; (c) `data-cursor="work"` renders 9 strip images; (d) with stubbed coarse pointer, renders null.
- [ ] **Step 2: Run** → FAIL.
- [ ] **Step 3: Implement** — one client component; `document.addEventListener` in effect; SSR output deterministic (initial state `circle`, index 0).
- [ ] **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: custom cursor — difference crosshair + work strip + label states`

### Task 7: Navigation (top nav, mobile menu, floating nav)

**Files:**
- Create: `src/components/nav/top-nav.tsx`, `mobile-menu.tsx`, `floating-nav.tsx`
- Test: `tests/components/nav/*.test.tsx`

**Interfaces:**
- Consumes: `NAV_ITEMS`, `NAV_SPRING`, StaggerHoverText, PillButton.
- Produces:
  - `<TopNav>` — fixed top bar: "Fixed™" wordmark left, 5 center links (StaggerHoverText), hamburger right (2 lines → animated X, HOVER_TWEEN); toggles `<MobileMenu>` overlay (full-screen dark, big stagger links, close on route change).
  - `<FloatingNav>` — fixed bottom-center glass pill (backdrop-blur, white-alpha bg): Home / Studio / orb-logo+Fixed™ / News / Contact; logic `useSmartFloatingNav()`: IntersectionObserver on `#hero` (threshold 0.1) + scroll direction listener → animate `y 120→0, opacity 0→1` spring NAV_SPRING when scrolling up outside hero; hidden otherwise (y 120, opacity 0).

- [ ] **Step 1: Failing tests** — TopNav renders 5 nav items + brand. FloatingNav: export `useSmartFloatingNav` — unit-test the hook via a harness: simulate IO callback `isIntersecting false` + two scroll events (up then down) → returned `animate` object equals `{ y: 0, opacity: 1 }` then `{ y: 120, opacity: 0 }`; transition deep-equals NAV_SPRING.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: top nav, mobile menu, floating glass nav with scroll-up reveal`

### Task 8: Hero + landing skeleton

**Files:**
- Create: `src/components/home/hero.tsx`, `src/components/home/scroll-down-pill.tsx`
- Modify: `src/app/page.tsx`, `src/app/layout.tsx` (mount SmoothScroll + Cursor + TopNav + FloatingNav + Footer placeholder)
- Test: `tests/components/home/hero.test.tsx`, `tests/app/page.test.tsx`

**Interfaces:**
- Consumes: `APPEAR_SPRING`, `HERO_APPEAR_DELAYS`, StaggerText, PillButton, DotRow.
- Produces: `<Hero>` — structure per reference: 100dvh hero wrapper (white, giant "Fixed™ Studio" lockup h1: desktop 176px/−8px/600/line-height 149.6px, phone 75px; appear delay 2.2s) + 1800px spacer with `#hero-scroll` trigger + shrinking white card (services mini-list, intro paragraph "No cookie cutter sites…", "Let's talk" pill, DotRow 4, "© 2026 Fixed™ Studio") over 4-image collage; `<ScrollDownPill>` fixed bottom-center with underline animation. Landing `page.tsx` renders section placeholders `Hero → Work → WhoWeAre → Vision → Services → Showreel → Pricing → Testimonials → Stats → Blog → ContactSection` (stubs with `data-framer-name`-like ids for later tasks); `<section id="hero">` exists.

- [ ] **Step 1: Failing tests** — hero h1 computed font-size style object `176px` desktop class + phone variant `75px` (assert via className presence `text-[176px]` / `tablet:`/`desktop:` prefixed classes per Tailwind order — assert class strings); page renders `#hero` and all 11 section wrappers in order.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: hero wordmark + collage reveal + landing skeleton`

### Task 9: Work section + Who we are

**Files:**
- Create: `src/components/home/work-section.tsx`, `src/components/home/who-we-are.tsx`
- Test: `tests/components/home/work-section.test.tsx`, `who-we-are.test.tsx`

**Interfaces:**
- Consumes: `PROJECTS`, StaggerText, PillButton, Cursor targets (`data-cursor="work"`).
- Produces: `<WorkSection>` — label `(Portfolio 26©)`, giant "Work" + superscript (4), rows: each row = full image card (radius 7px) + title/client/year meta, wrapped in `next/link` to `/work/[slug]` with `data-cursor="work"`; client-logo strip above (4 white cards, gray blur-dot logo placeholders); "View all work" pill. `<WhoWeAre>` — label + "Fixed™" micro-brand + heading "We shape brands with focus, intention, and impact." (StaggerText inView) + DotRow 3 + two cards: dark noise card `(Team of experts)`, gray card `(Live collaboration)` with static chat UI ("Today 17:01", message bubbles, avatar group).

- [ ] **Step 1: Failing tests** — WorkSection renders 4 `data-cursor="work"` links with correct hrefs `/work/forma-digital` etc; heading contains "Work"; WhoWeAre renders both card labels + heading text split into >1 span (stagger active).
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: work rows with cursor targets + who-we-are cards`

### Task 10: Vision + Services

**Files:**
- Create: `src/components/home/vision.tsx`, `src/components/home/services.tsx`
- Test: `tests/components/home/vision.test.tsx`, `services.test.tsx`

**Interfaces:**
- Consumes: ScrollMask, CurveDivider, SectionLabel, motion scroll transforms.
- Produces: `<Vision>` — dark `#1b1b1b` full-bleed, label `(Our Vision)`, "(Scroll for more)" footer hint, two full-viewport images (red-hat portrait, second image) whose opacity/scale are scroll-linked (trigger ids `vision-img-1`, `vision-img-2`, `vision-img-opacity`, `vision-text` implemented as elements with those ids) + vision text block scroll-fading in. `<Services>` — label `(Services)`, "Get Started" pill, 5 giant rows `Web Design / Social Media / Development / SEO Optimization / Marketing` each with `(00n)` number, base `#d3d3d3`-gray text turning `#141414` via scroll progress per row (each row has id `service-001…005`, plus `#service-end` marker), row link hover color `rgb(0,153,255)`.

- [ ] **Step 1: Failing tests** — Vision contains ids `vision-img-1`, `vision-img-2`, `vision-img-opacity`, `vision-text`; Services renders ids `service-001`…`service-005` + `service-end`, 5 rows with exact copy, and gray/black color classes per scroll mapping (assert class tokens + motion transform wiring presence).
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: vision scroll reveal + services numbered highlight rows`

### Task 11: Showreel + Pricing

**Files:**
- Create: `src/components/home/showreel.tsx`, `src/components/home/pricing.tsx`
- Create: `public/videos/showreel.mp4` (download step)
- Test: `tests/components/home/showreel.test.tsx`, `pricing.test.tsx`

**Interfaces:**
- Produces: `<Showreel>` — dark section, "Showreel 26©" title (id `showreel-text`, scroll fade-out), video wrapper (id `video-scale`) scaling from ~60% to full-bleed via scroll transform, `<video id="video-play-trigger">` muted/loop/playsInline, plays when in view (framer-motion `useInView`), 1px grid overlay lines. `<Pricing>` — 2 plan cards, copy extracted verbatim from reference HTML (`id="pricing"`), desktop-only-ish responsive grid (hidden on phone per reference `hidden-9lobmb`).

- [ ] **Step 1: Download showreel clip** — pick a muted ~15s+ 1080p stock clip (mixkit/pixabay free), save to `public/videos/showreel.mp4`; if a chosen URL 404s, pick another (do not loop guesses beyond one retry set).
- [ ] **Step 2: Failing tests** — Showreel renders ids `video-scale`, `showreel-text`, `video-play`; video element has `muted`, `loop`, `playsInline`; Pricing renders 2 cards and is wrapped in a phone-hidden class (`hidden tablet:grid` style).
- [ ] **Step 3: Run** → FAIL. **Step 4: Implement.** **Step 5: Run** → PASS.
- [ ] **Step 6: Commit** `feat: showreel scale-up video + pricing cards`

### Task 12: Testimonials + Stats (flip cards)

**Files:**
- Create: `src/components/home/testimonials.tsx`, `src/components/home/stats.tsx`, `src/components/home/flip-card.tsx`
- Test: `tests/components/home/testimonials.test.tsx`, `stats.test.tsx`

**Interfaces:**
- Consumes: `TESTIMONIALS`, `STATS`, `FLIP_TWEEN`.
- Produces: `<Testimonials>` — 3 columns full-bleed: photo | white quote card (quote, author, role, avatars) | photo, quote card swaps testimonials on interval/scroll. `<FlipCard front back>` — framer-motion flip: container `perspective 1000`, front/back `backfaceVisibility hidden`, back pre-rotated 180°, `animate={{ rotateY: flipped ? -180 : 0 }}` transition FLIP_TWEEN; trigger auto (interval prop, default 3000ms) + hover. `<Stats>` — heading "Fixed™ stands behind the data." + intro + "Let's talk" pill + 3 staggered FlipCards each with `(label)` corner tag + progress dots (active dot index = flip parity).

- [ ] **Step 1: Failing tests** — FlipCard: renders front text; `act(() => vi.advanceTimersByTime(3000))` flips (front unmounts from view → back visible, dot index 1); deterministic SSR (render twice → same HTML). Testimonials renders 3 quotes + author names from data.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: testimonials + auto-flip stat cards with progress dots`

### Task 13: Blog + Contact + Footer

**Files:**
- Create: `src/components/home/blog-card.tsx`, `blog-section.tsx`, `contact-section.tsx`, `src/components/footer.tsx`
- Test: `tests/components/home/blog.test.tsx`, `contact-footer.test.tsx`

**Interfaces:**
- Consumes: `POSTS`, `APPEAR_SPRING` (blog arrow), StaggerText, PillButton.
- Produces: `<BlogCard post>` — white gradient card radius 7px, cover img (aspect 1.3043), 50×40 icon wrapper top-right `backdrop-blur(20px)` with two 16px arrow icons that swap positions on hover (spring APPEAR_SPRING), date (opacity .5, long format) + title. `<BlogSection>` — label `(Blog)`, "Smart insights." heading, "See all" pill, 4 cards. `<ContactSection>` — glass form card over photo bg: inputs Name/E-mail/Message, "Project Inquiry"/"General Inquiry" pills, "Contact Us" submit (static — `onSubmit` preventDefault only), Terms/Privacy line. `<Footer>` — dark, curved top edge, "Let's Collaborate" pill, "Fixed™" wordmark, `(Newsletter)` label + email input + Subscribe button (static), "● No noise. Just curated updates.", legal row `© 2026 Fixed™ Studio`.

- [ ] **Step 1: Failing tests** — BlogCard has 2 arrow icons; hover toggles position classes (assert icon wrapper classes swap on `mouseEnter`); Footer contains `© 2026 Fixed™ Studio` and no "Mōno"; ContactSection submit does not navigate (fires preventDefault).
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: blog cards with arrow-swap hover, contact form, footer`

### Task 14: Landing assembly + scroll choreography

**Files:**
- Modify: `src/app/page.tsx`, `src/components/home/hero.tsx` (card-shrink reveal wiring)
- Test: `tests/app/landing.test.tsx`

**Interfaces:**
- Consumes: every home component (real, not stubs), ScrollMask, CurveDivider.
- Produces: full landing in exact order Hero → Work → WhoWeAre → Vision → Services → Showreel → Pricing → Testimonials → Stats → Blog → ContactSection → Footer; hero card scale/clip wired to the 2700px runway scroll (`#hero-spacer` → `#hero-scroll`); ScrollMask wrappers + CurveDividers between sections per reference; alternating white/gray/dark backgrounds.

- [ ] **Step 1: Failing test** — page renders all section names in order (query by test ids); `#hero-spacer`/`#hero-scroll` exist; dark sections (Vision, Showreel, Stats, Footer) have dark bg class.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement** (replace stubs; wire transforms). **Step 4: Run** → PASS (full suite).
- [ ] **Step 5: Commit** `feat: assemble landing with scroll choreography`

### Task 15: Inner pages (studio, work index, work detail, news, contact)

**Files:**
- Create: `src/app/studio/page.tsx`, `src/app/work/page.tsx`, `src/app/work/[slug]/page.tsx`, `src/app/news/page.tsx`, `src/app/contact/page.tsx`
- Test: `tests/app/pages.test.tsx`

**Interfaces:**
- Consumes: StaggerText (hero headings), CurveDivider, PROJECTS/POSTS, generateStaticParams for slugs.
- Produces: `/studio` — stagger hero heading + full-bleed b/w portrait + content blocks (copy from reference studio page structure). `/work` — index heading + 4 full-width project rows. `/work/[slug]` — per-char opacity-reveal title (scroll-linked char color/opacity), curved divider into hero cover image, body paragraphs + facts, "Related Works" (other 3 projects). `/news` — "Smart insights." grid of 4 posts. `/contact` — heading + ContactSection. Each page exports `metadata` with unique title `Fixed™ — <Page>`.

- [ ] **Step 1: Failing tests** — each route renders (via direct component render + `generateStaticParams` for work detail returns 4 slugs); work detail title renders per-char spans; every page's metadata title starts with "Fixed™ —".
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement.** **Step 4: Run** → PASS.
- [ ] **Step 5: Commit** `feat: studio, work index, work detail, news, contact pages`

### Task 16: Responsive variants + final gates

**Files:**
- Modify: components flagged during review (tablet/phone classes per reference breakpoints)
- Create: `public/favicon.ico` + orb logo asset
- Test: `tests/responsive.test.tsx`

**Interfaces:**
- Consumes: everything.
- Produces: phone/tablet behavior matching reference: nav collapses to logo+hamburger ≤809px; hero wordmark 75px phone; floating nav variant classes; work rows stack; stats cards full-width; blog grid 1-col phone / 2-col tablet / 4-col desktop; pricing hidden on phone; footer stacks.

- [ ] **Step 1: Failing tests** — render key components; assert responsive class tokens (`tablet:`/`desktop:` prefixes) exist on nav, hero h1, blog grid, pricing wrapper, footer columns.
- [ ] **Step 2: Run** → FAIL. **Step 3: Implement responsive fixes.** **Step 4: Run full suite** `npx vitest run` → PASS.
- [ ] **Step 5: Build gate** — ensure no dev server running, then `npm run build` → exit 0, no type errors.
- [ ] **Step 6: Commit** `feat: responsive variants + final build gate`
