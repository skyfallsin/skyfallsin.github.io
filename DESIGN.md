# Design System — PRADEEP.md

## Product Context
- **What this is:** Personal technical blog and portfolio for a hacker/founder
- **Who it's for:** Engineers, hackers, builders — people who read code and ship products
- **Space/industry:** Personal tech blog, YC founder portfolio
- **Project type:** Static site (Jekyll), editorial + portfolio hybrid

## Aesthetic Direction
- **Direction:** Crunchy index — one sans family, set dense, bold and hard-edged
- **Decoration level:** Minimal — heavy condensed type and two weights of rule do all the work; no textures, grids, glows, or shadows
- **Mood:** Compact and loud in the headings, plain in the body. No italics in display type.
- **Identity elements:** Left rail with the lowercase condensed `pradeep` masthead and a muted `.md` suffix, thick rules above index sections and under post titles, hairlines between rows, square corners, dates in a left column

## Typography
- **Family:** Archivo variable (width 62–125%, weight 100–900) for everything except code
- **Display:** Archivo condensed (62–76% width), weight 700–900, upright — masthead, post titles, section headings, post list titles, project names, `h2`/`h3` inside posts, blockquotes
- **Body:** Archivo 400 at normal width — paragraphs, descriptions; navigation at 600
- **Labels:** Archivo 600 — dates, `Contents`, `TL;DR`, `built with`, table headers; never smaller than 0.8125rem
- **Code:** JetBrains Mono 400 — inline code and code blocks
- **Loading:** Archivo self-hosted WOFF2 (latin and latin-ext, upright and italic) with the latin upright file preloaded; JetBrains Mono through Google Fonts; `font-display: swap`. Display text falls back to a narrow system face so titles do not jump when Archivo arrives.
- **License:** Archivo is under the SIL Open Font License.
- **Sizes:** masthead 3.1rem; section `h2` 1.85rem; post list title 1.3rem; post title `clamp(2.6rem, 5vw, 4.25rem)`; body 1rem (index) / 1.0625rem (posts); labels 0.8–0.85rem; code 0.84rem
- **Tracking:** slightly negative on large display type, zero on small headings and list titles
- **Measure:** 36rem for prose and lists

## Color

### Light Mode
- **Surface:** `#ffffff`
- **Surface container:** `#f6f5f2` — code blocks
- **Text:** `#161514`
- **Muted text:** `#6f6a63`
- **Accent:** `#9b2d30` (madder red) — hover states only
- **Accent hover:** `#6e1d20`
- **Hairline:** `#e6e3dd`
- **Section rule:** `#161514`
- **Selection:** `#f1d9d6`

### Dark Mode
- **Surface:** `#100f0e`
- **Surface container:** `#1a1816`
- **Text:** `#ebe6dc`
- **Muted text:** `#a39c92`
- **Accent:** `#e0a458` (ochre) — hover states only
- **Accent hover:** `#f0c37f`
- **Hairline:** `#2c2925`
- **Section rule:** `#ebe6dc`
- **Selection:** `#4a3a22`

Links are the text color with a thin underline; color appears only on hover.

## Spacing
- **Scale:** `0.25 / 0.5 / 0.75 / 1 / 1.5 / 2 / 3 / 4.5 / 7rem`
- **Density:** Tight — sections are separated by 3rem on desktop, 2rem on mobile
- **Rules:** 3px rules mark structure (above index section headings, under post titles, beside blockquotes and TL;DR); 1px hairlines separate rows

## Layout
- **Canvas:** max 1240px, centered, 3rem side padding
- **Grid:** two columns — 240px rail + content, 7rem gutter. Content is left-aligned against the rail, not centered.
- **Rail:** sticky on the index (masthead, unnumbered nav, social + theme toggle pinned to the bottom); static on posts, where the table of contents sits beneath it and becomes the sticky element
- **Post list:** two-column rows — date (7.5rem column) then condensed title — separated by hairlines
- **Projects:** 40px flat logo + condensed bold name and regular description, separated by hairlines
- **Photos:** 4-column masonry, square corners, capped at 320px with a fade and `show more`
- **Border radius:** none, except the profile photo, which is a circle
- **Breakpoints:**
  - ≤1100px: rail narrows to 200px, photos 3 columns
  - ≤860px: single column; rail becomes a top header (masthead left, icons right, nav row beneath); post list stacks title over date; TOC becomes a collapsible box; code blocks run edge to edge

## Motion
- **Approach:** Almost none
- **Effects:** 150ms color transitions on hover; profile photo is always in full colour; below-fold sections fade in by 6px. On devices without hover, photos use full color and icons and badges use full opacity.
- **Respects `prefers-reduced-motion`:** all transitions and animations disabled

## Decisions Log
| Date | Decision | Rationale |
|------|----------|-----------|
| 2026-03-31 | Initial design system created | Codified from existing site by /design-consultation |
| 2026-03-31 | Dark mode shifted from purple to phosphor green | Purple triggered AI slop pattern #1; green is more authentic to the retro-terminal aesthetic |
| 2026-03-31 | Golden ratio scale retained | Unusual but distinctive; creates natural visual rhythm |
| 2026-09-14 | Instrument Sans for the site, IBM Plex Mono for `PRADEEP.md` | The readable sans-serif keeps long posts light while the site handle preserves the technical character |
| 2026-10-11 | Light mode flattened: white surface, no grid/noise, flat logos | Cleaner reading surface |
| 2026-10-12 | Editorial redesign: serif display type, left rail, numbered sections, hairline rules, warm dark mode | Make the site typographically distinct rather than another monospace developer blog; drop the retro-terminal decoration |
| 2026-12-18 | Crunchy redesign: Archivo for everything, condensed heavy display, lowercase `pradeep.md` masthead, thick structural rules, square corners, tighter spacing; Michelangelus removed | Owner asked for an all-sans site that feels crunchy; also retires the font with the unresolved licence |
