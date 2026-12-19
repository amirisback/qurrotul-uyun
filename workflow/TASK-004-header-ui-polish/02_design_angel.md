# TASK-004: Header Desktop/Tablet UI Polish & Compact ThemeSwitcher — Design Specification

> **Task ID:** `TASK-004-header-ui-polish`  
> **Role:** Angel (UI/UX Designer — Tim Dev)  
> **Target Files:** `src/app/_components/header.tsx`, `src/app/_components/theme-switcher.tsx`  
> **Styling System:** Tailwind CSS v4 tokens (`src/app/globals.css`), Zero inline styles, Zero new npm dependencies  
> **Status:** READY FOR IMPLEMENTATION (Fiqry) & QA VERIFICATION (Sandra)

---

## 1. Diagnosis & UX Decisions

The current header fails at medium/desktop widths (`768px–1280px`) due to horizontal overcrowding:

| # | Flaw Observed | Root Cause | Resolution |
|---|---|---|---|
| 1 | Multi-line link wrapping (`Waktu Jima'`, `Siklus Haid`) | 7 links + search + bookmark + 220px ThemeSwitcher inside `max-w-6xl` starting at `md:` (768px) with no `whitespace-nowrap` | Widen container to `max-w-7xl`, switch inline nav breakpoint to `lg:` (`1024px`), enforce `whitespace-nowrap shrink-0`, move hamburger to `lg:hidden` |
| 2 | Oversized `ThemeSwitcher` (~220px wide) | `variant="compact"` renders visible text labels (`hidden sm:inline`) for all 3 options | Refine `compact` to a sleek **icon-only segmented pill (`96px × 34px`)** with `sr-only` text + `title` tooltip + matching `w-[96px] h-[34px]` Zero-CLS skeleton |
| 3 | Duplicate "Favorit" entry point | Appears both as text nav link AND gold Bookmark icon next to Search | Remove `"Favorit"` from desktop inline `navLinks` (retain in `MobileDrawer`); elevate the Bookmark icon button into the canonical desktop Favorit control with full `aria-current="page"` active styling and counter badge |
| 4 | Weak visual hierarchy & WCAG 1.4.1 gap | No `<nav aria-label>`, no `aria-current="page"`, color-only active highlight, no grouping between nav and utility controls, `transition-all` | Group desktop links inside a subtle capsule rail, add non-color-only active state (elevated card pill + ring + bottom accent bar + semibold weight), add vertical divider before `ThemeSwitcher`, replace `transition-all` with `transition-colors` |

---

## 2. Exact Horizontal Width Budget (Zero-Wrap Proof)

All widths calculated for Geist Sans (`13px` at `lg`, `14px` at `xl+`), `h-16` (`64px`) single-row sticky bar.

### 2.1 Component Width Inventory

- **Brand Lockup (`shrink-0`):** `36px` logo box + `10px` gap + `~118px` title/subtitle = **`158px–168px`**
- **Desktop Nav Capsule (`hidden lg:flex`, 6 items):**
  - Links: `Beranda`, `Kitab`, `Doa`, `Waktu Jima'`, `Siklus Haid`, `Tentang`
  - At `1024px` (`lg`, `text-[13px]`, `px-2.5`, `gap-0.5`): `72 + 52 + 45 + 95 + 88 + 71 + 10 (gaps) + 10 (rail pad/border)` = **`443px`**
  - At `1280px+` (`xl`, `text-sm`, `px-3.5`, `gap-1`): `84 + 63 + 55 + 110 + 102 + 83 + 20 (gaps) + 10 (rail pad/border)` = **`527px`**
- **Right Utility Cluster (`shrink-0`):**
  - Search trigger: `36px` (`< sm` icon-only) · `88px` (`sm`–`lg` icon + `"Cari..."`) · `130px` (`xl+` icon + `"Cari..."` + `⌘K`)
  - Bookmark quick access: **`36px`** (`h-9 w-9`)
  - Vertical divider (`hidden sm:block`): **`5px`** (`w-px mx-0.5`)
  - Compact `ThemeSwitcher` (`hidden sm:flex`): **`96px`** (`3 × 28px` buttons + `4px` gaps + `8px` pad/border)
  - Hamburger button (`lg:hidden`): **`36px`** (`h-9 w-9`)

### 2.2 Breakpoint Verification Matrix

