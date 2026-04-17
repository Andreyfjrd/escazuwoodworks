# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run lint     # ESLint
npm start        # Serve production build
```

No test framework is configured.

## Architecture

Single-page Next.js 16 marketing website for a Costa Rica custom woodwork business. All content lives on one page (`app/page.tsx`) composed of sequential section components. Navigation uses anchor links (`#services`, `#projects`, etc.).

**Key layers:**
- `app/` — Next.js App Router: `layout.tsx` (fonts, metadata, analytics), `page.tsx` (section composition), `globals.css` (design tokens, animations)
- `components/` — Feature section components (`hero-section.tsx`, `services-section.tsx`, etc.) plus `components/ui/` (40+ shadcn/ui primitives)
- `hooks/` — `use-mobile.ts` (768px breakpoint), `use-toast.ts`
- `lib/utils.ts` — `cn()` classname merger (tailwind-merge + clsx)

**Design system:** Tailwind CSS v4 with OKLCH color variables defined inline in `globals.css` via `@theme`. No separate `tailwind.config.*` file. Custom animations (`fade-up`, `scale-in`, `fade-in`) with delay utilities also live in `globals.css`.

**Scroll animations:** Sections use `IntersectionObserver` to set an `isVisible` boolean, then apply CSS transition classes. Pattern is repeated across all section components.

**Component pattern:** Most page sections are `"use client"` components. shadcn/ui components in `components/ui/` follow the `class-variance-authority` variant pattern.

**No backend:** Contact form logs to console only — no API routes, no database. Images use Next.js `<Image>` with `unoptimized: true` in `next.config.mjs`.

**Path alias:** `@/*` maps to the project root (configured in `tsconfig.json`).
