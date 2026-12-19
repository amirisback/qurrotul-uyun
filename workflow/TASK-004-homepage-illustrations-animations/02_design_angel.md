# TASK-004: UI/UX Design Specification — Ilustrasi Editorial & Animasi Halus Homepage

> **Feature:** Ilustrasi Editorial Islami & Animasi Mikro Halus pada Homepage  
> **Task ID:** `TASK-004-homepage-illustrations-animations`  
> **Author:** Angel (Lead UI/UX Designer — Tim Dev)  
> **Date:** 2026-12-19  
> **Status:** READY FOR FRONTEND BUILD (Fiqry)  
> **References:** `01_prd_faisal.md`, `src/app/page.tsx`, `src/app/globals.css`, `src/app/_components/islamic-ornaments.tsx`, `GUIDELINE.md`

---

## 1. Prinsip Estetika ("Mendukung tapi Ga Lebay")

### 1.1 Identitas Visual: *Islamic Editorial Line-Art & Soft-Wash Geometry*
Seluruh ilustrasi pada Homepage dirancang sebagai kelanjutan visual organik dari sistem ornamen yang sudah ada (`TazhibCorner`, `RubElHizb`, `IslamicDivider`, `RamadanHilal`, `RamadanFanous`):

- **Presisi Garis (Editorial Stroke Discipline):**
  - Garis kontur utama: `strokeWidth` **1.25px – 1.5px**, `strokeLinecap="round"`, `strokeLinejoin="round"`.
  - Garis konstruksi/detail sekunder (garis halaman, rangka arsitektur dalam, batas tazhib): `strokeWidth` **0.8px – 1.0px** dengan `strokeOpacity` **0.35 – 0.65**.
- **Soft-Wash Fill (Sapuan Warna Lembut):**
  - Tidak ada blok warna pekat (flat heavy fills) yang mendominasi layar.
  - Gunakan sapuan gradien transparan (`stopOpacity` **0.08 – 0.22**) dan `fillOpacity` **0.08 – 0.18** berbasis CSS custom properties existing (`var(--primary)`, `var(--accent)`, `var(--gold-warm)`, `var(--haid-ring)`, `var(--suci-ring)`, `var(--fertile-ring)`, `var(--card)`, `var(--border)`).
- **Kepatuhan Adab Visual (Non-Figuratif):**
  - 100% bebas figur manusia, wajah, atau gaya kartun/maskot.
  - Menggunakan simbolisme pustaka & keteduhan Islami: lengkung mihrab, kitab klasik di atas rehal, hilal & bintang 8-penjuru, cincin fase siklus & ranting zaitun, gulungan manuskrip & pena *qalam*, serta deretan punggung kitab.

### 1.2 Anti-Lebay & Anti-AI-Slop Guardrails (Batas Keras Terukur)

| Dimensi | Diperbolehkan (Calm Editorial) | Dilarang Keras (Anti-Lebay) |
|---|---|---|
| **Warna & Cahaya** | Token tema `:root` / `.dark`, soft radial wash opacity `<= 0.18` | Neon glow, gradien ungu-biru generik, drop-shadow gelap berat |
| **Kurva Easing** | `cubic-bezier(0.22, 1, 0.36, 1)` (deceleration tenang) & `ease-in-out` untuk napas ambient | Spring overshoot (`y > 1`), bounce elastis, snap kaku |
| **Durasi & Jarak Entrance** | `520ms` (`<= 600ms`), `translateY(10px -> 0)`, stagger total `<= 210ms` | Durasi `> 800ms`, slide jarak jauh (`> 24px`), stagger lambat |
| **Gerak Ambient** | Maks. `4px` vertikal (`7s`), `scale(1 -> 1.03)` + `opacity(0.72 -> 1)` (`6.5s`), hanya pada sub-elemen kecil SVG | Gerak pada blok teks/heading, rotasi cepat, kedip/blink/flash (`> 0` flash/detik) |
| **Hover Micro-Interaction** | `translateY(-2px)` berdurasi `220ms`, tanpa `transition: all` | Scale membesar agresif (`> 1.05`), 3D tilt mouse-tracking, border berpendar berlebihan |
| **Scroll Reveal** | Progressive CSS View Timeline (`entry 0%` – `entry 28%`), `translateY(12px -> 0)`, `opacity: 0.15 -> 1` | Parallax ekstrem, elemen terjebak di `opacity: 0` saat browser tidak mendukung |
| **Reduced Motion** | Default statis (`opacity: 1`), semua gerak opt-in via `@media (prefers-reduced-motion: no-preference)` | Animasi tetap berjalan saat OS/browser mengaktifkan Reduce Motion |

---

## 2. Blueprint Layout & Placement Responsif (`src/app/page.tsx`)

Seluruh `src/app/page.tsx` **tetap murni `async` Server Component** (tanpa `"use client"`) dan mempertahankan `searchParams?.ramadan` serta `isRamadanSeason()`.

### 2.1 Peta Hierarki & Z-Index Homepage