| Viewport | Container Max | H-Padding | Usable Width | Brand | Nav Capsule | Utility Cluster | Inter-Zone Gaps | **Total Used** | **Slack Margin** | Wrap Risk |
|---|---|---|---|---|---|---|---|---|---|---|
| **360px** (Mobile S) | `100%` (360px) | `px-4` (32px) | **328px** | 158px | *hidden* (`< lg`) | Search(36) + Bookmark(36) + Menu(36) + gaps(12) = **120px** | 12px | **290px** | **+38px** | **0% (None)** |
| **768px** (Tablet) | `100%` (768px) | `sm:px-6` (48px) | **720px** | 162px | *hidden* (`< lg`) | Search(88) + Bookmark(36) + Div(5) + Theme(96) + Menu(36) + gaps(24) = **285px** | 16px | **463px** | **+257px** | **0% (None)** |
| **1024px** (Laptop `lg`) | `100%` (1024px) | `lg:px-6` (48px) | **976px** *(959px w/ scrollbar)* | 164px | **443px** (6 links, `13px`) | Search(88) + Bookmark(36) + Div(5) + Theme(96) + gaps(18) = **243px** | 24px | **874px** | **+102px** *(+85px w/ scrollbar)* | **0% (None)** |
| **1280px** (Desktop `xl`) | `max-w-7xl` (1280px) | `xl:px-8` (64px) | **1216px** *(1199px w/ scrollbar)* | 168px | **527px** (6 links, `14px`) | Search+⌘K(130) + Bookmark(36) + Div(5) + Theme(96) + gaps(24) = **291px** | 32px | **1018px** | **+198px** *(+181px w/ scrollbar)* | **0% (None)** |
| **1440px** (Desktop L) | `max-w-7xl` (1280px) | `xl:px-8` (64px) | **1216px** (+80px outer gutters) | 168px | **527px** | **291px** | 32px | **1018px** | **+198px** | **0% (None)** |

```
[ 1024px–1440px Desktop Layout ]
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ [Logo] Qurrotul Uyun      ╭────────────────────────────────────────────╮  (Q Cari ⌘K)  │
│        ۞ FIQIH PERNIKAHAN │ [Beranda] Kitab Doa Waktu Jima' Siklus...  │  [🔖] | (☀☾🖥) │
│                             ‾‾‾‾                                       ╰────────────────│
└─────────────────────────────────────── golden rim ─────────────────────────────────────┘

[ 768px Tablet Layout (< lg) ]
┌────────────────────────────────────────────────────────────────────────────────────────┐
│ [Logo] Qurrotul Uyun                                    (Q Cari...) [🔖] | (☀☾🖥) [≡] │
└─────────────────────────────────────── golden rim ─────────────────────────────────────┘

[ 360px Mobile Layout (< sm) ]
┌──────────────────────────────────────────────────────┐
│ [Logo] Qurrotul Uyun                   (Q) [🔖] [≡] │
└───────────────────── golden rim ─────────────────────┘
```

---

## 3. Component & Tailwind v4 Class Specifications

### 3.1 `Header` (`src/app/_components/header.tsx`)

#### A. Header Shell & Container
```tsx
<header className="sticky top-0 z-40 w-full border-b border-border/75 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75 transition-colors duration-200">
  <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 xl:gap-4 px-4 sm:px-6 xl:px-8">
    {/* Zones 1, 2, 3 */}
  </div>
  {/* Subtle Ramadan Golden Rim */}
  <div
    className="h-px w-full bg-gradient-to-r from-transparent via-accent/35 dark:via-accent/45 to-transparent"
    aria-hidden="true"
  />
</header>
```

#### B. Zone 1 — Brand Lockup
- Keeps `alt="Logo Qurrotul Uyun"` and `priority` on `next/image`.
- Uses `shrink-0 whitespace-nowrap` and refined emerald surface frame.
```tsx
<Link
  href="/"
  className="group flex items-center gap-2.5 shrink-0 whitespace-nowrap rounded-xl focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
>
  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-primary/20 dark:border-primary/25 bg-primary/10 dark:bg-primary/15 p-1.5 shadow-2xs transition-transform duration-200 group-hover:scale-105">
    <Image
      src="/logo.svg"
      alt="Logo Qurrotul Uyun"
      width={24}
      height={24}
      className="h-auto w-full text-primary"
      priority
    />
  </div>
  <div className="flex flex-col">
    <span className="text-[15px] sm:text-base font-bold tracking-tight text-foreground group-hover:text-primary transition-colors duration-200 leading-tight">
      Qurrotul Uyun
    </span>
    <div className="mt-0.5 flex items-center gap-1.5">
      <RubElHizb size="sm" className="h-2.5 w-2.5 shrink-0 text-accent/85" />
      <span className="text-[10px] font-medium uppercase tracking-wider text-muted-foreground leading-none">
        Fiqih Pernikahan
      </span>
    </div>
  </div>
</Link>
```

