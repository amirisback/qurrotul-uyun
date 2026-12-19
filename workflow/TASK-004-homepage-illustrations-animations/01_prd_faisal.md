# TASK-004: Ilustrasi Editorial & Animasi Halus Homepage - Product Requirement Document (PRD)

> **Feature:** Ilustrasi Editorial Islami & Animasi Mikro Halus pada Homepage  
> **Task ID:** `TASK-004-homepage-illustrations-animations`  
> **Author:** Faisal (Product Manager & Business Analyst)  
> **Date:** 2026-12-19  
> **Status:** ALIGNED & FROZEN FOR EXECUTION  
> **Target Release:** Qurrotul Uyun Web & PWA v1.5.0  
> **Target Paths:** `src/app/_components/homepage-illustrations.tsx`, `src/app/globals.css`, `src/app/page.tsx`

---

## 1. Ringkasan Eksekutif & Tujuan Bisnis

### 1.1 Pernyataan Masalah (Problem Statement)
Homepage Qurrotul Uyun (`src/app/page.tsx`) sudah memiliki struktur informasi yang solid (Hero, 4 Pilar Pembahasan Utama, Banner Fitur Siklus Haid, Untaian Hadits & Fadhilah, serta Daftar Bab Pilihan) dan ornamen geometris dasar (`islamic-ornaments.tsx`). Namun, terdapat tiga celah pengalaman visual:

1. **Dominasi Teks Tanpa Jangkar Visual Editorial:** Bagian Hero dan Banner Fitur Siklus Haid saat ini hanya mengandalkan blok teks dan gradien polos. Pada luar musim Ramadan (`isRamadhan === false`), area Hero terasa datar dan kurang memancarkan kehangatan visual kitab fiqih keluarga Islami.
2. **Banner Fitur Siklus Haid Kurang Terilustrasi:** Kartu highlight `/siklus-haid` sudah memakai aksen rose/emerald, tetapi belum memiliki ilustrasi pendamping yang merepresentasikan siklus alami, ketenangan, dan kesehatan wanita secara sopan dan informatif.
3. **Ketiadaan Gerak Mikro yang Hidup Namun Tenang:** Transisi halaman dan kemunculan konten terasa statis. Pengguna meminta animasi pendukung yang membuat antarmuka terasa lebih halus dan modern, namun tegas menolak gaya berlebihan ("tidak lebay", tanpa efek memantul keras, berkedip, atau mengganggu fokus membaca).

### 1.2 Tujuan Bisnis & Produk
1. **Memperkuat Identitas Editorial Islami:** Menambahkan 5 ilustrasi vektor SVG bespoke yang bersih, kontemporer, dan sopan sesuai karakter fiqih keluarga Qurrotul Uyun.
2. **Menghadirkan Gerak Mikro yang Tenang (Calm Motion):** Menyediakan animasi halus berkinerja tinggi murni dengan CSS modern (entrance Hero 1 kali, ambient motion sangat lembut, hover micro-interaction presisi, dan progressive CSS scroll-reveal) tanpa menambah satu pun library pihak ketiga.
3. **Menjaga Ketenangan Baca, Performa, dan Aksesibilitas:** Mempertahankan arsitektur Server Component (zero client JS tambahan), CLS 0.000, kepatuhan ketat terhadap `prefers-reduced-motion`, dan harmoni penuh di Light Mode maupun Dark Mode.

### 1.3 Target Persona
1. **Pembaca Kajian Keluarga (Pria & Wanita, 22-40 tahun):** Membuka homepage dari smartphone atau laptop untuk langsung mencari bab adab pernikahan, doa harian, atau pelacak siklus haid. Membutuhkan tampilan yang teduh, rapi, terpercaya, dan tidak penuh distraksi visual.
2. **Pengguna Sensitif Gerak (Reduced Motion Users):** Mengaktifkan pengaturan "Reduce Motion" di OS/browser. Membutuhkan halaman yang tampil seketika tanpa gerak paksa atau efek melayang.