```text
RootLayout:
  z-0  : IslamicBackgroundPattern (fixed ambient lattice)
  z-10 : <main> -> HomePage
           ├── Section 1: Hero Section (relative overflow-hidden)
           │     ├── z-0  : Soft Golden Radial Glow
           │     ├── z-0  : RamadanHilal (kanan-atas, hanya saat isRamadhan)
           │     ├── z-0  : RamadanFanous 1 & 2 (kiri-atas, hanya saat isRamadhan)
           │     └── z-10 : Container Grid 12-kolom (Teks Kiri 7 col + HeroEditorialIllustration Kanan 5 col)
           ├── IslamicDivider
           ├── Section 2: Pilar Pembahasan Utama (.hp-reveal)
           │     ├── Header Centered + PillarSectionMotif di atas <h2>
           │     └── Grid 1/2/4 kolom -> 4 Kartu Pilar (.hp-card-lift)
           ├── IslamicDivider
           ├── Section 3: Banner Siklus Haid & Masa Subur (.hp-reveal)
           │     └── Card Flex: CycleWellnessIllustration (kiri/atas) + Teks (tengah) + CTA (kanan/bawah)
           ├── IslamicDivider
           ├── Section 4: Untaian Hadits & Fadhilah (.hp-reveal)
           │     ├── z-0  : RubElHizb Watermark (kanan-bawah, -right-8 -bottom-8)
           │     ├── z-10 : 4× TazhibCorner (sudut kartu, 36px)
           │     └── z-10 : Inner Flex: HadithManuscriptIllustration (kiri/atas) + Hadits Arab/Arti (tengah) + CTA (kanan/bawah)
           ├── IslamicDivider
           └── Section 5: Daftar Bab Pilihan (.hp-reveal)
                 ├── Header Flex: ChapterShelfAccent + Judul/Subjudul (kiri) + Link 20 Bab (kanan)
                 └── Grid 1/2/3 kolom -> 6 Kartu Bab (.hp-card-lift)
```

---

### 2.2 Section 1 — Hero Section (Safe-Zone Ramadan & Non-Ramadan)

#### Struktur Layout Responsif
- **Outer `<section>`:**
  `relative overflow-hidden bg-gradient-to-b from-primary/10 via-background to-background pt-10 pb-12 md:pt-14 md:pb-16 border-b border-border/60`
  *(Saat `isRamadhan === true`, gunakan `pt-14 pb-12 md:pt-16 md:pb-16` agar badge atas di mobile 375px memiliki jarak lega dari `RamadanFanous` & `RamadanHilal`.)*
- **Inner Container:**
  `container mx-auto px-4 max-w-6xl relative z-10`
- **Editorial 12-Column Grid:**
  `grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10`

| Kolom | Breakpoint Mobile (`< 1024px`) | Breakpoint Desktop (`>= 1024px`) | Kelas Animasi |
|---|---|---|---|
| **Kolom Teks (`lg:col-span-7`)** | `flex flex-col items-center text-center space-y-5` (full width, max-w-2xl mx-auto) | `lg:items-start lg:text-left lg:mx-0 space-y-6` | Urutan blok: Badges (`.hp-enter`), H1+Sub (`.hp-enter hp-delay-1`), CTA Buttons (`.hp-enter hp-delay-2`) |
| **Kolom Ilustrasi (`lg:col-span-5`)** | Tampil ringkas di bawah CTA (`flex justify-center`) | Terpusat seimbang di kolom kanan (`flex justify-center lg:justify-end`) | `.hp-enter hp-delay-3` pada wrapper ilustrasi |

- **Dimensi Kontainer `HeroEditorialIllustration` (CLS = 0):**
  ```tsx
  <div
    className={`lg:col-span-5 flex justify-center hp-enter hp-delay-3 ${
      isRamadhan ? "lg:pt-6" : ""
    }`}
  >
    <div className="relative w-[220px] sm:w-[268px] lg:w-[344px] max-w-full aspect-[4/3] shrink-0">
      <HeroEditorialIllustration className="w-full h-full" />
    </div>
  </div>
  ```

#### Jaminan Anti-Tabrakan Mode Ramadan (`?ramadan=true` vs `?ramadan=false`)
1. **Layer Separation (`z-0` vs `z-10`):**
   - Seluruh ornamen Ramadan (`RamadanHilal`, `RamadanFanous` 1, `RamadanFanous` 2) diberi `z-0 pointer-events-none select-none` secara eksplisit.
   - Grid konten Hero (`Teks + HeroEditorialIllustration`) berada pada `relative z-10`.
2. **Spatial Clearance pada Desktop (`1280px`):**
   - `RamadanHilal` berada di sudut kanan-atas ekstrem: `absolute -right-6 md:-right-2 lg:right-2 -top-6 md:-top-5 w-28 h-28 md:w-44 md:h-44 text-accent/20 dark:text-accent/25 z-0 pointer-events-none select-none`.
   - `RamadanFanous` 1 (`left-3 md:left-8 -top-2`) dan `RamadanFanous` 2 (`left-16 md:left-24 -top-6`) membingkai margin kiri-atas luar kolom teks.
   - Saat `isRamadhan === true`, wrapper `HeroEditorialIllustration` memperoleh `lg:pt-6` (turun 24px) dan bentuk lengkung mihrab pada SVG menyempit alami menuju puncak tengah (`x=180`), sehingga sudut kanan-atas `viewBox` (area `x > 280, y < 70`) adalah ruang kosong terbuka. Hasilnya, `RamadanHilal` membingkai latar sudut kanan-atas dengan tenang tanpa menumpuk garis mihrab.
3. **Spatial Clearance pada Mobile (`375px`):**
   - Pada mobile, `HeroEditorialIllustration` (`220px × 165px`) berada di bawah tombol CTA (`y > 380px`), jauh terpisah dari `RamadanFanous` (`h-32` = `128px`) dan `RamadanHilal` (`h-28` = `112px`) di puncak section.
4. **Above-the-Fold Discipline (`1280 × 800`):**
   - Dengan `HeroEditorialIllustration` setinggi `258px` (`344px × 3/4`) di sisi kanan dan teks maksimal 7 kolom di sisi kiri, seluruh elemen Hero (Badge, H1, Subjudul, 2 CTA, dan ilustrasi) tampil utuh di layar `1280×800` tanpa perlu scroll.

