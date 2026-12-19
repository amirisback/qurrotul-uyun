# TASK-004: Header Desktop/Tablet UI Polish & Compact ThemeSwitcher — Frontend Build Log

> **Task ID:** `TASK-004-header-ui-polish`  
> **Role:** Fiqry (Frontend Web Developer — Tim Dev)  
> **Design Contract:** `workflow/TASK-004-header-ui-polish/02_design_angel.md`  
> **Status:** COMPLETED & VERIFIED — READY FOR QA (Sandra)

---

## 1. Summary of Changes

### 1.1 `src/app/_components/header.tsx`
- **Container & Shell:** Upgraded header container to `max-w-7xl` with responsive padding (`px-4 sm:px-6 xl:px-8`), frosted glass `backdrop-blur-xl`, and subtle golden rim (`via-accent/35 dark:via-accent/45`).
- **Zone 1 — Brand Lockup:** Enforced `shrink-0 whitespace-nowrap`, preserved `alt="Logo Qurrotul Uyun"` + `priority` on `next/image`, added `focus-visible` ring and subtle emerald frame polish.
- **Zone 2 — Desktop Navigation Capsule (`<nav aria-label="Navigasi utama">`):**
  - Shifted inline desktop navigation breakpoint from `md:flex` to `hidden lg:flex` (`1024px+`) inside a unified pill rail (`rounded-full border bg-muted/55 dark:bg-muted/35 p-1`).
  - Removed duplicate `"Favorit"` text link from desktop nav (retained 6 links: `Beranda`, `Kitab`, `Doa`, `Waktu Jima'`, `Siklus Haid`, `Tentang`; `MobileDrawer` retains `"Favorit Tersimpan"`).
  - Enforced `whitespace-nowrap shrink-0` on every link to eliminate multi-line wrapping.
  - Added nested route active matcher (`isRouteActive`) + `aria-current="page"` + WCAG 1.4.1 4-cue active state (`bg-card`, `ring-1`, `font-semibold`, `2px` emerald bottom bar).
- **Zone 3 — Right Utility Cluster:**
  - Unified `rounded-full` Search trigger pill (`⌘K` badge at `xl+`) wired with a `keydown` `useEffect` opening `SearchModal` on `(Cmd/Ctrl)+K` when `!isSearchOpen` (avoiding double-toggle with `SearchModal`'s own close listener).
  - Elevated Bookmark `<Link href="/favorit">` into the canonical Favorit control with `aria-current="page"`, active gold styling + bottom indicator, accessible count label, and `99+`-capped badge.
  - Added subtle vertical divider (`hidden sm:block`), preserved exact `hidden sm:flex items-center shrink-0` wrapper for `<ThemeSwitcher variant="compact" />`, moved hamburger button to `lg:hidden` with `aria-expanded={isDrawerOpen}`, and preserved hidden `<LanguageSwitcher />` (`<div className="hidden" aria-hidden="true">`).
- **CSS Hygiene:** Replaced all `transition-all` with explicit `transition-colors` / `transition-transform`. Zero inline styles, zero new dependencies.

### 1.2 `src/app/_components/theme-switcher.tsx`
- **Compact SSR Skeleton (Zero-CLS):** Updated compact placeholder dimensions to `w-[96px] h-[34px] rounded-full p-[3px]` matching the mounted segmented pill exactly.
- **Compact Mounted Radiogroup:** Refined to a sleek icon-only segmented pill (`96px × 34px`, `h-[26px] w-7` buttons, `<span className="sr-only">{opt.label}</span>`, `aria-label`, `title`, `bg-card` + `ring-1` active state, explicit `transition-colors`).
- **Drawer / Full Guardrail:** Preserved `drawer` / `full` variant and its `h-[52px]` skeleton 100% unchanged.

### 1.3 `src/app/_components/__tests__/header.test.tsx`
- Added 6 focused unit tests covering:
  1. Single-line `whitespace-nowrap shrink-0` across all 6 desktop links inside `<nav aria-label="Navigasi utama">` with no duplicate `Favorit` link.
  2. Active route matching (`/` and nested `/kitab/bab-1`) with `aria-current="page"` and 4-cue indicator.
  3. Canonical Bookmark active styling & `aria-current="page"` on `/favorit` while desktop nav links stay inactive.
  4. Favorites counter badge (`12` exact and `150` capped to `99+`) + dynamic `aria-label`.
  5. `max-w-7xl`, `lg:flex` / `lg:hidden` breakpoints, `hidden sm:flex items-center`, compact `sr-only` ThemeSwitcher labels, hidden `LanguageSwitcher`, and zero `transition-all`.
  6. Compact SSR skeleton `w-[96px] h-[34px]` for zero CLS.

---

## 2. Verification Results

| Gate | Command | Result |
|---|---|---|
| Unit & Regression Tests | `bunx vitest run` | **PASS** — 15/15 test files, 170/170 tests passed (including `header.test.tsx`, `theme-switcher.test.tsx`, `task-003-qa-verification.test.tsx`) |
| Linting | `bun run lint` | **PASS** — 0 errors, 0 warnings |
| Production Build & TypeCheck | `bun run build` | **PASS** — Compiled in 5.8s, TypeScript strict check passed in 10.0s, 13/13 static pages + Serwist `/sw.js` generated |