### 1.4 Metrik Keberhasilan
- **Zero New Dependencies:** Tidak ada penambahan paket pada `package.json` (tetap 0 library animasi eksternal).
- **Zero Client JS Overhead:** `src/app/page.tsx` dan `src/app/_components/homepage-illustrations.tsx` tetap murni React Server Components tanpa direktif `"use client"`.
- **Stabilitas Visual:** Cumulative Layout Shift (CLS) = 0.000 pada mobile (375px) dan desktop (1280px+).
- **Kinerja Animasi:** 100% keyframe animasi baru hanya memodifikasi properti compositor-only (`opacity`, `transform`).
- **Kecepatan & Gerbang Kualitas:** `bun run lint`, `bun run build`, dan seluruh unit test `vitest` lulus 100%.

---

## 2. User Stories

- **US-01 (Kehangatan Visual Hero):** Sebagai pengunjung homepage, saya ingin melihat ilustrasi vektor Islami bertema kitab terbuka dan keteduhan di area Hero, agar kesan pertama aplikasi terasa hangat, rapi, dan berwibawa baik di bulan Ramadan maupun di luar Ramadan.
- **US-02 (Visual Pendamping Siklus Haid):** Sebagai pengguna fitur Fiqih Wanita, saya ingin melihat ilustrasi botani dan fase bulan yang elegan pada banner Pelacak Siklus Haid & Masa Subur, agar fitur mudah dikenali secara visual dengan nuansa sopan dan menenangkan.
- **US-03 (Aksen Manuskrip Hadits & Bagian Konten):** Sebagai pembaca kutipan hadits dan daftar bab, saya ingin melihat ilustrasi aksen manuskrip/qalam pada kartu Hadits serta micro-motif halus pada judul bagian Pilar dan Daftar Bab, agar setiap section memiliki ritme editorial yang terstruktur tanpa menutupi teks.
- **US-04 (Animasi Halus & Tidak Berlebihan):** Sebagai pengguna web mobile dan desktop, saya ingin merasakan transisi masuk Hero yang cepat dan halus, gerak ambient yang nyaris tak mengganggu, serta umpan balik hover yang responsif saat menunjuk kartu dan tombol, sehingga halaman terasa hidup tanpa terasa norak.
- **US-05 (Kepatuhan Aksesibilitas & Mode Tema):** Sebagai pengguna Dark Mode atau pengguna dengan `prefers-reduced-motion: reduce`, saya ingin seluruh ilustrasi tetap harmonis kontrasnya di kedua mode tema dan seluruh animasi otomatis berhenti saat preferensi pengurangan gerak aktif.

---

## 3. Scope & Batasan (YAGNI Scoping)

### 3.1 In Scope: Ilustrasi Vektor Bespoke (5 Komponen SVG)
Seluruh ilustrasi dibuat sebagai inline bespoke SVG bersih di `src/app/_components/homepage-illustrations.tsx`:

1. **`HeroEditorialIllustration` (Hero Section):**
   - Tema: Gerbang lengkung mihrab minimalis, kitab klasik terbuka di atas siluet rehal, pancaran cahaya lembut, serta bintang geometri/sabit tipis sebagai representasi keteduhan *Sakinah*.
   - Penempatan: Mendukung komposisi Hero secara proporsional tanpa menggeser fokus headline/CTA dan tanpa bertabrakan dengan ornamen musiman `RamadanHilal` / `RamadanFanous` saat `isRamadhan === true`.
2. **`CycleWellnessIllustration` (Banner Siklus Haid & Masa Subur):**
   - Tema: Lingkaran fase bulan minimalis yang menyatu dengan tangkai daun zaitun/botani lembut, memakai token warna tema siklus (`--haid-ring`, `--suci-ring`, `--fertile-ring`).
   - Penempatan: Mendampingi blok teks pada kartu banner `/siklus-haid` (terlihat rapi di desktop maupun mobile tanpa memakan tinggi layar berlebih).
3. **`HadithManuscriptIllustration` (Kartu Untaian Hadits & Fadhilah):**
   - Tema: Gulungan manuskrip klasik, pena kalam (*qalam*), dan aksen pendar emas lembut dalam palet `--accent` dan `--primary`.
   - Penempatan: Memperkaya sisi visual kartu Hadits tanpa bertumpuk dengan watermark `RubElHizb` di pojok kanan bawah atau menutupi teks Arab.
4. **`PillarSectionMotif` (Header Pilar Pembahasan Utama):**
   - Tema: Micro-motif simetris lengkung Islami dan roset kecil di atas/samping tajuk "Pilar Pembahasan Utama".
   - Penempatan: Dekorasi tipis berproporsi kecil yang mempertegas hirarki judul section.