#### Micro-Interaction CTA Hero
- Primary CTA (`/kitab`):
  `px-6 py-3 rounded-xl bg-primary hover:bg-primary/90 text-primary-foreground font-semibold text-sm sm:text-base shadow-sm hover:shadow-md hp-card-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`
- Secondary CTA (`/doa`):
  `px-6 py-3 rounded-xl bg-card hover:bg-muted/80 border border-border text-foreground font-semibold text-sm sm:text-base shadow-xs hp-card-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`
*(Menghapus `transition-all` dan menggantinya dengan `.hp-card-lift` agar bebas transisi layout-triggering dan patuh `prefers-reduced-motion`.)*

---

### 2.3 Section 2 — Pilar Pembahasan Utama

- **Outer `<section>`:** `container mx-auto px-4 max-w-6xl hp-reveal`
- **Header Placement (`PillarSectionMotif`):**
  ```tsx
  <div className="text-center max-w-xl mx-auto mb-8">
    <div className="w-36 sm:w-44 h-7 mx-auto mb-2.5 flex items-center justify-center">
      <PillarSectionMotif className="w-full h-full" />
    </div>
    <h2 className="text-2xl font-bold text-foreground tracking-tight">
      Pilar Pembahasan Utama
    </h2>
    <p className="text-xs sm:text-sm text-muted-foreground mt-1.5">
      Topik paling dicari seputar malam pertama, etika hubungan suami istri, dan doa keluarga.
    </p>
  </div>
  ```
- **4 Kartu Pilar:**
  - Grid tetap `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4`.
  - Setiap `<Link>` menambahkan `.hp-card-lift` (menggantikan `transition-all duration-200`) serta `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`.
  - Hover micro-interaction pada chevron panah (`Pelajari Selengkapnya`): tetap halus `group-hover:translate-x-1 transition-transform duration-200 motion-reduce:transform-none`.
  - Ikon kontainer `p-2.5 rounded-xl bg-muted/80`: gunakan `group-hover:scale-[1.03] transition-transform duration-200 motion-reduce:transform-none` (lebih tenang dari `scale-105`).
  - Catatan Scroll-Reveal: `.hp-reveal` dipasang pada `<section>` (dan opsional `.hp-reveal` pada kontainer kartu jika diinginkan reveal bertahap per baris pada layar mobile; untuk desktop 4-kolom sejajar, `.hp-reveal` pada `<section>` menghasilkan kemunculan blok yang bersih tanpa lag scroll).

---

### 2.4 Section 3 — Banner Siklus Haid & Masa Subur Islami

- **Outer `<section>`:** `container mx-auto px-4 max-w-6xl hp-reveal`
- **Banner Container:**
  `relative overflow-hidden rounded-3xl border border-rose-500/30 bg-gradient-to-br from-rose-500/10 via-card to-background p-6 md:p-8 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 md:gap-7`
- **Placement `CycleWellnessIllustration`:**
  - Ditempatkan sebagai **pendamping visual di awal (kiri pada desktop, atas-tengah pada mobile)**, mengapit teks di tengah dan menjaga tombol CTA (`/siklus-haid`) di kanan tetap sangat kontras dan bebas gangguan.
  - Wrapper eksplisit (CLS = 0):
    ```tsx
    <div className="relative w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 aspect-square shrink-0">
      <CycleWellnessIllustration className="w-full h-full" />
    </div>
    ```
  - Blok teks menggunakan `flex-1 min-w-0 space-y-2 text-center md:text-left max-w-2xl`.
  - Tombol CTA (`/siklus-haid`) menggunakan `.hp-card-lift` + `shrink-0 px-6 py-3 rounded-xl bg-primary text-primary-foreground font-semibold text-xs sm:text-sm hover:bg-primary/90 shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`.

---

### 2.5 Section 4 — Untaian Hadits & Fadhilah

- **Outer `<section>`:** `container mx-auto px-4 max-w-6xl hp-reveal`
- **Card Container:**
  `relative overflow-hidden rounded-3xl border border-accent/40 bg-gradient-to-br from-accent/10 via-card to-primary/5 p-6 sm:p-7 md:p-9 shadow-sm`
  *(Padding `p-6 sm:p-7 md:p-9` memberi margin aman dari 4× `TazhibCorner` berukuran `36px` di keempat sudut.)*
- **Placement `HadithManuscriptIllustration` (Zero Clash dengan Tazhib & RubElHizb):**
  - 4× `TazhibCorner` (`size={36}`) tetap berada di 4 sudut kartu (`z-10`).
  - Watermark `RubElHizb` (`w-48 h-48`) tetap berada di pojok **kanan-bawah** (`-right-8 -bottom-8`, `z-0`).
  - `HadithManuscriptIllustration` ditempatkan di **sisi kiri (desktop) / atas-tengah (mobile)** di dalam flex row konten (`relative z-10 flex flex-col md:flex-row items-center gap-5 md:gap-7 justify-between`), sehingga terpisah penuh dari watermark `RubElHizb` di kanan-bawah dan tidak pernah menutupi teks Arab maupun terjemahan.
  - Wrapper eksplisit (CLS = 0):
    ```tsx
    <div className="relative w-28 h-[93px] md:w-32 md:h-[107px] lg:w-36 lg:h-[120px] aspect-[6/5] shrink-0">
      <HadithManuscriptIllustration className="w-full h-full" />
    </div>
    ```
    *(Catatan Tailwind v4: `w-28 md:w-32 lg:w-36 aspect-[6/5] shrink-0` sudah mengunci tinggi secara otomatis via rasio `6/5` tanpa perlu nilai piksel arbitrer!)*
  - Blok teks Hadits menggunakan `flex-1 min-w-0 space-y-3 text-center md:text-left max-w-2xl`.
  - Tombol CTA (`/kitab?bab=11`) menggunakan `.hp-card-lift` + focus-visible ring.

