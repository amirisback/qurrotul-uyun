# TASK-004: Ilustrasi Editorial & Animasi Halus Homepage — Frontend Build Log

> **Task ID:** `TASK-004-homepage-illustrations-animations`  
> **Role:** Fiqry (Frontend Web Developer — Tim Dev)  
> **References:** `01_prd_faisal.md`, `02_design_angel.md`, `GUIDELINE.md`  
> **Date:** 2026-12-19  
> **Status:** COMPLETED & VERIFIED — READY FOR QA (Sandra)

---

## 1. Summary of Created & Modified Files

### 1.1 Created: `src/app/_components/homepage-illustrations.tsx`
- **Architecture:** Pure React Server Component (zero `"use client"` directive, zero external dependencies).
- **Shared Contract:** Exported `HomepageIllustrationProps` (`{ className?: string }`).
- **5 Bespoke Editorial Islamic Vector Components:**
  1. **`HeroEditorialIllustration`** (`viewBox="0 0 360 270"`): Pointed mihrab arch with open upper-left/right safe zones for Ramadan ornaments, hanging crescent & 8-point star (`.hp-ambient-float`), classical open kitab on wooden rehal with subtle editorial lines & mini tazhib frame, soft radial halo (`.hp-ambient-breathe`), subtle sparkles (`.hp-ambient-float`), and horizon baseline. `<defs>` IDs: `hp-hero-glow-rad`, `hp-hero-arch-wash`, `hp-hero-page-grad`, `hp-hero-gold-grad`.
  2. **`CycleWellnessIllustration`** (`viewBox="0 0 180 180"`): Soft ambient halo (`.hp-ambient-breathe`), dashed guide ring, three mathematically aligned Syar'i phase arcs (`--haid-ring`, `--suci-ring`, `--fertile-ring` + double ovulation peak marker), delicate crescent moon, 5-leaf botanical olive sprig, and tiny phase stars (`.hp-ambient-float`). `<defs>` IDs: `hp-cycle-halo`, `hp-cycle-moon-wash`, `hp-cycle-leaf-wash`.
  3. **`HadithManuscriptIllustration`** (`viewBox="0 0 180 150"`): Warm gold glow (`.hp-ambient-breathe`), open classical manuscript scroll with left/right finials, abstract naskhi calligraphy strokes + diacritics, miniature 8-point seal, angled bamboo *qalam* with chiseled nib, and subtle 4-point sparkles (`.hp-ambient-float`). `<defs>` IDs: `hp-hadith-glow`, `hp-hadith-scroll-wash`, `hp-hadith-qalam-grad`.
  4. **`PillarSectionMotif`** (`viewBox="0 0 180 28"`): Fully static symmetrical tapered wings, ornamental curves, side beads, and central 8-point rosette. `<defs>` IDs: `hp-pillar-fade-l`, `hp-pillar-fade-r`.
  5. **`ChapterShelfAccent`** (`viewBox="0 0 72 56"`): Fully static base shelf line with 4 classical kitab spines (including tall featured center kitab with diamond medallion and bookmark tab, plus `-13°` tilted book). `<defs>` IDs: `hp-chapter-spine-primary`, `hp-chapter-spine-accent`.
- **Security, A11y & Theming Compliance:**
  - Every `<svg>` carries `aria-hidden="true"`, `focusable="false"`, explicit `viewBox`, `fill="none"`, and `xmlns="http://www.w3.org/2000/svg"`.
  - 100% theme-aware via existing CSS custom properties (`var(--primary)`, `var(--accent)`, `var(--gold-warm)`, `var(--card)`, `var(--border)`, `var(--muted-foreground)`, `var(--haid-ring)`, `var(--suci-ring)`, `var(--fertile-ring)`).
  - Zero `<script>`, zero `<foreignObject>`, zero external URLs, zero inline `on*` handlers, zero `dangerouslySetInnerHTML`.