5. **`ChapterShelfAccent` (Header Daftar Bab Pilihan):**
   - Tema: Micro-ilustrasi susunan kitab klasik ringkas dan penanda halaman geometris.
   - Penempatan: Mendampingi tajuk "Daftar Bab Kitab Qurrotul Uyun" untuk memperkuat identitas pustaka kitab.

### 3.2 In Scope: Sistem Animasi Halus ("Mendukung Tapi Ga Lebay")
Seluruh animasi didefinisikan di `src/app/globals.css` dengan prinsip *calm editorial motion*:

1. **Micro-Entrance Hero (1x saat load):**
   - Muncul halus dari bawah ke posisi akhir (`translateY(10px)` ke `translateY(0)`, `opacity: 0` ke `1`).
   - Durasi maksimal `<= 600ms` (target `520ms`), kurva easing `cubic-bezier(0.22, 1, 0.36, 1)`.
   - Stagger lembut antar blok Hero (`0ms`, `70ms`, `140ms`, `210ms`) dan hanya berjalan 1 kali (`forwards` / `both`).
2. **Subtle Ambient Breathing / Float (Sangat Pelan):**
   - Hanya diterapkan pada 1-2 elemen aksen ilustrasi (misalnya pendar cahaya lembut atau gerak melayang sangat pelan pada ilustrasi Hero/Siklus).
   - Amplitudo sangat kecil (`<= 4px` vertikal atau scale `1.00` ke `1.03`), periode panjang (`6.5s` hingga `7.5s`), tanpa kedip (*no blink/flash*), tanpa rotasi cepat.
3. **Hover Micro-Interactions Halus:**
   - Kartu Pilar, kartu Daftar Bab, dan tombol CTA mendapatkan transisi elevasi mikro (`translateY(-2px)`), pergeseran panah halus, dan perubahan border/shadow berdurasi `200ms-220ms`.
4. **Progressive Scroll-Reveal Antar Section (CSS View Timeline):**
   - Menggunakan `@supports ((animation-timeline: view()) and (animation-range: entry))` di dalam `@media (prefers-reduced-motion: no-preference)`.
   - Berjalan murni di compositor browser tanpa IntersectionObserver atau JavaScript runtime.
   - Browser yang belum mendukung `animation-timeline: view()` langsung menampilkan konten secara statis dengan `opacity: 1` (zero broken state).

### 3.3 Out of Scope (YAGNI)
- Instalasi library animasi pihak ketiga (`framer-motion`, `motion`, `gsap`, `lottie-react`, `aos`, dll.).
- Konversi `src/app/page.tsx` atau komponen ilustrasi menjadi Client Component (`"use client"`).
- Efek visual agresif: parallax berat, 3D tilt mouse-tracking, partikel konfeti, neon glow berkedip, bounce elastis, atau animasi teks mengetik (typewriter).
- Penambahan ilustrasi raster PNG/WebP eksternal yang memperbesar payload jaringan.
- Perubahan halaman lain di luar Homepage (`/kitab`, `/doa`, `/siklus-haid`, `/panduan-waktu`, `/tentang`).

---

## 4. Spesifikasi Teknis & Contract Freeze (Phase 2 Alignment)

### 4.1 Kontrak File Komponen: `src/app/_components/homepage-illustrations.tsx`
- **Tipe Komponen:** Pure React Server Components (dilarang mencantumkan `"use client"`).
- **Antarmuka Props Bersama:**
  ```typescript
  export interface HomepageIllustrationProps {
    className?: string;
  }
  ```
- **Daftar Named Exports Terkunci:**
  1. `HeroEditorialIllustration(props: HomepageIllustrationProps)`
  2. `CycleWellnessIllustration(props: HomepageIllustrationProps)`
  3. `HadithManuscriptIllustration(props: HomepageIllustrationProps)`
  4. `PillarSectionMotif(props: HomepageIllustrationProps)`
  5. `ChapterShelfAccent(props: HomepageIllustrationProps)`