---

### 2.6 Section 5 — Daftar Bab Pilihan

- **Outer `<section>`:** `container mx-auto px-4 max-w-6xl hp-reveal`
- **Header Placement (`ChapterShelfAccent`):**
  ```tsx
  <div className="flex items-center justify-between gap-4 mb-6">
    <div className="flex items-center gap-3.5 min-w-0">
      <div className="w-12 sm:w-14 aspect-[9/7] shrink-0">
        <ChapterShelfAccent className="w-full h-full" />
      </div>
      <div className="min-w-0">
        <h2 className="text-xl sm:text-2xl font-bold text-foreground tracking-tight">
          Daftar Bab Kitab Qurrotul Uyun
        </h2>
        <p className="text-xs sm:text-sm text-muted-foreground mt-0.5">
          Pilih bab untuk mulai membaca syarah dan nadzam lengkap.
        </p>
      </div>
    </div>
    <Link
      href="/kitab"
      className="text-xs sm:text-sm font-semibold text-primary hover:underline hidden sm:inline-flex items-center gap-1 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md px-1"
    >
      <span>Lihat Semua 20 Bab</span>
      <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transform-none">→</span>
    </Link>
  </div>
  ```
- **6 Kartu Bab:**
  - Grid tetap `grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4`.
  - Setiap `<Link>` kartu bab menggunakan `.hp-card-lift` (menggantikan `transition-all duration-200`), `hover:border-primary/50 hover:bg-muted/30 hover:shadow-sm`, dan `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background`.
  - Teks `Baca →` di footer kartu diberi geser mikro halus pada panah (`inline-flex items-center gap-1` dengan panah `group-hover:translate-x-0.5 transition-transform duration-200 motion-reduce:transform-none`).

---

## 3. Spesifikasi Detail 5 Komponen Ilustrasi Vektor (`src/app/_components/homepage-illustrations.tsx`)

### 3.1 Kontrak Modul & Keamanan SVG (Wajib Dipatuhi)
- **Pure React Server Component:** Dilarang keras menuliskan `"use client"`.
- **Shared Type Interface:**
  ```typescript
  export interface HomepageIllustrationProps {
    className?: string;
  }
  ```
- **Named Exports Terkunci (5 Komponen):**
  1. `HeroEditorialIllustration`
  2. `CycleWellnessIllustration`
  3. `HadithManuscriptIllustration`
  4. `PillarSectionMotif`
  5. `ChapterShelfAccent`
- **Atribut Wajib Setiap `<svg>`:**
  - `aria-hidden="true"`
  - `focusable="false"`
  - `viewBox` eksplisit
  - `fill="none"`
  - `xmlns="http://www.w3.org/2000/svg"`
- **Keamanan:** Nol `<script>`, nol `<foreignObject>`, nol URL eksternal (`http://` / `https://`), nol event handler (`onload`, `onclick`, dll.).
- **Prefiks ID `<defs>` Deterministik & Unik (Anti-Konflik DOM):**

| Komponen | Prefiks `<defs>` | Daftar ID `<defs>` |
|---|---|---|
| `HeroEditorialIllustration` | `hp-hero-*` | `hp-hero-glow-rad`, `hp-hero-arch-wash`, `hp-hero-page-grad`, `hp-hero-gold-grad` |
| `CycleWellnessIllustration` | `hp-cycle-*` | `hp-cycle-halo`, `hp-cycle-moon-wash`, `hp-cycle-leaf-wash` |
| `HadithManuscriptIllustration` | `hp-hadith-*` | `hp-hadith-glow`, `hp-hadith-scroll-wash`, `hp-hadith-qalam-grad` |
| `PillarSectionMotif` | `hp-pillar-*` | `hp-pillar-fade-l`, `hp-pillar-fade-r` |
| `ChapterShelfAccent` | `hp-chapter-*` | `hp-chapter-spine-primary`, `hp-chapter-spine-accent` |

---

### 3.2 Matriks Warna Light & Dark Mode (100% CSS Custom Properties)

| Peran Visual | CSS Token | Light Mode (`:root`) | Dark Mode (`.dark`) | Penggunaan pada SVG |
|---|---|---|---|---|
| Garis arsitektur & kitab utama | `var(--primary)` | `#065f46` | `#10b981` | Arch mihrab, tepi kitab, qalam, punggung kitab, roset |
| Aksen emas tazhib & cahaya | `var(--accent)` | `#b45309` | `#f59e0b` | Rehal, hilal, bingkai gulungan, bintang, pita pembatas |
| Hangat pendar halus | `var(--gold-warm)` | `#d97706` | `#fbbf24` | Stop gradien cahaya lembut & bintang keteduhan |
| Permukaan kertas/halaman | `var(--card)` | `#ffffff` | `#171513` | Halaman kitab terbuka, perkamen gulungan hadits |
| Garis bantu tipis | `var(--border)` | `#e7e5e4` | `#292524` | Cincin panduan tipis, garis rak dasar |
| Teks/kaligrafi abstrak | `var(--muted-foreground)` | `#78716c` | `#a8a29e` | Baris teks abstrak halaman kitab (opacity `0.35–0.45`) |
| Fase Haid (Siklus) | `var(--haid-ring)` | `#e11d48` | `#fb7185` | Busur fase haid & halo lembut `CycleWellnessIllustration` |
| Fase Suci (Siklus) | `var(--suci-ring)` | `#059669` | `#34d399` | Busur fase suci & tangkai zaitun `CycleWellnessIllustration` |
| Masa Subur (Siklus) | `var(--fertile-ring)` | `#0d9488` | `#2dd4bf` | Busur masa subur, titik ovulasi & daun aksen |

---

### 3.3 Blueprint Geometri & Lapisan Animasi per Komponen

