<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

# Project Map

```
my-app/
├── src/
│   ├── app/
│   │   ├── globals.css          # Tailwind v4 + @theme tokens + 3 keyframes
│   │   ├── layout.tsx           # bodoniModa + Manrope fonts, CDN preconnect
│   │   └── page.tsx             # 14 sections, static (3) + dynamic (11) imports
│   ├── components/
│   │   ├── PageAnimations.tsx   # Client component, mounts useScrollAnimations
│   │   ├── sections/            # 14 section components
│   │   │   ├── Hero.tsx         # 406 lines, static, no "use client"
│   │   │   ├── Capabilities.tsx # "use client", RAF hover mask
│   │   │   ├── ...              # All others are server components (no "use client")
│   │   └── shared/
│   │       └── FilmGrain.tsx    # Fixed SVG noise overlay
│   └── hooks/
│       ├── useScrollAnimations.ts  # Orchestrator, imports 15 modules
│       └── animations/             # Per-section animation modules
│           ├── shared.ts           # $ helper, KillFn
│           ├── hero.ts             # Scrubbed timeline
│           ├── selectedWork.ts     # Scroll reveal + marquee
│           ├── ...                 # One per section + refresh.ts
├── public/                    # Empty (images served from CDN)
├── package.json               # GSAP 3.15, Next 16.2.10, React 19.2.4
├── next.config.ts             # reactCompiler: true
└── tsconfig.json              # strict, paths @/*
```

# Critical Conventions

## GSAP + ScrollTrigger
- All plugins registered once in `useScrollAnimations.ts`
- Each `ScrollTrigger.create()` is pushed to `killRefs[]` for cleanup
- `ScrollTrigger.refresh()` called at 0ms, 500ms, 1500ms, 3000ms + after fonts/images load
- All scroll-driven animations use `scrub: true` or `scrub: <number>` (never duration-based timelines for scroll)
- Manual RAF in Capabilities hover mask — do NOT replace with GSAP ticker unless feature requires it

## Dynamic Imports
- Sections after Philosophy (Process through Footer) use `next/dynamic` with `ssr: true`
- HTML is always server-rendered (elements exist for GSAP targeting)
- Component JS bundles are lazy-loaded
- Do NOT change to `ssr: false` — GSAP needs elements in DOM at mount

## Section Components
- All sections are server components EXCEPT `Capabilities.tsx` (has mouse RAF hover)
- Section IDs match animation module names (e.g., `#heroWrap` → `animations/hero.ts`)
- `data-screen-label` attribute on each section for potential screen-reader nav

## Image Strategy
- 23 images from 4 sources: jsDelivr (18), Supabase (1), Unsplash (4), inline SVG (1)
- Images are NOT downloaded to `/public` — served from CDNs
- If downloading, place in `/public/images/` and update all `src`/`backgroundImage` references

## Tailwind v4
- Uses `@import "tailwindcss"` (no config file)
- Theme tokens defined in `globals.css` `@theme` block: `--color-cream`, `--color-charcoal`, etc.
- No `tailwind.config.ts` — migration from v3 patterns is deliberate

## React Compiler
- Enabled via `reactCompiler: true` in `next.config.ts`
- Code must be compatible with React 19 strict mode and compiler optimizations
- Avoid patterns that violate rules of hooks or have unstable dependencies

## Performance Rules
- No `"use client"` on sections unless required (only Capabilities)
- GSAP timelines use `defaults: { ease: "none" }` for scroll scrub compatibility
- Use `gsap.quickTo` and `gsap.quickSetter` instead of inline GSAP tweens for high-frequency events (mouse move)
- Avoid layout thrashing: batch DOM reads before writes in pinned sections (ImageReveal, Frames, Puzzle)

## Adding a New Section
1. Create component in `src/components/sections/`
2. Add animation module in `src/hooks/animations/`
3. Import and call `setupNewSection(killRefs)` in `useScrollAnimations.ts`
4. Add to `page.tsx` — static if above fold, dynamic if below