- **Standar SVG Wajib:**
  - Setiap `<svg>` wajib memiliki `aria-hidden="true"`, `focusable="false"`, dan `viewBox` eksplisit.
  - Seluruh ID di dalam `<defs>` (seperti `linearGradient`, `radialGradient`, `clipPath`) wajib menggunakan prefiks unik per komponen (`hp-hero-*`, `hp-cycle-*`, `hp-hadith-*`, `hp-pillar-*`, `hp-chapter-*`) agar tidak terjadi tabrakan ID pada DOM.
  - Warna menggunakan `currentColor` atau CSS custom properties existing (`var(--primary)`, `var(--accent)`, `var(--haid-ring)`, `var(--suci-ring)`, `var(--fertile-ring)`, `var(--border)`, `var(--card)`) agar selaras otomatis pada Light dan Dark Mode.
  - Dilarang keras memuat elemen `<script>`, `foreignObject`, URL eksternal (`http://`, `https://`), atau atribut event handler (`onload`, `onclick`, dsb.).

### 4.2 Kontrak Utility Classes CSS: `src/app/globals.css`
Seluruh animasi baru wajib bersifat opt-in di dalam `@media (prefers-reduced-motion: no-preference)` dan hanya menganimasikan `opacity` dan `transform`:

| Utility Class | Keyframe | Properti Dianimasikan | Parameter Terkunci | Kegunaan |
|---|---|---|---|---|
| `.hp-enter` | `hp-fade-up` | `opacity`, `transform` | `520ms cubic-bezier(0.22, 1, 0.36, 1) both`, `translateY(10px) -> 0` | Entrance 1x elemen Hero |
| `.hp-delay-1` | - | `animation-delay` | `70ms` | Stagger blok Hero ke-2 |
| `.hp-delay-2` | - | `animation-delay` | `140ms` | Stagger blok Hero ke-3 |
| `.hp-delay-3` | - | `animation-delay` | `210ms` | Stagger blok Hero ke-4 |
| `.hp-ambient-float` | `hp-gentle-float` | `transform` | `7s ease-in-out infinite`, `translateY(0) -> -4px -> 0` | Gerak melayang ultra-halus aksen ilustrasi |
| `.hp-ambient-breathe` | `hp-soft-breathe` | `opacity`, `transform` | `6.5s ease-in-out infinite`, `scale(1) -> 1.03`, `opacity 0.72 -> 1` | Pendar napas halus aksen cahaya SVG |
| `.hp-reveal` | `hp-scroll-reveal` | `opacity`, `transform` | Dalam `@supports ((animation-timeline: view()) and (animation-range: entry))`, `entry 0%` ke `entry 28%`, `translateY(12px) -> 0`, `opacity 0.15 -> 1` | Progressive scroll-reveal section Homepage |
| `.hp-card-lift` | - | `transform`, `border-color`, `box-shadow` | Transisi `220ms cubic-bezier(0.22, 1, 0.36, 1)`, hover `translateY(-2px)` | Micro-interaction kartu Pilar & Bab |

### 4.3 Kontrak Integrasi: `src/app/page.tsx`
- Tetap berstatus `async` Server Component tanpa `"use client"`.
- Mempertahankan logika `searchParams?.ramadan` dan `isRamadanSeason()` beserta seluruh ornamen musiman (`RamadanHilal`, `RamadanFanous`, `RamadanPillBadge`).
- Mengimpor 5 komponen ilustrasi dari `@/app/_components/homepage-illustrations`.
- Menerapkan kelas `.hp-enter` + `.hp-delay-*` pada elemen Hero, `.hp-reveal` pada section di bawah fold (Pilar, Banner Siklus Haid, Hadits, Daftar Bab), dan `.hp-card-lift` pada kartu interaktif.
- Kontainer setiap ilustrasi memiliki dimensi eksplisit (`w-* h-*` / `aspect-*`) untuk menjamin CLS = 0.

---

## 5. Acceptance Criteria (AC Matrix - BDD Gherkin)

- [ ] **AC-01: Visual Ilustrasi Kontekstual & Non-Cluttered**
  ```gherkin
  Scenario: Kelima ilustrasi editorial tampil proporsional di Homepage tanpa mengganggu keterbacaan teks
    Given pengguna membuka halaman Homepage "/" pada viewport mobile (375px) dan desktop (1280px)
    When halaman selesai dirender
    Then Homepage menampilkan HeroEditorialIllustration di Hero, CycleWellnessIllustration di banner Siklus Haid, HadithManuscriptIllustration di kartu Hadits, PillarSectionMotif di header Pilar, dan ChapterShelfAccent di header Daftar Bab
    And tidak ada teks, tombol CTA, atau konten Arab yang tertutup atau terpotong oleh ilustrasi
    And tidak terjadi horizontal overflow (scrollWidth <= clientWidth) pada seluruh breakpoint
  ```