#### C. Zone 2 — Desktop Navigation Capsule (`<nav>`)
- **Links array (6 items — `"Favorit"` removed from desktop text nav to eliminate duplication):**
  ```ts
  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/kitab", label: "Kitab" },
    { href: "/doa", label: "Doa" },
    { href: "/panduan-waktu", label: "Waktu Jima'" },
    { href: "/siklus-haid", label: "Siklus Haid" },
    { href: "/tentang", label: "Tentang" },
  ];
  ```
- **Active matching helper** (supports nested routes such as `/kitab/[slug]`):
  ```ts
  const isRouteActive = (href: string): boolean =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);
  ```
- **Markup & Classes (WCAG 1.4.1 non-color-only active state + `aria-current="page"`):**
  ```tsx
  <nav
    aria-label="Navigasi utama"
    className="hidden lg:flex items-center gap-0.5 xl:gap-1 rounded-full border border-border/75 dark:border-white/[0.08] bg-muted/55 dark:bg-muted/35 p-1 shrink-0"
  >
    {navLinks.map((link) => {
      const isActive = isRouteActive(link.href);
      return (
        <Link
          key={link.href}
          href={link.href}
          aria-current={isActive ? "page" : undefined}
          className={`relative inline-flex items-center justify-center rounded-full px-2.5 xl:px-3.5 py-1.5 text-[13px] xl:text-sm whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
            isActive
              ? "bg-card text-primary font-semibold shadow-xs ring-1 ring-border/80 dark:ring-primary/30"
              : "font-medium text-foreground/75 hover:text-foreground hover:bg-background/70 dark:hover:bg-white/[0.06]"
          }`}
        >
          <span>{link.label}</span>
          {isActive && (
            <span
              className="pointer-events-none absolute bottom-0.5 left-1/2 h-[2px] w-4 -translate-x-1/2 rounded-full bg-primary"
              aria-hidden="true"
            />
          )}
        </Link>
      );
    })}
  </nav>
  ```
- **Why this passes WCAG 1.4.1 & 2.1 AA:** Active item combines 4 cues — elevated `bg-card` pill surface, `ring-1` crisp border, `font-semibold` weight, AND a centered `2px` emerald bottom hairline indicator (`#065f46` on `#ffffff` = **7.9:1** Light; `#10b981` on `#171513` = **7.4:1** Dark). Inactive text uses `text-foreground/75` (**>7.5:1** contrast in both modes).