#### 1. `HeroEditorialIllustration`
- **`viewBox`:** `0 0 360 270` (rasio `4:3`)
- **Kontainer:** `w-[220px] sm:w-[268px] lg:w-[344px] aspect-[4/3]`
- **Struktur Lapisan (Bawah → Atas):**
  1. **Ambient Halo (`.hp-ambient-breathe`):** `<circle cx="180" cy="138" r="102" fill="url(#hp-hero-glow-rad)" />` dengan gradien radial `var(--accent)` (`stopOpacity="0.14"` → `"0.04"` → `"0"`).
  2. **Lengkung Mihrab Tipis (Statis):**
     - Lengkung luar ogee/pointed arch simetris di `x=180` (`M 78 236 V 126 C 78 78 122 44 180 26 C 238 44 282 78 282 126 V 236`), `fill="url(#hp-hero-arch-wash)"` (`var(--primary)` `0.11` → `0.02`), `stroke="var(--primary)"`, `strokeWidth="1.4"`, `strokeOpacity="0.55"`.
     - Lengkung paralel dalam inset `10px` (`M 88 236 V 128 C 88 86 128 56 180 39 C 232 56 272 86 272 128 V 236`), `stroke="var(--accent)"`, `strokeWidth="0.9"`, `strokeOpacity="0.45"`, `strokeDasharray="3 3"` pada bagian atas atau garis solid halus.
     - Dua sudut kanan-atas & kiri-atas (`x < 78`, `x > 282`, `y < 80`) dibiarkan bersih agar harmoni sempurna dengan `RamadanHilal` & `RamadanFanous`.
  3. **Aksen Hilal & Bintang 8-Penjuru (`.hp-ambient-float` hanya pada grup kecil ini):**
     - Tali gantung tipis dari puncak dalam arch `(180, 39)` ke `(180, 62)` (`stroke="var(--accent)"`, `strokeWidth="0.9"`, `strokeOpacity="0.55"`).
     - Bulan sabit tipis + bintang keteduhan 8-penjuru mungil berpusat di `(180, 78)` (`stroke="var(--gold-warm)"`, `strokeWidth="1.25"`, soft fill `url(#hp-hero-gold-grad)` `fillOpacity="0.22"`).
  4. **Kitab Terbuka di Atas Rehal (Statis, Fokus Utama):**
     - **Rehal (Penyangga X Klasik):** Berada di `y=192..228`, kaki silang rapi dari `(136, 228)` ke `(208, 194)` dan `(224, 228)` ke `(152, 194)`, `stroke="var(--accent)"`, `strokeWidth="1.45"`, fill wash `var(--accent)` `fillOpacity="0.10"`.
     - **Lembaran Kitab Terbuka:** Berpusat di punggung `(180, 194)`, melengkung simetris ke kiri (`x=106, y=136..188`) dan kanan (`x=254, y=136..188`), `fill="var(--card)"`, `stroke="var(--primary)"`, `strokeWidth="1.45"`.
     - **Tumpukan Halaman Bawah:** 2 lengkung tipis di bawah tepi halaman (`strokeWidth="0.9"`, `strokeOpacity="0.45"`) memberi kesan ketebalan kitab klasik.
     - **Detail Halaman Kiri:** 4 baris garis teks editorial pendek (`stroke="var(--muted-foreground)"`, `strokeWidth="1.1"`, `strokeOpacity="0.35"`, `strokeLinecap="round"`).
     - **Detail Halaman Kanan:** Bingkai lengkung tazhib mini (`stroke="var(--accent)"`, `strokeWidth="0.95"`, `strokeOpacity="0.55"`) + 3 garis kaligrafi abstrak (`stroke="var(--primary)"`, `strokeOpacity="0.45"`).
     - **Pita Pembatas:** Kurva halus menjuntai dari punggung kitab `(180, 194)` ke `(183, 218)` dalam `var(--accent)`.
  5. **Titik Cahaya & Garis Dasar Horizon (Statis + 1 bintang kecil `.hp-ambient-float`):**
     - 2 bintang 4-penjuru mungil di `(104, 102)` dan `(256, 110)` (`fill="var(--gold-warm)"`, `fillOpacity="0.65"`).
     - Garis dasar tipis `x=56..304, y=236` (`stroke="var(--primary)"`, `strokeOpacity="0.30"`, `strokeWidth="1.1"`), dilengkapi 2 titik simpul berlian kecil di ujungnya.

---

