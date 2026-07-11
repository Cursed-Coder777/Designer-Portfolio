# Designer Portfolio

An immersive, scroll-driven portfolio website for a creative direction studio. Built with Next.js 16, GSAP 3 + ScrollTrigger, and Tailwind CSS v4.

## Stack

| Layer | Tech |
|---|---|
| Framework | Next.js 16.2.10 (Turbopack) |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 + CSS custom properties |
| Animation | GSAP 3.15.0 – ScrollTrigger, timelines, scrub |
| Fonts | Bodoni Moda (serif) + Manrope (sans) via `next/font` |
| Package Manager | pnpm |
| React Compiler | Enabled (`reactCompiler: true`) |

## Sections (14 total)

| # | Section | File | Key Interaction |
|---|---|---|---|
| 1 | **Hero** | `Hero.tsx` | Scrubbed timeline (~100s): hole expands, hand emerges, portal transition |
| 2 | **Selected Work** | `SelectedWork.tsx` | Scroll-reveal rows + hover marquees with edge-direction animation |
| 3 | **Philosophy** | `Philosophy.tsx` | 4 phrases fade-in from opacity 0.06 on scroll |
| 4 | **Process** | `Process.tsx` | 5 sticky cards reveal sequentially |
| 5 | **Capabilities** | `Capabilities.tsx` | Lines reveal on scroll + per-line glass-lens hover mask (RAF-animated radial gradient) |
| 6 | **Image Reveal** | `ImageReveal.tsx` | Pinned section: torn hole scales from 0.34× to 6.4× via mask-position math |
| 7 | **Manifesto** | `Manifesto.tsx` | Words split into spans, pile into bottom rows with bounce on scroll-enter, reset on scroll-back |
| 8 | **Recognition** | `Recognition.tsx` | 4 counters animate from 0 to target on scroll scrub |
| 9 | **Studio** | `Studio.tsx` | 2-column parallax (data-speed), auto-scrolling marquee, 6 figures with clip-path reveal + hover zoom |
| 10 | **Frames** | `Frames.tsx` | Pinned book: 4 leaves flip via `rotationY` driven by scroll progress |
| 11 | **Testimonials** | `Testimonials.tsx` | 6 cards tilt from `data-rot` to 0° on scroll, orange/dark/light variants |
| 12 | **Voices** | `Voices.tsx` | 2 marquees (opposite directions) with velocity-driven skew + 3D word flip quote |
| 13 | **Puzzle** | `Puzzle.tsx` | Pinned: 12 puzzle pieces (4×3 grid) scatter and assemble via scroll progress |
| 14 | **Footer** | `Footer.tsx` | Magnetic per-letter hover on "Let's talk" link |

## Architecture

### Component Tree

```
app/layout.tsx          ← fonts, CDN preconnects, global CSS
app/page.tsx            ← composition, static imports for above-fold, dynamic for below-fold
├── Hero                (static import)
├── SelectedWork        (static import)
├── Philosophy          (static import)
├── Process             (dynamic)
├── Capabilities        (dynamic)
├── ImageReveal         (dynamic)
├── Manifesto           (dynamic)
├── Recognition         (dynamic)
├── Studio              (dynamic)
├── Frames              (dynamic)
├── Testimonials        (dynamic)
├── Voices              (dynamic)
├── Puzzle              (dynamic)
├── Footer              (dynamic)
├── FilmGrain           (inline SVG noise overlay)
└── PageAnimations      (runs all GSAP/ScrollTrigger setup once)
```

### Animation Architecture

Animations are extracted from the monolithic hook into per-section modules:

```
hooks/
  useScrollAnimations.ts     ← orchestrator, imports & calls all setup* functions
  animations/
    shared.ts                ← `$(id)` helper, `KillFn` type
    hero.ts                  ← scrubbed timeline (~40 tweens)
    selectedWork.ts          ← scroll reveal + marquee hover
    footer.ts                ← magnetic per-letter interaction
    philosophy.ts            ← phrase fade-in
    process.ts               ← card reveal
    capabilities.ts          ← line reveal + glass lens mask
    imageReveal.ts           ← torn hole mask-position math
    manifesto.ts             ← word split + pile layout
    recognition.ts           ← counter scrub
    studio.ts                ← parallax columns + marquee + figure reveals
    frames.ts                ← book flip rotationY
    testimonials.ts          ← card tilt
    voices.ts                ← velocity-skew marquees + 3D word flip
    puzzle.ts                ← puzzle scatter/assemble
    refresh.ts               ← multi-stage ScrollTrigger.refresh timing
```

### Optimizations

- **Dynamic imports**: 11 below-fold sections use `next/dynamic` (ssr: true) — HTML in DOM, component JS lazy-loaded
- **CDN preconnect**: jsDelivr origin preconnected in `<head>`
- **Modular animations**: 15 separate animation modules instead of one 1003-line hook
- **ScrollTrigger refresh**: Staggered `refresh()` calls after font load, image decode, and window load for pixel-perfect pinning

## Assets

**23 images** across 4 sources (zero videos):

- **jsDelivr CDN** (18): textures, hero images, studio photos, frames, testimonials avatars, puzzle image
- **Supabase Storage** (1): studio FIG. 02 material tests
- **Unsplash** (4): SelectedWork marquee thumbnails
- **Inline SVG** (1): FilmGrain noise overlay

## Getting Started

```bash
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export, zero TypeScript errors
pnpm lint       # ESLint
```

## Build Output

```
Route (app)
┌ ○ /
└ ○ /_not-found
```

All routes prerendered as static content.