#### D. Zone 3 — Right Utility Cluster
```tsx
const isFavoritesActive = isRouteActive("/favorit");
```
```tsx
<div className="flex items-center gap-1.5 xl:gap-2 shrink-0">
  {/* 1. Search Trigger Pill */}
  <button
    type="button"
    onClick={() => setIsSearchOpen(true)}
    className="inline-flex h-9 w-9 sm:w-auto items-center justify-center sm:justify-start gap-2 rounded-full border border-border/80 bg-muted/45 dark:bg-muted/35 sm:px-3 xl:px-3.5 text-[13px] xl:text-sm text-muted-foreground hover:border-border hover:bg-muted/80 dark:hover:bg-muted/60 hover:text-foreground whitespace-nowrap shrink-0 cursor-pointer transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    aria-label="Cari Bab dan Doa"
    title="Cari Bab dan Doa (⌘K)"
  >
    <svg
      className="h-4 w-4 shrink-0 text-primary"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
      />
    </svg>
    <span className="hidden sm:inline">Cari...</span>
    <kbd className="hidden xl:inline-flex items-center rounded-md border border-border/90 bg-card px-1.5 py-0.5 font-mono text-[10px] leading-none text-muted-foreground shadow-2xs">
      ⌘K
    </kbd>
  </button>

  {/* 2. Canonical Bookmark / Favorit Quick Access */}
  <Link
    href="/favorit"
    aria-current={isFavoritesActive ? "page" : undefined}
    aria-label={
      isLoaded && totalFavorites > 0
        ? `Item Favorit (${totalFavorites} tersimpan)`
        : "Item Favorit"
    }
    title="Favorit"
    className={`relative inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
      isFavoritesActive
        ? "bg-accent/15 dark:bg-accent/20 text-accent ring-1 ring-accent/45 shadow-2xs"
        : "border border-transparent text-muted-foreground hover:border-border/70 hover:bg-muted/70 hover:text-foreground"
    }`}
  >
    <svg
      className="h-[18px] w-[18px] text-accent"
      fill={totalFavorites > 0 || isFavoritesActive ? "currentColor" : "none"}
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z"
      />
    </svg>
    {isFavoritesActive && (
      <span
        className="pointer-events-none absolute bottom-0.5 left-1/2 h-[2px] w-3.5 -translate-x-1/2 rounded-full bg-accent"
        aria-hidden="true"
      />
    )}
    {isLoaded && totalFavorites > 0 && (
      <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[10px] font-bold leading-none text-accent-foreground ring-2 ring-background">
        {totalFavorites > 99 ? "99+" : totalFavorites}
      </span>
    )}
  </Link>

  {/* 3. Subtle Visual Divider (sm+) */}
  <div
    className="hidden sm:block mx-0.5 h-5 w-px shrink-0 bg-border/80"
    aria-hidden="true"
  />

  {/* 4. Theme Switcher (Desktop & Tablet) — exact substring preserved for QA test */}
  <div className="hidden sm:flex items-center shrink-0">
    <ThemeSwitcher variant="compact" />
  </div>

  {/* 5. Mobile & Tablet Drawer Hamburger (< lg) */}
  <button
    type="button"
    onClick={() => setIsDrawerOpen(true)}
    className="lg:hidden inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-border/75 bg-muted/35 hover:bg-muted/80 text-foreground/80 hover:text-foreground cursor-pointer transition-colors duration-200 focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
    aria-label="Buka Menu"
    aria-expanded={isDrawerOpen}
  >
    <svg
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  </button>

  {/* Language Switcher preserved but hidden per GUIDELINE.md pasal 14 */}
  <div className="hidden" aria-hidden="true">
    <LanguageSwitcher />
  </div>
</div>
```

---

### 3.2 `ThemeSwitcher` Compact Variant (`src/app/_components/theme-switcher.tsx`)

> **Guardrail:** Keep `drawer` / `full` variant and its skeleton (`h-[52px] w-full rounded-2xl grid`, `grid-cols-3`, `min-h-[48px]`, `active:scale-95`, visible `Terang`/`Gelap`/`Sistem` labels) **100% unchanged**.

#### A. Compact SSR Skeleton (Zero-CLS — Exact `96px × 34px` Match)
```tsx
return (
  <div
    role="status"
    aria-label="Memuat preferensi tema..."
    className={`inline-flex items-center gap-0.5 p-[3px] bg-muted/65 dark:bg-muted/40 rounded-full border border-border/80 dark:border-white/[0.08] shadow-2xs h-[34px] w-[96px] animate-pulse ${className}`}
  />
);
```

#### B. Compact Mounted Radiogroup (Sleek Icon-Only Segmented Pill)
- Total container size: `p-[3px]` (6px) + `border` (2px) + `3 × 28px` buttons (84px) + `2 × 2px` gaps (4px) = **`96px` wide**; `26px` button + `6px` pad + `2px` border = **`34px` tall**.
- Labels remain accessible via `aria-label={opt.label}`, `title={opt.label}`, AND `<span className="sr-only">{opt.label}</span>`.
```tsx
return (
  <div
    role="radiogroup"
    aria-label="Pilih tema tampilan"
    className={`inline-flex h-[34px] items-center gap-0.5 rounded-full border border-border/80 dark:border-white/[0.08] bg-muted/65 dark:bg-muted/40 p-[3px] shadow-2xs ${className}`}
  >
    {options.map((opt) => {
      const isActive = currentTheme === opt.value;
      const Icon = opt.Icon;

      return (
        <button
          key={opt.value}
          type="button"
          role="radio"
          aria-checked={isActive}
          aria-label={opt.label}
          title={opt.label}
          onClick={() => setTheme(opt.value)}
          className={`inline-flex h-[26px] w-7 items-center justify-center rounded-full transition-colors duration-200 cursor-pointer focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-hidden ${
            isActive
              ? "bg-card text-foreground shadow-xs ring-1 ring-border/80 dark:ring-white/10"
              : "text-muted-foreground hover:text-foreground hover:bg-background/60 dark:hover:bg-white/[0.06]"
          }`}
        >
          <Icon
            className={`h-3.5 w-3.5 shrink-0 transition-colors ${
              isActive ? opt.activeIconColor : "text-muted-foreground"
            }`}
          />
          <span className="sr-only">{opt.label}</span>
        </button>
      );
    })}
  </div>
);
```