#### 2. `CycleWellnessIllustration`
- **`viewBox`:** `0 0 180 180` (rasio `1:1`)
- **Kontainer:** `w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 aspect-square`
- **Struktur Lapisan (Bawah → Atas):**
  1. **Soft Halo (`.hp-ambient-breathe`):** `<circle cx="90" cy="90" r="72" fill="url(#hp-cycle-halo)" />` (`var(--haid-ring)` opacity `0.12` → `var(--fertile-ring)` opacity `0.05` → `0`).
  2. **Cincin Panduan Dasar (Statis):** `<circle cx="90" cy="90" r="58" stroke="var(--border)" strokeWidth="1.1" strokeDasharray="3 4" />`.
  3. **3 Busur Cincin Fase Siklus Syar'i (Statis, `r="58"`, `strokeWidth="3.2"`, `strokeLinecap="round"`):**
     - **Busur Fase Haid (Kiri-Atas):** Menggunakan `stroke="var(--haid-ring)"` (`strokeOpacity="0.88"`), titik penanda kecil `r="3.2"` di pangkal busur.
     - **Busur Fase Suci (Bawah):** Menggunakan `stroke="var(--suci-ring)"` (`strokeOpacity="0.78"`).
     - **Busur Masa Subur / Fertile (Kanan-Atas):** Menggunakan `stroke="var(--fertile-ring)"` (`strokeOpacity="0.88"`), dilengkapi titik puncak ovulasi ganda (ring tipis `r="6"` opacity `0.35` + titik inti `r="2.8"` solid `var(--fertile-ring)`).
  4. **Bulan Sabit Lembut (Statis):** Di kuadran dalam kiri-atas sekitar `(76, 76)`, `stroke="var(--haid-ring)"` (`strokeWidth="1.4"`, `strokeOpacity="0.8"`), `fill="url(#hp-cycle-moon-wash)"` (`fillOpacity="0.16"`).
  5. **Siluet Tangkai Daun Zaitun Botani (Statis):** Melengkung anggun dari `(56, 126)` naik melintas tengah ke `(122, 86)` dengan 5 helai daun lancip simetris lembut (`stroke="var(--suci-ring)"`, `strokeWidth="1.3"`, fill wash `url(#hp-cycle-leaf-wash)` memadukan `var(--suci-ring)` dan `var(--fertile-ring)` opacity `0.15`).
  6. **Titik Bintang Fase Halus (`.hp-ambient-float` pada grup bintang kecil):** 2 bintang 4-penjuru mungil di `(138, 42)` dan `(42, 54)` dalam `var(--fertile-ring)` dan `var(--haid-ring)` opacity `0.6`.

---

#### 3. `HadithManuscriptIllustration`
- **`viewBox`:** `0 0 180 150` (rasio `6:5`)
- **Kontainer:** `w-28 md:w-32 lg:w-36 aspect-[6/5]`
- **Struktur Lapisan (Bawah → Atas):**
  1. **Warm Gold Glow (`.hp-ambient-breathe`):** `<circle cx="90" cy="75" r="60" fill="url(#hp-hadith-glow)" />` (`var(--accent)` opacity `0.13` → `0`).
  2. **Gulungan Manuskrip Klasik Terbuka (Statis):**
     - Badan perkamen utama (`x=28..136, y=36..114`), `fill="var(--card)"`, wash lembut `url(#hp-hadith-scroll-wash)` (`var(--accent)` `0.10` → `0.02`), border `stroke="var(--accent)"` `strokeWidth="1.4"`.
     - Batang gulungan kiri (`x=20..30, y=30..120`, ujung bulat/finial di atas-bawah) dan gulungan kanan (`x=134..144, y=30..120`), `stroke="var(--accent)"` `strokeWidth="1.35"`, fill `var(--accent)` `fillOpacity="0.14"`.
     - Garis bingkai dalam halus inset `7px` (`stroke="var(--accent)"`, `strokeWidth="0.8"`, `strokeOpacity="0.45"`).
  3. **Garis Kaligrafi Abstrak & Stempel Mini (Statis):**
     - 3 baris garis melengkung tenang sejajar kanan (nuansa khat naskhi abstrak) di `y=56, 72, 88` (`stroke="var(--primary)"`, `strokeWidth="1.35"`, `strokeOpacity="0.65"`, `strokeLinecap="round"`) + 3 titik harakat/diakritik mungil di atas garis (`fill="var(--accent)"`, `fillOpacity="0.7"`).
     - Segel bintang 8-penjuru mini di sudut kiri-bawah perkamen `(44, 100)` (`stroke="var(--accent)"`, `strokeWidth="0.9"`, `strokeOpacity="0.6"`).
  4. **Pena *Qalam* Bambu Miring Anggun (Statis dengan 2 percikan bintang `.hp-ambient-float`):**
     - Pena *qalam* klasik memiring diagonal dari mata pena lancip `(118, 104)` naik ke gagang `(160, 28)`, `stroke="var(--primary)"` `strokeWidth="1.4"`, `fill="url(#hp-hadith-qalam-grad)"` (`var(--primary)` `0.16` → `var(--accent)` `0.16`).
     - Belahan mata pena *qalam* (chiseled nib) di `(118, 104)` beraksen `var(--accent)`.
     - Grup kecil `.hp-ambient-float`: 2 percikan bintang 4-penjuru mungil di `(154, 72)` dan `(32, 22)` (`fill="var(--gold-warm)"`, `fillOpacity="0.7"`).

---

#### 4. `PillarSectionMotif`
- **`viewBox`:** `0 0 180 28` (rasio kompak ~`6.4:1`)
- **Kontainer:** `w-36 sm:w-44 h-7`
- **Struktur Lapisan (Seluruhnya Statis — Fokus pada Tajuk Section):**
  1. **Sayap Garis Meruncing:** Garis horizontal kiri `(8, 14) → (68, 14)` memakai `stroke="url(#hp-pillar-fade-l)"` dan kanan `(112, 14) → (172, 14)` memakai `stroke="url(#hp-pillar-fade-r)"` (`var(--primary)`, `strokeWidth="1.2"`, `strokeLinecap="round"`).
  2. **Lengkung Ornamental Simetris:** Kurva halus mengapit roset di kiri (`M 78 14 C 72 8 62 8 54 14`) dan kanan (`M 102 14 C 108 8 118 8 126 14`), `stroke="var(--accent)"`, `strokeWidth="1.05"`, `strokeOpacity="0.7"`.
  3. **Roset Tengah 8-Penjuru Minimalis:** Berpusat di `(90, 14)`: dua bujur sangkar `9×9` (0° dan 45°), `stroke="var(--primary)"` `strokeWidth="1.2"`, fill lembut `var(--primary)` `fillOpacity="0.10"`, serta titik inti berlian/bulat `r="1.8"` `fill="var(--accent)"`.
  4. **Manik Samping:** 2 titik kecil di `(46, 14)` dan `(134, 14)` (`r="1.3"`, `fill="var(--accent)"`, `fillOpacity="0.65"`).

