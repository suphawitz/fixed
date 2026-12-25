# Fixed™ — Design Studio Website

> Multi-page creative agency and web design studio site (`Fixed™ Studio`) built with Next.js 15 (App Router), Tailwind CSS v4, Framer Motion, and Lenis smooth scroll, featuring curved section transitions (`MaskedCurve`), sticky work showcases, interactive flip-card metrics, and a custom cursor.

![Desktop Full-Page Preview](./docs/preview-desktop.png)

## Page Structure (Hero → Footer)

- **Navigation (`TopNav`, `FloatingNav`, `MobileMenu`):** Top studio header (`Home`, `Studio`, `Work`, `News`, `Contact`) plus a floating bottom navigation bar and custom cursor (`Cursor`).
- **Hero (`Hero`):** `Fixed™ Studio` display header over a 4-panel studio showcase collage with capability summary (`Web Design`, `Social Media`, `Marketing`, `Development`, `SEO Optimization`).
- **Work (`WorkSection`):** Client strip (*LogoIspum®*, *Circle®*, *Radius®*, *Light Studio®*) and sticky two-column case study showcase (*Forma Digital*, *Nero Vision*, *One Step*, *Bold Moves*).
- **Who We Are & Vision (`WhoWeAre`, `Vision`):** Editorial studio positioning (*"We shape brands with focus, intention, and impact."*) transitioning through full-bleed dark visual panels.
- **Services & Showreel (`Services`, `Showreel`):** Interactive service list (`001`–`005`: *Web Design*, *Social Media*, *Development*, *Brand Identity*, *Marketing*) and full-bleed `Showreel 26©` section.
- **Pricing & FAQ (`Pricing`):** Two-tier project plans (*Starter* `$2,000` / 1–2 weeks, *Growth* `$4,000` / 2–3 weeks) paired with an expandable agency FAQ accordion.
- **Testimonials & Data Stats (`Testimonials`, `Stats`):** Client quote slider alongside dark interactive flip-cards (`$174M` value created, `92%` return client rate, `+320` projects delivered, `88%` client retention).
- **Smart Insights & Contact (`BlogSection`, `ContactSection`):** 4-column editorial insights grid followed by a glassmorphic inquiry card over studio imagery.
- **Footer (`Footer`):** Brand summary, newsletter subscription form, and primary route links.

## Tech Stack

- **Framework:** Next.js 15 (App Router) + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 (`@tailwindcss/postcss`), Google Fonts (`Inter`)
- **Motion & Scroll:** Framer Motion (`framer-motion` 12), Lenis smooth scroll
- **Testing:** Vitest + Testing Library (`jsdom`)

## Routes

- `/` — Main studio landing page
- `/studio` — Studio overview & capabilities
- `/work` — Case study archive & project details
- `/news` — Editorial insights / blog posts
- `/contact` — Studio contact page

## Quick Start

```bash
npm install
npm run dev      # Start dev server at http://localhost:3000
npm run build    # Production build
npm run start    # Serve production build
npm test         # Run Vitest suite
```