- [ ] **AC-02: Animasi Halus & Non-Distracting ("Mendukung Tapi Ga Lebay")**
  ```gherkin
  Scenario: Animasi entrance Hero, ambient, dan hover berjalan halus sesuai batas parameter
    Given pengguna mengakses Homepage dengan pengaturan gerak normal (prefers-reduced-motion: no-preference)
    When halaman dimuat dan pengguna mengarahkan kursor ke kartu Pilar, kartu Bab, dan tombol CTA
    Then elemen Hero menjalankan animasi .hp-enter sebanyak 1 kali dengan durasi <= 600ms dan perpindahan vertikal <= 12px
    And elemen aksen ambient hanya bergerak pelan dengan amplitudo <= 4px atau scale <= 1.03 tanpa efek kedip
    And kartu serta tombol CTA memberikan respon hover halus berdurasi <= 250ms
  ```

- [ ] **AC-03: Progressive Scroll-Reveal via CSS View Timeline**
  ```gherkin
  Scenario: Section di bawah Hero muncul halus saat digulir menggunakan CSS View Timeline dengan fallback aman
    Given stylesheet globals.css mendefinisikan utility .hp-reveal
    When halaman dibuka pada browser yang mendukung animation-timeline: view() dan animation-range: entry
    Then section di bawah fold terhubung ke animasi scroll-reveal melalui blok @supports ((animation-timeline: view()) and (animation-range: entry))
    And pada browser yang tidak mendukung CSS View Timeline, seluruh section tetap tampil penuh (opacity: 1) tanpa bergantung pada JavaScript
  ```

- [ ] **AC-04: Kepatuhan Ketat terhadap `prefers-reduced-motion`**
  ```gherkin
  Scenario: Seluruh animasi Homepage otomatis nonaktif saat pengguna mengaktifkan Reduce Motion
    Given pengguna mengaktifkan preferensi sistem prefers-reduced-motion: reduce
    When pengguna membuka dan menggulir Homepage "/"
    Then tidak ada aturan keyframe .hp-enter, .hp-ambient-float, .hp-ambient-breathe, maupun .hp-reveal yang aktif
    And seluruh elemen Hero dan section tampil langsung pada posisi akhir tanpa animasi berkelanjutan
  ```

- [ ] **AC-05: Zero Layout Shift (CLS) & Compositor-Only CSS**
  ```gherkin
  Scenario: Animasi tidak memicu reflow layout dan ilustrasi tidak menyebabkan pergeseran tata letak
    Given penguji memeriksa definisi @keyframes di src/app/globals.css dan struktur SVG di homepage-illustrations.tsx
    When dilakukan inspeksi properti animasi dan dimensi kontainer SVG
    Then seluruh keyframe baru (hp-fade-up, hp-gentle-float, hp-soft-breathe, hp-scroll-reveal) hanya menganimasikan opacity dan transform
    And setiap komponen ilustrasi memiliki viewBox eksplisit serta ukuran kontainer tetap sehingga CLS = 0.000
  ```

- [ ] **AC-06: Harmoni Light & Dark Mode serta Kompatibilitas Musim Ramadan**
  ```gherkin
  Scenario: Ilustrasi selaras di mode terang, mode gelap, dan saat mode musiman Ramadan aktif
    Given pengguna beralih antara Light Mode dan Dark Mode serta mengakses "/" dan "/?ramadan=true"
    When Homepage dirender pada semua kombinasi tema dan musim
    Then seluruh ilustrasi menyesuaikan palet warna melalui CSS variables/token tema tanpa elemen pudar berlebihan atau kontras pecah
    And HeroEditorialIllustration tidak bertabrakan dengan RamadanHilal, RamadanFanous, maupun RamadanPillBadge saat ramadan=true
  ```