---

#### 5. `ChapterShelfAccent`
- **`viewBox`:** `0 0 72 56` (rasio kompak `9:7`)
- **Kontainer:** `w-12 sm:w-14 aspect-[9/7]`
- **Struktur Lapisan (Seluruhnya Statis — Identitas Pustaka Kitab):**
  1. **Garis Rak Dasar:** `M 6 48 H 66`, `stroke="var(--primary)"`, `strokeWidth="1.4"`, `strokeOpacity="0.45"`, `strokeLinecap="round"`.
  2. **4 Punggung Kitab Klasik Berderet di Atas Rak (`y=48`):**
     - **Kitab 1 (Kiri):** `rect x="11" y="16" width="10" height="32" rx="1.8"`, `fill="url(#hp-chapter-spine-primary)"`, `stroke="var(--primary)"` `strokeWidth="1.3"`, 2 garis pita horizontal di `y=22` & `y=41`.
     - **Kitab 2 (Tengah-Utama, Tertinggi):** `rect x="23" y="11" width="12" height="37" rx="2"`, `fill="url(#hp-chapter-spine-accent)"`, `stroke="var(--accent)"` `strokeWidth="1.35"`, medali belah ketupat kecil di tengah punggung `(29, 29)`, dan pita pembatas geometris mungil menyembul di atas `(29, 6..11)`.
     - **Kitab 3 (Kanan-Tegak):** `rect x="37" y="18" width="9" height="30" rx="1.8"`, `fill="var(--primary)"` `fillOpacity="0.09"`, `stroke="var(--primary)"` `strokeWidth="1.3"`, 2 garis pita tipis.
     - **Kitab 4 (Miring Lembut -13°):** `<g transform="rotate(-13 52 48)">` berisi `rect x="49" y="17" width="9" height="31" rx="1.8"`, `fill="var(--accent)"` `fillOpacity="0.08"`, `stroke="var(--primary)"` `strokeWidth="1.25"`, `strokeOpacity="0.75"`.

---

## 4. Spesifikasi Koreografi Animasi CSS (`src/app/globals.css`)

Disusun mengacu pada **Modern Web Guidance** (compositor-only, opt-in via `@media (prefers-reduced-motion: no-preference)`, dan progressive enhancement CSS View Timeline via `@supports`).

### 4.1 Aturan Arsitektur CSS
1. **Default Static State (Aksesibilitas & Fallback Tanpa JS):**
   - Di luar `@media (prefers-reduced-motion: no-preference)`, kelas `.hp-enter`, `.hp-reveal`, `.hp-ambient-float`, dan `.hp-ambient-breathe` **tidak menyetel `opacity: 0`** ataupun `transform`. Semua konten langsung terlihat penuh pada posisi akhir (`opacity: 1`).
   - `.hp-card-lift` di luar media query hanya men-transisikan warna border/shadow/latar (umpan balik non-spasial tetap aktif untuk pengguna reduced motion), sedangkan pergeseran vertikal `translateY(-2px)` hanya aktif di dalam `@media (prefers-reduced-motion: no-preference)`.
2. **100% Compositor-Only Keyframes:**
   - Seluruh 4 `@keyframes` baru (`hp-fade-up`, `hp-gentle-float`, `hp-soft-breathe`, `hp-scroll-reveal`) **hanya** memodifikasi `opacity` dan `transform`. Tidak ada properti layout/paint (`top`, `left`, `width`, `height`, `margin`, `padding`, `filter`, `box-shadow` di dalam keyframe).
3. **Urutan Deklarasi Scroll-Driven Animation Wajib:**
   - Properti `animation-timeline: view();` dan `animation-range: entry 0% entry 28%;` **WAJIB** ditulis **SETELAH** shorthand `animation:` agar tidak di-reset oleh shorthand CSS.
   - Harus dibungkus di dalam `@supports ((animation-timeline: view()) and (animation-range: entry))` (menyertakan cek `animation-range: entry` untuk menyaring browser berdukungan parsial).
4. **SVG Transform Origin Guard:**
   - `.hp-ambient-float` dan `.hp-ambient-breathe` menyertakan `transform-box: fill-box; transform-origin: center;` agar `scale(1.03)` dan `translateY(-4px)` pada elemen `<g>` / `<circle>` SVG berpusat akurat di titik tengah bentuknya sendiri (bukan titik `(0,0)` kanvas SVG).

### 4.2 Exact CSS Specification (Siap Tambah di Akhir `src/app/globals.css`)

