# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

- **Dev server:** `npm run dev` (starts on port 3000)
- **Build:** `npm run build`
- **Lint:** `npm run lint` (ESLint 9 flat config with next/core-web-vitals + next/typescript)
- **Start prod:** `npm run start`

No test framework is configured.

## Next.js Version Warning

This project uses **Next.js 16.2.6** with **React 19** and the **React Compiler** enabled (`reactCompiler: true` in next.config.ts). APIs and conventions may differ from training data. When in doubt, read the relevant guide in `node_modules/next/dist/docs/` before writing code.

## Architecture

Single-page portfolio site using the Next.js App Router. One route (`/`) renders a `Portfolio` client component that composes all sections.

**Rendering strategy:** `app/page.tsx` is a server component that imports `app/components/Portfolio.tsx` — a `"use client"` boundary. All section components below it are client components (they use hooks, event handlers, IntersectionObserver, requestAnimationFrame).

**Key shared components:**
- `Reveal.tsx` — scroll-triggered reveal animations via `useReveal` hook (IntersectionObserver) and `<Reveal>` wrapper component. Used by every section.
- `Section.tsx` — layout wrapper (`<Section>`) and label component (`<SectionLabel>`) used by About, Experience, Projects, Contact.

**Styling approach:** CSS custom properties defined in `app/globals.css` for the design system (colors: `--sand`, `--cocoa`, `--espresso`, `--terracotta`, `--gold`, `--cream`, `--charcoal`; fonts: `--serif`, `--sans`; layout: `--max-w`). Components use inline styles matching the original design spec. Tailwind v4 is available via `@import "tailwindcss"` but most styling is done through CSS custom properties and inline styles. Animation keyframes (`morphBlob`, `marquee`, `bounceDown`, etc.) and reusable CSS classes (`.reveal`, `.nav-bar`, `.filter-pill`, `.btn-primary`, `.social-circle`, `.form-field`, `.back-to-top`, `.grain-wrap`, `.tag`) are in globals.css.

**Fonts:** DM Serif Display and Outfit loaded via `next/font/google` in `app/layout.tsx`, exposed as CSS variables `--font-dm-serif` and `--font-outfit`.

**PostCSS:** Tailwind v4 via `@tailwindcss/postcss` plugin in `postcss.config.mjs`.

**Path aliases:** `@/*` maps to project root (configured in tsconfig.json).