- [ ] **AC-07: Zero External Dependencies & Server Component Compliance**
  ```gherkin
  Scenario: Implementasi tidak menambah dependency baru dan menjaga arsitektur Server Component
    Given implementasi TASK-004 selesai pada package.json, src/app/page.tsx, dan src/app/_components/homepage-illustrations.tsx
    When penguji memverifikasi dependensi dan direktif modul React
    Then tidak ada library animasi eksternal yang ditambahkan ke package.json
    And src/app/page.tsx serta src/app/_components/homepage-illustrations.tsx tidak mengandung direktif "use client"
  ```

- [ ] **AC-08: Keamanan SVG, Aksesibilitas, dan Gerbang Kualitas Otomatis**
  ```gherkin
  Scenario: Seluruh SVG aman, ramah pembaca layar, dan lulus seluruh pemeriksaan lint, build, dan unit test
    Given implementasi selesai dan unit test ditambahkan untuk homepage-illustrations dan CSS motion rules
    When tim menjalankan bun run lint, bun run build, dan bunx vitest run
    Then setiap elemen <svg> ilustrasi memiliki aria-hidden="true", ID defs unik, dan bebas dari tag <script> atau atribut event inline
    And perintah bun run lint keluar dengan kode 0 tanpa warning maupun error
    And perintah bun run build selesai sukses menghasilkan production bundle
    And seluruh test suite Vitest lulus 100%
  ```

---

## 6. Cross-Role Alignment Meeting Log

### Cross-Role Alignment Meeting Log

**Agenda:** Finalisasi komposisi ilustrasi editorial, parameter animasi calm motion, kontrak kode, dan strategi verifikasi untuk `TASK-004-homepage-illustrations-animations`.  
**Peserta:** Faisal (PM), Angel (UI/UX Designer), Fiqry (Frontend Dev), Sandra (QA & Security).

| Peran | Masukan / Pertanyaan / Batasan Teknis | Keputusan Mengikat (Binding Decision) |
|---|---|---|
| **Angel (UI/UX Designer)** | 1. Hero saat ini terpusat (centered) dan punya ornamen musiman `RamadanHilal` (kanan atas) & `RamadanFanous` (kiri atas). Jika ilustrasi Hero terlalu besar di sisi kiri/kanan, akan bertabrakan saat `isRamadhan === true`.<br>2. Banner Siklus Haid memiliki ruang visual alami di sisi kanan/atas yang cocok untuk ilustrasi botani-lunar. | 1. `HeroEditorialIllustration` ditempatkan secara harmonis dalam kontainer editorial yang aman dari sudut kiri-atas & kanan-atas ornamen Ramadan (misal: centerpiece halus di atas/bawah headline atau komposisi 2-kolom desktop dengan safe padding dari sudut fanous/hilal, didetailkan di `02_design_angel.md`).<br>2. Semua ilustrasi memakai garis tipis (`strokeWidth` 1.2-1.8), bentuk geometris/botani sopan (tanpa figur manusia), dan token warna existing (`--primary`, `--accent`, `--haid-ring`, `--suci-ring`, `--fertile-ring`). |
| **Fiqry (Frontend Dev)** | 1. Tailwind CSS v4 menggunakan `@import "tailwindcss"` di `src/app/globals.css`. Animasi harus opt-in via `@media (prefers-reduced-motion: no-preference)` agar tidak memaksa override berat.<br>2. Beberapa browser lama (Safari lama/Firefox tertentu) belum mendukung `animation-timeline: view()`.<br>3. `src/app/page.tsx` adalah `async` Server Component dan tidak boleh diubah menjadi Client Component. | 1. Kontrak file baru dikunci di `src/app/_components/homepage-illustrations.tsx` sebagai pure Server Component dengan 5 named exports.<br>2. Seluruh keyframe & utility class (`.hp-enter`, `.hp-delay-1..3`, `.hp-ambient-float`, `.hp-ambient-breathe`, `.hp-reveal`, `.hp-card-lift`) diletakkan di `src/app/globals.css` di dalam `@media (prefers-reduced-motion: no-preference)`.<br>3. `.hp-reveal` dibungkus dalam `@supports ((animation-timeline: view()) and (animation-range: entry))` sehingga browser lama tetap menampilkan konten pada `opacity: 1` tanpa fallback JS. |
| **Sandra (QA & Security)** | 1. Inline SVG berisiko konflik ID gradient (`url(#...)`) jika dirender bersama komponen lain di DOM, dan harus bebas dari pola injeksi (`<script>`, `on*`).<br>2. Perlu memastikan tidak ada regresi pada fitur Ramadan (`?ramadan=true` / `?ramadan=false`) dan seluruh animasi benar-benar hanya memakai properti compositor-only. | 1. Setiap komponen di `homepage-illustrations.tsx` wajib memakai prefiks ID unik (`hp-hero-*`, `hp-cycle-*`, `hp-hadith-*`, `hp-pillar-*`, `hp-chapter-*`) serta `aria-hidden="true"` dan `focusable="false"`.<br>2. Sandra menyiapkan unit test Vitest yang memverifikasi: rendering 5 ilustrasi, keberadaan `aria-hidden="true"`, bebas `<script>`/`on*`, keunikan ID defs, tidak adanya `"use client"`, aturan `prefers-reduced-motion: no-preference` & `@supports` di `globals.css`, serta verifikasi keyframe compositor-only.<br>3. Bukti `bun run lint`, `bun run build`, dan `bunx vitest run` disimpan di `workflow/TASK-004-homepage-illustrations-animations/proof/`. |
| **Faisal (PM)** | Pastikan definisi "mendukung tapi ga lebay" terukur secara numerik agar tidak subjektif saat review. | Disepakati ambang batas ketat: durasi entrance `<= 600ms`, displacement `<= 12px`, stagger total `<= 250ms`, amplitudo ambient `<= 4px` / scale `<= 1.03`, periode ambient `>= 6s`, dan zero blinking/flashing. Kontrak dibekukan (FROZEN) untuk lanjut ke fase Desain dan Implementasi. |