```css
/* ============================================================================
 * Homepage Calm Editorial Motion System (TASK-004)
 * - Default state is static & visible (opacity: 1)
 * - All spatial motion is opt-in via prefers-reduced-motion: no-preference
 * - 100% compositor-only keyframes (opacity & transform)
 * ============================================================================ */

/* Non-spatial visual feedback remains active even with reduced motion */
.hp-card-lift {
  transition-property: border-color, box-shadow, background-color;
  transition-duration: 220ms;
  transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: no-preference) {
  @keyframes hp-fade-up {
    from {
      opacity: 0;
      transform: translateY(10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @keyframes hp-gentle-float {
    0%,
    100% {
      transform: translateY(0);
    }
    50% {
      transform: translateY(-4px);
    }
  }

  @keyframes hp-soft-breathe {
    0%,
    100% {
      opacity: 0.72;
      transform: scale(1);
    }
    50% {
      opacity: 1;
      transform: scale(1.03);
    }
  }

  @keyframes hp-scroll-reveal {
    from {
      opacity: 0.15;
      transform: translateY(12px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  /* 1x Calm Hero Entrance (<= 600ms, displacement <= 10px) */
  .hp-enter {
    animation: hp-fade-up 520ms cubic-bezier(0.22, 1, 0.36, 1) both;
  }

  .hp-delay-1 {
    animation-delay: 70ms;
  }

  .hp-delay-2 {
    animation-delay: 140ms;
  }

  .hp-delay-3 {
    animation-delay: 210ms;
  }

  /* Ultra-subtle ambient accents (SVG sub-layers only) */
  .hp-ambient-float {
    transform-box: fill-box;
    transform-origin: center;
    animation: hp-gentle-float 7s ease-in-out infinite;
  }

  .hp-ambient-breathe {
    transform-box: fill-box;
    transform-origin: center;
    animation: hp-soft-breathe 6.5s ease-in-out infinite;
  }

  /* Subtle elevation lift on interactive cards & CTA buttons */
  .hp-card-lift {
    transition-property: transform, border-color, box-shadow, background-color;
    transition-duration: 220ms;
    transition-timing-function: cubic-bezier(0.22, 1, 0.36, 1);
  }

  .hp-card-lift:hover,
  .hp-card-lift:focus-visible {
    transform: translateY(-2px);
  }

  /* Progressive CSS View Timeline Scroll-Reveal (zero JS, static fallback) */
  @supports ((animation-timeline: view()) and (animation-range: entry)) {
    .hp-reveal {
      animation: hp-scroll-reveal linear both;
      animation-timeline: view();
      animation-range: entry 0% entry 28%;
    }
  }
}
```

### 4.3 Tabel Audit Timing & Kepatuhan Batas PRD

| Utility Class | Durasi / Periode | Displacement / Scale | Easing | Pengulangan | Status Batas PRD |
|---|---|---|---|---|---|
| `.hp-enter` | `520ms` | `translateY(10px -> 0)`, `opacity(0 -> 1)` | `cubic-bezier(0.22, 1, 0.36, 1)` | `1x` (`both`) | PASS (`<= 600ms`, `<= 12px`) |
| `.hp-delay-1..3` | `70ms / 140ms / 210ms` | — | — | — | PASS (total `<= 250ms`) |
| `.hp-ambient-float` | `7s` | `translateY(0 -> -4px -> 0)` | `ease-in-out` | `infinite` (hanya sub-elemen SVG kecil) | PASS (`>= 6s`, `<= 4px`) |
| `.hp-ambient-breathe` | `6.5s` | `scale(1 -> 1.03)`, `opacity(0.72 -> 1)` | `ease-in-out` | `infinite` (hanya halo SVG lembut) | PASS (`>= 6s`, `<= 1.03`, no blink) |
| `.hp-reveal` | Scroll-driven (`entry 0%` – `entry 28%`) | `translateY(12px -> 0)`, `opacity(0.15 -> 1)` | `linear` (dipetakan scroll progress) | Scroll-linked | PASS (`@supports` gated, fallback statis `opacity: 1`) |
| `.hp-card-lift` | `220ms` | `translateY(0 -> -2px)` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hover / Focus-visible | PASS (`<= 250ms`, no `transition: all`) |

---

## 5. Checklist Validasi Pra-Handoff (7 Dimensi Kualitas UI)

- [x] **1. Hierarki & Keterbacaan:** Ilustrasi berfungsi sebagai jangkar editorial sekunder; headline, teks Arab, dan tombol CTA tetap dominan dan tidak pernah tertutup.
- [x] **2. Konsistensi Design System:** 100% warna SVG berasal dari CSS variables existing di `src/app/globals.css`; garis `1.2–1.5px` harmonis dengan `TazhibCorner`, `RubElHizb`, dan `IslamicDivider`.
- [x] **3. Responsivitas & Safe-Zone:** Tervalidasi untuk mobile (`375px`) dan desktop (`1280px+`), termasuk pemisahan layer `z-0`/`z-10` dan jarak aman dari `RamadanHilal` & `RamadanFanous` saat `?ramadan=true`.
- [x] **4. Stabilitas Layout (CLS = 0.000):** Kelima ilustrasi memakai `viewBox` eksplisit serta wrapper dengan `w-*` + `aspect-*` / `h-*` tetap.
- [x] **5. Kinerja & Compositor Discipline:** Nol library baru, 100% Server Components, 100% keyframe compositor-only (`opacity`, `transform`), tanpa `transition: all`.
- [x] **6. Aksesibilitas (WCAG & Reduced Motion):** Setiap `<svg>` memiliki `aria-hidden="true"` dan `focusable="false"`; semua fokus interaktif memakai `:focus-visible` ring; semua gerak opt-in via `@media (prefers-reduced-motion: no-preference)`.
- [x] **7. Keamanan SVG:** Prefiks ID `<defs>` unik per komponen (`hp-hero-*`, `hp-cycle-*`, `hp-hadith-*`, `hp-pillar-*`, `hp-chapter-*`), bebas `<script>`, `<foreignObject>`, URL eksternal, dan atribut `on*`.

---

## 6. Handoff Instruksi Singkat untuk Fiqry (Frontend Build)

1. Buat `src/app/_components/homepage-illustrations.tsx` (tanpa `"use client"`) berisi 5 named exports sesuai Section 3.
2. Tambahkan blok CSS Section 4.2 di bagian bawah `src/app/globals.css` (pertahankan seluruh rule existing termasuk `animate-lantern-sway`).
3. Integrasikan 5 ilustrasi dan utility classes (`.hp-enter`, `.hp-delay-1..3`, `.hp-reveal`, `.hp-card-lift`) ke `src/app/page.tsx` sesuai Section 2, sambil menjaga logika `isRamadhan` dan seluruh konten/link tetap utuh.
4. Uji cepat visual di Light/Dark mode serta `/?ramadan=true` dan `/?ramadan=false` pada viewport `375px` dan `1280px`.