### 1.2 Modified: `src/app/globals.css`
- Appended the **Homepage Calm Editorial Motion System (TASK-004)** while preserving all existing CSS tokens and `.animate-lantern-sway` rules without regression.
- Shaped by **Modern Web Guidance** for compositor-only motion, opt-in reduced-motion safety, and progressive scroll-driven reveals:
  - Default state outside `@media (prefers-reduced-motion: no-preference)` remains static and visible (`opacity: 1`), while `.hp-card-lift` retains non-spatial `border-color`, `box-shadow`, and `background-color` transitions.
  - Defined 4 compositor-only `@keyframes` (`hp-fade-up`, `hp-gentle-float`, `hp-soft-breathe`, `hp-scroll-reveal` — matching the frozen PRD Section 4.2 & Angel's exact CSS specification) strictly animating `opacity` and `transform`.
  - Scoped `.hp-enter`, `.hp-delay-1..3`, `.hp-ambient-float`, `.hp-ambient-breathe`, `.hp-card-lift` (`translateY(-2px)`), and `.hp-reveal` inside `@media (prefers-reduced-motion: no-preference)`.
  - Added `transform-box: fill-box; transform-origin: center;` to `.hp-ambient-float` and `.hp-ambient-breathe` so SVG sub-layers animate smoothly around their own center.
  - Gated `.hp-reveal` inside `@supports ((animation-timeline: view()) and (animation-range: entry))`, declaring `animation-timeline: view();` and `animation-range: entry 0% entry 28%;` **after** the `animation:` shorthand so unsupported browsers render statically at `opacity: 1` with zero JS.

### 1.3 Modified: `src/app/page.tsx`
- Remained a pure `async` Server Component (no `"use client"`), preserving `searchParams?.ramadan` and `isRamadanSeason()`.
- **Section 1 (Hero):** Upgraded to a responsive 12-column editorial grid (`lg:grid-cols-12`), pairing copy (`lg:col-span-7`) with `HeroEditorialIllustration` (`lg:col-span-5`, fixed `aspect-[4/3]` container for CLS = 0). Enforced `z-0` separation on ambient glow & Ramadan ornaments (`RamadanHilal`, `RamadanFanous`), `z-10` on hero content, extra Ramadan vertical clearance (`pt-14 md:pt-16` and `lg:pt-6` when `isRamadhan === true`), `.hp-enter` + `.hp-delay-1..3` entrance stagger, and `.hp-card-lift` + `focus-visible` rings on CTA links.
- **Section 2 (Pilar Pembahasan Utama):** Added `.hp-reveal`, placed `PillarSectionMotif` (`w-36 sm:w-44 h-7`) above `<h2>`, replaced `transition-all` on the 4 pillar cards with `.hp-card-lift`, refined icon scale to `group-hover:scale-[1.03]` with `motion-reduce:transform-none`, and added `aria-hidden="true"` to decorative icons.
- **Section 3 (Banner Siklus Haid & Masa Subur Islami):** Added `.hp-reveal`, placed `CycleWellnessIllustration` (`w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 aspect-square shrink-0`) alongside text and `.hp-card-lift` CTA link.
- **Section 4 (Untaian Hadits & Fadhilah):** Added `.hp-reveal`, placed `HadithManuscriptIllustration` (`w-28 md:w-32 lg:w-36 aspect-[6/5] shrink-0`) at the leading side of the inner flex row, safely separated from all 4 `TazhibCorner` brackets (`z-10`) and bottom-right `RubElHizb` watermark (`z-0`), with `.hp-card-lift` on the CTA link.
- **Section 5 (Daftar Bab Pilihan):** Added `.hp-reveal`, placed `ChapterShelfAccent` (`w-12 sm:w-14 aspect-[9/7] shrink-0`) beside the section header, upgraded the 6 chapter cards and mobile CTA with `.hp-card-lift` (replacing `transition-all`) and arrow micro-shift with `motion-reduce:transform-none`.
- **Zero dependency changes:** `package.json` was not modified.

---

## 2. Acceptance Criteria Mapping (AC-01 – AC-08)

| AC | Requirement | Implementation Status |
|---|---|---|
| **AC-01** | 5 contextual illustrations rendered cleanly on mobile & desktop without overlap or overflow | Implemented across all 5 Homepage sections with explicit responsive wrappers and `min-w-0` / `shrink-0` flex discipline |
| **AC-02** | Calm motion ("mendukung tapi ga lebay") within PRD bounds (`<= 600ms`, `<= 12px`, ambient `<= 4px` / `<= 1.03` / `>= 6s`, hover `<= 250ms`) | `.hp-enter` (`520ms`, `10px`), `.hp-delay-1..3` (`70/140/210ms`), `.hp-ambient-float` (`7s`, `-4px`), `.hp-ambient-breathe` (`6.5s`, `1.03`, `0.72->1`), `.hp-card-lift` (`220ms`, `-2px`) |
| **AC-03** | Progressive scroll-reveal via CSS View Timeline with static fallback | `.hp-reveal` gated by `@supports ((animation-timeline: view()) and (animation-range: entry))` with `animation-timeline` & `animation-range` after `animation:` |
| **AC-04** | Strict `prefers-reduced-motion` compliance | All spatial motion & keyframes opt-in inside `@media (prefers-reduced-motion: no-preference)`; static default state `opacity: 1`; Tailwind `motion-reduce:*` guards on hover/pulse |
| **AC-05** | Zero CLS & 100% compositor-only CSS | All 4 `@keyframes` animate only `opacity` & `transform`; every illustration wrapper locks explicit width & `aspect-*` / height |
| **AC-06** | Light/Dark mode harmony & Ramadan seasonal compatibility | 100% CSS variable SVG tokens; `z-0` vs `z-10` separation & safe-zone padding for `RamadanHilal` / `RamadanFanous` / `RamadanPillBadge` |
| **AC-07** | Zero external dependencies & Server Component compliance | `package.json` untouched; `src/app/page.tsx` and `src/app/_components/homepage-illustrations.tsx` contain zero `"use client"` directives |
| **AC-08** | SVG security, a11y, lint, build & tests passing | Unique `hp-*` `<defs>` IDs, `aria-hidden="true"`, `focusable="false"`, zero `<script>`/`on*`; lint, build, and existing Vitest suite all pass |

---

## 3. Local Verification Results

| Gate | Command | Result |
|---|---|---|
| Linting | `bun run lint` | **PASS** — Exit code `0`, 0 errors, 0 warnings |
| Unit & Regression Tests | `bunx vitest run` | **PASS** — 15/15 test files, 170/170 tests passed (no regressions) |
| Production Build & TypeScript | `bun run build` | **PASS** — Compiled in `4.8s`, TypeScript strict check passed in `7.1s`, `13/13` routes + Serwist `/sw.js` generated cleanly |