---

## 7. Execution Tracks & Mitigasi Risiko

### 7.1 Execution Tracks
1. **Track A (UI/UX - Angel):** Menyusun `02_design_angel.md` berisi blueprint visual 5 ilustrasi SVG (geometri, palet Light/Dark, proporsi mobile & desktop), spesifikasi penempatan aman terhadap ornamen Ramadan, serta kurva timing animasi.
2. **Track B (Frontend Build - Fiqry):** Menyusun `03_build_frontend.md` dan mengimplementasikan `src/app/_components/homepage-illustrations.tsx`, utility CSS di `src/app/globals.css`, serta integrasi di `src/app/page.tsx`.
3. **Track C (QA & Verification - Sandra):** Menyusun `04_qa_sandra.md`, membuat & menjalankan unit test Vitest, memeriksa audit keamanan SVG, a11y, reduced-motion, CLS, serta menyimpan log bukti di `proof/`.
4. **Track D (Signoff Gate - Faisal):** Memverifikasi seluruh AC (`AC-01` hingga `AC-08`) dan menerbitkan `05_signoff_faisal.md`.

### 7.2 Mitigasi Risiko
| Risiko | Dampak | Mitigasi |
|---|---|---|
| Benturan visual ilustrasi Hero dengan ornamen Ramadan (`?ramadan=true`) | Hero terlihat padat atau saling tumpang tindih | Menempatkan `HeroEditorialIllustration` pada zona aman yang terpisah dari sudut atas kiri/kanan ornamen `RamadanFanous` & `RamadanHilal`, diuji eksplisit pada `/?ramadan=true` dan `/?ramadan=false`. |
| Konten tersembunyi permanen pada browser tanpa CSS View Timeline | Section di bawah fold tidak terlihat | `.hp-reveal` hanya diaktifkan di dalam `@supports ((animation-timeline: view()) and (animation-range: entry))`, sehingga default CSS tanpa support tetap `opacity: 1`. |
| Konflik ID SVG gradient/clipPath di DOM | Fill SVG hilang atau salah warna | Memakai prefiks ID deterministik dan unik untuk setiap komponen (`hp-hero-*`, `hp-cycle-*`, `hp-hadith-*`, `hp-pillar-*`, `hp-chapter-*`) dan memvalidasinya lewat unit test. |
| Efek animasi terasa berlebihan bagi pembaca | Mengganggu fokus membaca fiqih/doa | Membatasi secara ketat durasi entrance (`<= 600ms`), displacement (`<= 12px`), ambient amplitude (`<= 4px`), serta mematikan semua animasi saat `prefers-reduced-motion: reduce`. |
