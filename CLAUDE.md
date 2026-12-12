# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

A one-page developer portfolio styled as a freight dispatch load board: each project is a "load". Next.js 16 App Router, React 19, TypeScript, Tailwind 4, to be deployed on Vercel.

`app/page.tsx` shows the load board with its filters under a temporary heading; Phase 5 adds the header, hero and other sections around it. The design, copy, data model and build phases are all in `PLAN.md`; read the relevant section before building anything, and check its phase checkboxes for progress.

## Commands

```bash
npm run dev          # dev server on http://localhost:3000
npm run build        # production build, includes type checking
npm run lint         # ESLint on the whole repo; one file: npx eslint app/page.tsx
npx next typegen && npx tsc --noEmit   # type check without a build
```

`next typegen` generates the global route types (`LayoutProps<"/">`, `PageProps<"/loads/[slug]">`), so `tsc` can fail without it on a fresh clone. There is no test runner.

## Reading PLAN.md

- Where the plan describes the board twice, the "DAT layout" table under Styling wins over the earlier "Load board layout and components" section (columns, filters, page structure). The final page order is under "Template sections".
- Some steps tell you to ask the user first, such as whether Capabilities and Equipment show skills or projects. Items marked "(assumed)" and the "Assumptions and open questions" list are unconfirmed.
- The "Dobar Komšija demo mode" tasks belong to a different repo. Don't do them here.
- `references/` holds design screenshots that may show real customer data. It is in `.gitignore`; keep it there.

## Planned architecture

- All project content lives in one typed file, `src/data/loads.ts`; there is no database. The board, the filters and the `/loads/[slug]` pages (through `generateStaticParams`) all read from it, so adding a project means adding one object.
- Filtering happens on the client. `FilterProvider` holds one `Filters` object (`src/lib/filters.ts`) around the whole page. The quick filters, tabs, Refine checkboxes and later the Equipment tiles all read and set it through `useFilters()`, so they always agree. Options come from `loads.ts`.
- Loads render as a real `<table>` on desktop and as cards under 768 px. Both are in the HTML and CSS shows one. The Refine sidebar shows from 1280 px; below that it is a bottom sheet.
- `sr-only` texts inside a sideways-scrolling box need `relative` on that box, or the whole page scrolls sideways.
- Default board order: featured, then delivered before in transit, then newest delivery date. The table groups that list into one band per status, and the band with the first load comes first.
- Contact starts as a plain email link. Don't add a form service without asking.

## Phase workflow

- Phase order: 1, 2, 3, 4, 5, 5b (under Styling in the plan), 6, 7, 8. Do only the phase asked for, one per session; in 5b, one task per session.
- At the end of every phase, check the work against `PLAN.md`, tick the phase off there, and list any manual steps the user needs to do before the next phase.

## Design rules

**Colours** (Tailwind theme tokens, no dark mode in version 1)

| Colour | Hex | Use |
| --- | --- | --- |
| White / page grey / border | `#FFFFFF` / `#F3F5F7` / `#E2E6EA` | Panels / page background / thin borders |
| DAT blue | `#12B5E5` | Icons, borders, route lines, active filters, In transit badge; links on navy bands |
| Dark blue | `#00728F` | Links on light backgrounds, buttons with white text; not on navy |
| Navy | `#0F2A44` | Headings and the one or two dark bands |
| Charcoal | `#3D4448` | Active tab, selected rows, Refine sidebar |
| Green | `#84C62B` | Counts and Delivered only |
| Orange | `#EA6C13` | Featured hearts, At pickup |
| Grey | `#CBD2D9` | Planned |

DAT blue, green, orange and grey are too light for text on white. Use them as backgrounds with navy text on top.

**Fonts:** Manrope for headings and body; Geist Mono for load IDs, status, tags and table headers.

**Look:** trucking gives the structure and words, software and AI give the details. Dense where it shows data, calm elsewhere. The signature motif is one route line that starts as a road with lane dashes and ends as a circuit trace with nodes.

**Copy:** keep the dispatch joke light; every load must say plainly what the project does. Use the copy in the plan.

**Icons:** draw each one as an inline SVG React component in `src/components/icons/`: 24 × 24 grid, 1.5 px stroke, round caps and joins, no fills, `currentColor`. No icon library, no brand logos in colour.

**Interaction**
- Only sections with graphics or icons move: icons draw themselves, turn DAT blue and shift 2 to 4 px on hover. Rows, links and buttons only change colour.
- Animations last 150 to 300 ms with ease-out. The only loop is the pulsing In transit dot, and at most one moving graphic is in view at a time.
- Use CSS transitions, plus the Motion library for React where CSS isn't enough (assumed in the plan, not installed yet).
- With `prefers-reduced-motion`, nothing draws or moves; only colours change.

**Mobile and accessibility:** tap targets at least 44 px high. Status is always a word, never colour alone. Images go through `next/image`, screenshots under 300 KB. Target Lighthouse 90+ on mobile.

**References:** when styling, look at the screenshots in `references/` and follow the "Take from it" column in the plan. Take layout ideas only: no DAT logo, name or exact colours, no pixel-for-pixel copying, and no code, images, text or icons from the paid themes. No stock truck photos or clip-art.

## Configuration that affects how you write code

- **Folders:** the router is the root `app/` folder, while the plan puts data and components under `src/`. Don't create `src/app`: Next.js ignores it while a root `app/` exists.
- **Import alias:** `@/*` maps to the repo root, so it is `@/src/data/loads`, not `@/data/loads`.
- **Tailwind:** it runs through the `@tailwindcss/turbopack` loader in `next.config.ts`, with no PostCSS config, so styles depend on Turbopack. There is no `tailwind.config`; theme tokens go in `@theme` in `app/globals.css`: `page`, `line` (borders), `blue` (DAT blue), `dark-blue`, `navy`, `charcoal`, `green`, `orange`, `grey`.
- **Cache Components (`cacheComponents: true`):**
  - Reading the current time during render needs a `<Suspense>` boundary above the component, or has to move into an effect. This applies to the Belgrade clock. The board's Age column gets its date from a `"use cache"` function instead (`getToday` in `app/page.tsx`), which keeps the page static.
  - `dynamicParams` and `runtime` route exports are not available. `generateStaticParams` must return at least one entry, and unknown slugs need `notFound()` in the page.
  - Routes stay mounted but hidden after client navigation, so component state (filters, open sheets) survives going to a detail page and back.