---

## 4. Light & Dark Mode Visual Contrast Matrix

| Surface / Element | Light Mode (`:root`) | Dark Mode (`.dark`) | Contrast / Craft Note |
|---|---|---|---|
| Header backdrop | `bg-background/85` (`#fcfbf9`) + `border-border/75` (`#e7e5e4`) | `bg-background/85` (`#0c0a09`) + `border-border/75` (`#292524`) | Frosted `backdrop-blur-xl` + `1px` warm gold bottom rim (`via-accent/35` / `dark:via-accent/45`) |
| Nav capsule rail | `bg-muted/55` + `border-border/75` | `bg-muted/35` + `border-white/[0.08]` | Soft recessed track anchors all 6 links as one cohesive unit |
| Active nav pill | `bg-card` (`#ffffff`) + `text-primary` (`#065f46`) + `ring-border/80` + `bg-primary` bottom bar | `bg-card` (`#171513`) + `text-primary` (`#10b981`) + `ring-primary/30` + `bg-primary` bottom bar | Contrast **7.9:1** (Light) & **7.4:1** (Dark); 4-cue non-color-only active indicator |
| Inactive nav link | `text-foreground/75` (`#1c1917` @ 75%) | `text-foreground/75` (`#fafaf9` @ 75%) | Contrast **>7.5:1** in both modes (sharper than muted-foreground over tinted rail) |
| Search pill | `bg-muted/45` + `border-border/80`, `kbd` in `bg-card` | `bg-muted/35` + `border-border/80`, `kbd` in `bg-card` | Unified `rounded-full` geometry matches nav capsule & ThemeSwitcher |
| Bookmark active | `bg-accent/15` + `ring-accent/45` + filled gold icon + gold bottom bar | `bg-accent/20` + `ring-accent/45` + filled gold icon + gold bottom bar | Distinct warm gold accent distinguishes Favorit without duplicating nav links |
| Compact ThemeSwitcher | `bg-muted/65` track, `bg-card` active pill, `text-amber-500` / `text-emerald-600` / `text-primary` | `bg-muted/40` track, `bg-card` + `ring-white/10` active pill, `dark:text-amber-400` / `dark:text-emerald-400` / `text-primary` | Exact `96px × 34px` footprint matches skeleton (`0.000` CLS) |

---

## 5. Regression & Accessibility Verification Checklist

Before marking `TASK-004` complete, verify every existing contract remains intact:

- [ ] `Header` renders exact class substring `hidden sm:flex items-center` on the `ThemeSwitcher` wrapper.
- [ ] `Header` preserves `<div class="hidden" aria-hidden="true">` wrapping `<LanguageSwitcher />` and `alt="Logo Qurrotul Uyun"`.
- [ ] `ThemeSwitcher` compact skeleton preserves `role="status"`, `aria-label="Memuat preferensi tema..."`, `animate-pulse`, `h-[34px]`, `rounded-full`, and updates width to `w-[96px]`.
- [ ] `ThemeSwitcher` drawer skeleton & mounted variant remain completely untouched (`h-[52px]`, `w-full`, `rounded-2xl`, `grid-cols-3`, `min-h-[48px]`, `active:scale-95`, visible `Terang`/`Gelap`/`Sistem`).
- [ ] `ThemeSwitcher` compact mounted preserves `role="radiogroup"`, `aria-label="Pilih tema tampilan"`, `role="radio"`, `aria-checked`, `title`, `aria-label`, `aria-hidden="true"` + `viewBox="0 0 24 24"` on SVGs, active icon classes (`text-amber-500`, `text-emerald-600`, `text-primary`), and `focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`.
- [ ] Zero `transition-all`, zero inline `style={{}}`, zero new packages, zero wrapping at `360px`, `768px`, `1024px`, `1280px`, `1440px` in both Light and Dark mode.
- [ ] `MobileDrawer` retains `"Favorit Tersimpan"` link so mobile/tablet users still have direct menu access alongside the header Bookmark icon.
