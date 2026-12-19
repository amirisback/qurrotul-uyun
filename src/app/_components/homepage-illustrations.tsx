import React from "react";

export interface HomepageIllustrationProps {
  className?: string;
}

// ============================================================================
// 1. HERO EDITORIAL ILLUSTRATION (Mihrab Arch, Open Classical Kitab & Rehal)
// ============================================================================
export function HeroEditorialIllustration({
  className = "",
}: HomepageIllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 360 270"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient
          id="hp-hero-glow-rad"
          cx="50%"
          cy="50%"
          r="50%"
          fx="50%"
          fy="50%"
        >
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.14" />
          <stop offset="60%" stopColor="var(--gold-warm)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="hp-hero-arch-wash"
          x1="180"
          y1="26"
          x2="180"
          y2="236"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.11" />
          <stop offset="65%" stopColor="var(--primary)" stopOpacity="0.04" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.02" />
        </linearGradient>

        <linearGradient
          id="hp-hero-page-grad"
          x1="106"
          y1="142"
          x2="254"
          y2="196"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.06" />
          <stop offset="50%" stopColor="var(--card)" stopOpacity="0" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.07" />
        </linearGradient>

        <linearGradient
          id="hp-hero-gold-grad"
          x1="168"
          y1="62"
          x2="192"
          y2="92"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--gold-warm)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.55" />
        </linearGradient>
      </defs>

      {/* 1. Soft Ambient Halo */}
      <circle
        cx="180"
        cy="138"
        r="102"
        fill="url(#hp-hero-glow-rad)"
        className="hp-ambient-breathe"
      />

      {/* 2. Pointed Mihrab Arch (Upper corners kept open for Ramadan ornaments) */}
      <path
        d="M 78 236 V 126 C 78 78 122 44 180 26 C 238 44 282 78 282 126 V 236"
        fill="url(#hp-hero-arch-wash)"
        stroke="var(--primary)"
        strokeWidth="1.4"
        strokeOpacity="0.55"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M 88 236 V 128 C 88 86 128 56 180 39 C 232 56 272 86 272 128 V 236"
        stroke="var(--accent)"
        strokeWidth="0.9"
        strokeOpacity="0.45"
        strokeDasharray="3 3"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Subtle Apex Finial */}
      <path
        d="M 180 18 L 182.5 22.5 L 180 26 L 177.5 22.5 Z"
        fill="var(--accent)"
        fillOpacity="0.6"
      />

      {/* 3. Hanging Hilal & 8-Point Sakinah Star (Subtle Ambient Float) */}
      <g className="hp-ambient-float">
        <line
          x1="180"
          y1="39"
          x2="180"
          y2="62"
          stroke="var(--accent)"
          strokeWidth="0.9"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />
        <circle
          cx="180"
          cy="64.5"
          r="2"
          stroke="var(--accent)"
          strokeWidth="0.9"
          strokeOpacity="0.65"
        />
        {/* Delicate Crescent */}
        <path
          d="M 186.5 70 C 180.2 69.2 174 73.2 173.4 79.4 C 172.8 85.4 177.8 90.4 183.9 90 C 186.2 89.8 188.3 88.9 189.8 87.5 C 184.4 88.1 179.6 84.4 179.4 79 C 179.2 74.4 182.3 71 186.5 70 Z"
          fill="url(#hp-hero-gold-grad)"
          fillOpacity="0.22"
          stroke="var(--gold-warm)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Miniature 8-Point Star inside Crescent */}
        <g transform="translate(186.5, 78.5)">
          <rect
            x="-3"
            y="-3"
            width="6"
            height="6"
            rx="0.4"
            stroke="var(--gold-warm)"
            strokeWidth="0.9"
            fill="var(--gold-warm)"
            fillOpacity="0.18"
          />
          <rect
            x="-3"
            y="-3"
            width="6"
            height="6"
            rx="0.4"
            transform="rotate(45)"
            stroke="var(--gold-warm)"
            strokeWidth="0.9"
            fill="var(--gold-warm)"
            fillOpacity="0.18"
          />
          <circle cx="0" cy="0" r="1" fill="var(--accent)" />
        </g>
      </g>

      {/* 4. Open Classical Kitab on Rehal (Primary Focal Anchor - Static) */}
      <g>
        {/* Rehal Cross Stand */}
        <path
          d="M 136 228 L 208 194 L 214 198 L 146 232 Z"
          fill="var(--accent)"
          fillOpacity="0.1"
          stroke="var(--accent)"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 224 228 L 152 194 L 146 198 L 214 232 Z"
          fill="var(--accent)"
          fillOpacity="0.1"
          stroke="var(--accent)"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Rehal Central Joinery Diamond */}
        <polygon
          points="180,206 184,210 180,214 176,210"
          fill="var(--card)"
          stroke="var(--accent)"
          strokeWidth="1"
        />

        {/* Stacked Lower Page Edges (Book Thickness) */}
        <path
          d="M 103 191 C 127 183 155 186 180 198 C 205 186 233 183 257 191"
          stroke="var(--primary)"
          strokeWidth="0.9"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M 105 195 C 128 188 156 190 180 201 C 204 190 232 188 255 195"
          stroke="var(--accent)"
          strokeWidth="0.85"
          strokeOpacity="0.4"
          strokeLinecap="round"
        />

        {/* Open Kitab Left & Right Pages */}
        <path
          d="M 180 144 C 156 135 128 134 106 142 V 187 C 128 180 156 182 180 194 Z"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 180 144 C 204 135 232 134 254 142 V 187 C 232 180 204 182 180 194 Z"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="1.45"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Soft Editorial Wash Across Open Pages */}
        <path
          d="M 180 144 C 156 135 128 134 106 142 V 187 C 128 180 156 182 180 194 C 204 182 232 180 254 187 V 142 C 232 134 204 135 180 144 Z"
          fill="url(#hp-hero-page-grad)"
        />
        {/* Center Spine Crease */}
        <line
          x1="180"
          y1="144"
          x2="180"
          y2="194"
          stroke="var(--primary)"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />

        {/* Left Page Editorial Lines */}
        <path
          d="M 118 153 C 134 150 150 150 166 154"
          stroke="var(--muted-foreground)"
          strokeWidth="1.1"
          strokeOpacity="0.38"
          strokeLinecap="round"
        />
        <path
          d="M 118 161 C 135 158 152 158 168 162"
          stroke="var(--muted-foreground)"
          strokeWidth="1.1"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />
        <path
          d="M 118 169 C 134 166 151 166 166 170"
          stroke="var(--muted-foreground)"
          strokeWidth="1.1"
          strokeOpacity="0.35"
          strokeLinecap="round"
        />
        <path
          d="M 118 177 C 130 175 144 175 156 178"
          stroke="var(--muted-foreground)"
          strokeWidth="1.1"
          strokeOpacity="0.32"
          strokeLinecap="round"
        />

        {/* Right Page Mini Tazhib Illumination Frame & Abstract Calligraphy */}
        <path
          d="M 192 178 V 154 C 192 149 204 146 217 146 C 230 146 242 149 242 154 V 178 C 228 175 206 175 192 178 Z"
          stroke="var(--accent)"
          strokeWidth="0.95"
          strokeOpacity="0.55"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 200 156 C 211 154 223 154 234 156"
          stroke="var(--primary)"
          strokeWidth="1.15"
          strokeOpacity="0.48"
          strokeLinecap="round"
        />
        <path
          d="M 202 163 C 212 161 224 161 234 163"
          stroke="var(--primary)"
          strokeWidth="1.15"
          strokeOpacity="0.45"
          strokeLinecap="round"
        />
        <path
          d="M 208 170 C 216 169 224 169 233 170"
          stroke="var(--primary)"
          strokeWidth="1.15"
          strokeOpacity="0.42"
          strokeLinecap="round"
        />
        <circle cx="217" cy="150.5" r="1.2" fill="var(--accent)" fillOpacity="0.7" />

        {/* Hanging Bookmark Ribbon */}
        <path
          d="M 180 194 C 180 203 183 209 183 218 L 180.5 215.5 L 178 218 C 178 209 179.5 202 180 194 Z"
          fill="var(--accent)"
          fillOpacity="0.72"
          stroke="var(--accent)"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </g>

      {/* 5. Gentle 4-Point Sparkles (Subtle Ambient Float) */}
      <g className="hp-ambient-float">
        <path
          d="M 104 97 L 105.4 100.6 L 109 102 L 105.4 103.4 L 104 107 L 102.6 103.4 L 99 102 L 102.6 100.6 Z"
          fill="var(--gold-warm)"
          fillOpacity="0.65"
        />
        <path
          d="M 256 105.5 L 257.2 108.8 L 260.5 110 L 257.2 111.2 L 256 114.5 L 254.8 111.2 L 251.5 110 L 254.8 108.8 Z"
          fill="var(--gold-warm)"
          fillOpacity="0.65"
        />
      </g>

      {/* Horizon Baseline with End Diamond Nodes */}
      <line
        x1="56"
        y1="236"
        x2="304"
        y2="236"
        stroke="var(--primary)"
        strokeWidth="1.1"
        strokeOpacity="0.3"
        strokeLinecap="round"
      />
      <polygon
        points="52,236 55,233.5 58,236 55,238.5"
        fill="var(--accent)"
        fillOpacity="0.5"
      />
      <polygon
        points="302,236 305,233.5 308,236 305,238.5"
        fill="var(--accent)"
        fillOpacity="0.5"
      />
    </svg>
  );
}

// ============================================================================
// 2. CYCLE WELLNESS ILLUSTRATION (Lunar Phases, Syar'i Cycle Arcs & Olive Sprig)
// ============================================================================
export function CycleWellnessIllustration({
  className = "",
}: HomepageIllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 180 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient
          id="hp-cycle-halo"
          cx="50%"
          cy="50%"
          r="50%"
          fx="50%"
          fy="50%"
        >
          <stop offset="0%" stopColor="var(--haid-ring)" stopOpacity="0.12" />
          <stop offset="58%" stopColor="var(--fertile-ring)" stopOpacity="0.05" />
          <stop offset="100%" stopColor="var(--suci-ring)" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="hp-cycle-moon-wash"
          x1="62"
          y1="58"
          x2="88"
          y2="94"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--haid-ring)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.4" />
        </linearGradient>

        <linearGradient
          id="hp-cycle-leaf-wash"
          x1="56"
          y1="126"
          x2="124"
          y2="84"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--suci-ring)" stopOpacity="0.9" />
          <stop offset="100%" stopColor="var(--fertile-ring)" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      {/* 1. Soft Ambient Halo */}
      <circle
        cx="90"
        cy="90"
        r="72"
        fill="url(#hp-cycle-halo)"
        className="hp-ambient-breathe"
      />

      {/* 2. Base Dashed Guide Ring */}
      <circle
        cx="90"
        cy="90"
        r="58"
        stroke="var(--border)"
        strokeWidth="1.1"
        strokeDasharray="3 4"
      />

      {/* 3. Three Syar'i Cycle Phase Arcs (r=58, centered at 90,90) */}
      {/* Haid Phase Arc (Top-Left) */}
      <path
        d="M 32.6 81.9 A 58 58 0 0 1 81.9 32.6"
        stroke="var(--haid-ring)"
        strokeWidth="3.2"
        strokeOpacity="0.88"
        strokeLinecap="round"
      />
      <circle cx="32.6" cy="81.9" r="3.2" fill="var(--haid-ring)" />

      {/* Suci Phase Arc (Bottom) */}
      <path
        d="M 133.1 128.8 A 58 58 0 0 1 37.9 115.4"
        stroke="var(--suci-ring)"
        strokeWidth="3.2"
        strokeOpacity="0.78"
        strokeLinecap="round"
      />

      {/* Fertile / Ovulation Phase Arc (Top-Right) */}
      <path
        d="M 109.8 35.5 A 58 58 0 0 1 145.2 107.9"
        stroke="var(--fertile-ring)"
        strokeWidth="3.2"
        strokeOpacity="0.88"
        strokeLinecap="round"
      />
      {/* Ovulation Peak Double Marker */}
      <circle
        cx="142.1"
        cy="64.6"
        r="6"
        fill="var(--fertile-ring)"
        fillOpacity="0.14"
        stroke="var(--fertile-ring)"
        strokeWidth="1.1"
        strokeOpacity="0.35"
      />
      <circle cx="142.1" cy="64.6" r="2.8" fill="var(--fertile-ring)" />

      {/* 4. Soft Crescent Moon (Upper-Left Inner Quadrant) */}
      <path
        d="M 80 61 C 69.5 62.2 62 71.2 63.4 81.6 C 64.8 91.6 73.8 98.4 84 96.4 C 86.2 95.9 88.2 95 89.8 93.7 C 81.6 93.9 74.6 88.2 74.1 80 C 73.6 72.5 76.2 65.8 80 61 Z"
        fill="url(#hp-cycle-moon-wash)"
        fillOpacity="0.16"
        stroke="var(--haid-ring)"
        strokeWidth="1.4"
        strokeOpacity="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* 5. Graceful Olive Botanical Sprig (5 Leaves) */}
      <g>
        {/* Main Stem */}
        <path
          d="M 56 126 C 72 118 96 105 122 86"
          stroke="var(--suci-ring)"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
        {/* Leaf 1 (Lower-Left) */}
        <path
          d="M 74 116 C 68 107 70 97 79 94 C 81 103 79 111 74 116 Z"
          fill="url(#hp-cycle-leaf-wash)"
          fillOpacity="0.15"
          stroke="var(--suci-ring)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leaf 2 (Lower-Right) */}
        <path
          d="M 81 113 C 89 116 98 113 102 105 C 94 103 86 107 81 113 Z"
          fill="url(#hp-cycle-leaf-wash)"
          fillOpacity="0.15"
          stroke="var(--suci-ring)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leaf 3 (Mid-Upper) */}
        <path
          d="M 94 104 C 91 94 95 84 105 81 C 106 90 102 99 94 104 Z"
          fill="url(#hp-cycle-leaf-wash)"
          fillOpacity="0.15"
          stroke="var(--suci-ring)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leaf 4 (Mid-Right) */}
        <path
          d="M 102 99 C 110 101 119 98 123 90 C 115 88 107 92 102 99 Z"
          fill="url(#hp-cycle-leaf-wash)"
          fillOpacity="0.15"
          stroke="var(--fertile-ring)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Leaf 5 (Apex Tip) */}
        <path
          d="M 118 89 C 120 79 127 72 136 72 C 134 81 127 88 118 89 Z"
          fill="url(#hp-cycle-leaf-wash)"
          fillOpacity="0.16"
          stroke="var(--fertile-ring)"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>

      {/* 6. Subtle Phase Star Accents */}
      <g className="hp-ambient-float">
        <path
          d="M 138 38 L 139.2 40.8 L 142 42 L 139.2 43.2 L 138 46 L 136.8 43.2 L 134 42 L 136.8 40.8 Z"
          fill="var(--fertile-ring)"
          fillOpacity="0.6"
        />
        <path
          d="M 42 50.5 L 43 53 L 45.5 54 L 43 55 L 42 57.5 L 41 55 L 38.5 54 L 41 53 Z"
          fill="var(--haid-ring)"
          fillOpacity="0.6"
        />
      </g>
    </svg>
  );
}

// ============================================================================
// 3. HADITH MANUSCRIPT ILLUSTRATION (Classical Scroll, Calligraphy & Qalam)
// ============================================================================
export function HadithManuscriptIllustration({
  className = "",
}: HomepageIllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 180 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <radialGradient
          id="hp-hadith-glow"
          cx="50%"
          cy="50%"
          r="50%"
          fx="50%"
          fy="50%"
        >
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.13" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>

        <linearGradient
          id="hp-hadith-scroll-wash"
          x1="28"
          y1="36"
          x2="136"
          y2="114"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.1" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.02" />
        </linearGradient>

        <linearGradient
          id="hp-hadith-qalam-grad"
          x1="118"
          y1="104"
          x2="160"
          y2="28"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.16" />
          <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.16" />
        </linearGradient>
      </defs>

      {/* 1. Warm Gold Ambient Glow */}
      <circle
        cx="90"
        cy="75"
        r="60"
        fill="url(#hp-hadith-glow)"
        className="hp-ambient-breathe"
      />

      {/* 2. Open Classical Manuscript Scroll */}
      <g>
        {/* Main Parchment Surface */}
        <rect
          x="28"
          y="36"
          width="108"
          height="78"
          rx="2"
          fill="var(--card)"
          stroke="var(--accent)"
          strokeWidth="1.4"
          strokeLinejoin="round"
        />
        <rect
          x="28"
          y="36"
          width="108"
          height="78"
          rx="2"
          fill="url(#hp-hadith-scroll-wash)"
        />

        {/* Inner Inset Border */}
        <rect
          x="35"
          y="43"
          width="94"
          height="64"
          rx="1.5"
          stroke="var(--accent)"
          strokeWidth="0.8"
          strokeOpacity="0.45"
        />

        {/* Left Scroll Roller & Finials */}
        <rect
          x="20"
          y="30"
          width="10"
          height="90"
          rx="5"
          fill="var(--card)"
          stroke="var(--accent)"
          strokeWidth="1.35"
        />
        <rect
          x="20"
          y="30"
          width="10"
          height="90"
          rx="5"
          fill="var(--accent)"
          fillOpacity="0.14"
        />
        <circle
          cx="25"
          cy="27"
          r="2.6"
          fill="var(--accent)"
          fillOpacity="0.22"
          stroke="var(--accent)"
          strokeWidth="1.1"
        />
        <circle
          cx="25"
          cy="123"
          r="2.6"
          fill="var(--accent)"
          fillOpacity="0.22"
          stroke="var(--accent)"
          strokeWidth="1.1"
        />

        {/* Right Scroll Roller & Finials */}
        <rect
          x="134"
          y="30"
          width="10"
          height="90"
          rx="5"
          fill="var(--card)"
          stroke="var(--accent)"
          strokeWidth="1.35"
        />
        <rect
          x="134"
          y="30"
          width="10"
          height="90"
          rx="5"
          fill="var(--accent)"
          fillOpacity="0.14"
        />
        <circle
          cx="139"
          cy="27"
          r="2.6"
          fill="var(--accent)"
          fillOpacity="0.22"
          stroke="var(--accent)"
          strokeWidth="1.1"
        />
        <circle
          cx="139"
          cy="123"
          r="2.6"
          fill="var(--accent)"
          fillOpacity="0.22"
          stroke="var(--accent)"
          strokeWidth="1.1"
        />

        {/* 3. Abstract Naskhi Calligraphy Lines & Diacritics */}
        <path
          d="M 52 56 C 68 53.5 84 58 100 55.5 C 108 54.5 115 55 120 56"
          stroke="var(--primary)"
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M 48 72 C 66 70 82 74 98 71.5 C 107 70.5 114 71 120 72"
          stroke="var(--primary)"
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        <path
          d="M 64 88 C 78 86 92 89.5 106 87.5 C 112 86.8 116 87.2 120 88"
          stroke="var(--primary)"
          strokeWidth="1.35"
          strokeOpacity="0.65"
          strokeLinecap="round"
        />
        {/* Harakat / Diacritic Dots */}
        <circle cx="92" cy="50.5" r="1.2" fill="var(--accent)" fillOpacity="0.7" />
        <circle cx="76" cy="66.5" r="1.2" fill="var(--accent)" fillOpacity="0.7" />
        <circle cx="104" cy="82.5" r="1.2" fill="var(--accent)" fillOpacity="0.7" />

        {/* Miniature 8-Point Seal at Bottom-Left of Parchment */}
        <g transform="translate(44, 100)">
          <rect
            x="-3.6"
            y="-3.6"
            width="7.2"
            height="7.2"
            rx="0.4"
            stroke="var(--accent)"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
          <rect
            x="-3.6"
            y="-3.6"
            width="7.2"
            height="7.2"
            rx="0.4"
            transform="rotate(45)"
            stroke="var(--accent)"
            strokeWidth="0.9"
            strokeOpacity="0.6"
          />
          <circle cx="0" cy="0" r="1.1" fill="var(--accent)" fillOpacity="0.65" />
        </g>
      </g>

      {/* 4. Angled Classical Bamboo Qalam Pen */}
      <g>
        <path
          d="M 118 104 L 121.2 91.8 L 156.9 26.3 C 158.1 24.1 160.8 23.3 162.8 24.4 C 164.8 25.5 165.4 28.2 164.2 30.4 L 127.1 95.1 Z"
          fill="var(--card)"
          stroke="var(--primary)"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 118 104 L 121.2 91.8 L 156.9 26.3 C 158.1 24.1 160.8 23.3 162.8 24.4 C 164.8 25.5 165.4 28.2 164.2 30.4 L 127.1 95.1 Z"
          fill="url(#hp-hadith-qalam-grad)"
        />
        {/* Bamboo Collar / Node Detail */}
        <line
          x1="138"
          y1="61"
          x2="144.2"
          y2="64.4"
          stroke="var(--primary)"
          strokeWidth="1"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />
        <line
          x1="121.4"
          y1="91.8"
          x2="127"
          y2="95"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeOpacity="0.7"
          strokeLinecap="round"
        />
        {/* Chiseled Nib Slit */}
        <line
          x1="118"
          y1="104"
          x2="124.2"
          y2="93.2"
          stroke="var(--accent)"
          strokeWidth="1.15"
          strokeLinecap="round"
        />
      </g>

      {/* Subtle 4-Point Sparkle Accents */}
      <g className="hp-ambient-float">
        <path
          d="M 154 68 L 155.2 70.8 L 158 72 L 155.2 73.2 L 154 76 L 152.8 73.2 L 150 72 L 152.8 70.8 Z"
          fill="var(--gold-warm)"
          fillOpacity="0.7"
        />
        <path
          d="M 32 18.5 L 33 21 L 35.5 22 L 33 23 L 32 25.5 L 31 23 L 28.5 22 L 31 21 Z"
          fill="var(--gold-warm)"
          fillOpacity="0.7"
        />
      </g>
    </svg>
  );
}

// ============================================================================
// 4. PILLAR SECTION MOTIF (Symmetrical Islamic Arch & Central 8-Point Rosette)
// ============================================================================
export function PillarSectionMotif({
  className = "",
}: HomepageIllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 180 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient
          id="hp-pillar-fade-l"
          x1="8"
          y1="14"
          x2="68"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0" />
          <stop offset="65%" stopColor="var(--primary)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.75" />
        </linearGradient>

        <linearGradient
          id="hp-pillar-fade-r"
          x1="112"
          y1="14"
          x2="172"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.75" />
          <stop offset="35%" stopColor="var(--primary)" stopOpacity="0.45" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Tapered Horizontal Wing Lines */}
      <line
        x1="8"
        y1="14"
        x2="68"
        y2="14"
        stroke="url(#hp-pillar-fade-l)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <line
        x1="112"
        y1="14"
        x2="172"
        y2="14"
        stroke="url(#hp-pillar-fade-r)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />

      {/* Symmetrical Ornamental Curves */}
      <path
        d="M 78 14 C 72 8 62 8 54 14"
        stroke="var(--accent)"
        strokeWidth="1.05"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />
      <path
        d="M 102 14 C 108 8 118 8 126 14"
        stroke="var(--accent)"
        strokeWidth="1.05"
        strokeOpacity="0.7"
        strokeLinecap="round"
      />

      {/* Side Beads */}
      <circle cx="46" cy="14" r="1.3" fill="var(--accent)" fillOpacity="0.65" />
      <circle cx="134" cy="14" r="1.3" fill="var(--accent)" fillOpacity="0.65" />

      {/* Central Minimalist 8-Point Rosette */}
      <g transform="translate(90, 14)">
        <rect
          x="-4.5"
          y="-4.5"
          width="9"
          height="9"
          rx="0.5"
          fill="var(--primary)"
          fillOpacity="0.1"
          stroke="var(--primary)"
          strokeWidth="1.2"
        />
        <rect
          x="-4.5"
          y="-4.5"
          width="9"
          height="9"
          rx="0.5"
          transform="rotate(45)"
          fill="var(--primary)"
          fillOpacity="0.1"
          stroke="var(--primary)"
          strokeWidth="1.2"
        />
        <circle cx="0" cy="0" r="1.8" fill="var(--accent)" />
      </g>
    </svg>
  );
}

// ============================================================================
// 5. CHAPTER SHELF ACCENT (Classical Kitab Spines & Geometric Bookmark)
// ============================================================================
export function ChapterShelfAccent({
  className = "",
}: HomepageIllustrationProps) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 72 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <defs>
        <linearGradient
          id="hp-chapter-spine-primary"
          x1="11"
          y1="16"
          x2="21"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--primary)" stopOpacity="0.18" />
          <stop offset="100%" stopColor="var(--primary)" stopOpacity="0.06" />
        </linearGradient>

        <linearGradient
          id="hp-chapter-spine-accent"
          x1="23"
          y1="11"
          x2="35"
          y2="48"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.2" />
          <stop offset="100%" stopColor="var(--gold-warm)" stopOpacity="0.06" />
        </linearGradient>
      </defs>

      {/* Book 1 (Left Upright) */}
      <rect
        x="11"
        y="16"
        width="10"
        height="32"
        rx="1.8"
        fill="url(#hp-chapter-spine-primary)"
        stroke="var(--primary)"
        strokeWidth="1.3"
      />
      <line
        x1="13"
        y1="22"
        x2="19"
        y2="22"
        stroke="var(--primary)"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <line
        x1="13"
        y1="41"
        x2="19"
        y2="41"
        stroke="var(--primary)"
        strokeWidth="0.9"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />

      {/* Book 2 (Center Tallest Featured Kitab with Bookmark Tab) */}
      <path
        d="M 27 11 V 6.5 L 29 8.2 L 31 6.5 V 11"
        fill="var(--accent)"
        fillOpacity="0.25"
        stroke="var(--accent)"
        strokeWidth="1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="23"
        y="11"
        width="12"
        height="37"
        rx="2"
        fill="url(#hp-chapter-spine-accent)"
        stroke="var(--accent)"
        strokeWidth="1.35"
      />
      <polygon
        points="29,25.5 32,29 29,32.5 26,29"
        fill="var(--accent)"
        fillOpacity="0.22"
        stroke="var(--accent)"
        strokeWidth="0.95"
        strokeLinejoin="round"
      />
      <line
        x1="25.5"
        y1="17"
        x2="32.5"
        y2="17"
        stroke="var(--accent)"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />
      <line
        x1="25.5"
        y1="42"
        x2="32.5"
        y2="42"
        stroke="var(--accent)"
        strokeWidth="0.9"
        strokeOpacity="0.6"
        strokeLinecap="round"
      />

      {/* Book 3 (Right Upright) */}
      <rect
        x="37"
        y="18"
        width="9"
        height="30"
        rx="1.8"
        fill="var(--primary)"
        fillOpacity="0.09"
        stroke="var(--primary)"
        strokeWidth="1.3"
      />
      <line
        x1="39"
        y1="24"
        x2="44"
        y2="24"
        stroke="var(--primary)"
        strokeWidth="0.85"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />
      <line
        x1="39"
        y1="42"
        x2="44"
        y2="42"
        stroke="var(--primary)"
        strokeWidth="0.85"
        strokeOpacity="0.5"
        strokeLinecap="round"
      />

      {/* Book 4 (Gently Tilted -13 deg) */}
      <g transform="rotate(-13 52 48)">
        <rect
          x="49"
          y="17"
          width="9"
          height="31"
          rx="1.8"
          fill="var(--accent)"
          fillOpacity="0.08"
          stroke="var(--primary)"
          strokeWidth="1.25"
          strokeOpacity="0.75"
        />
        <line
          x1="51"
          y1="23"
          x2="56"
          y2="23"
          stroke="var(--accent)"
          strokeWidth="0.85"
          strokeOpacity="0.55"
          strokeLinecap="round"
        />
      </g>

      {/* Base Shelf Line */}
      <line
        x1="6"
        y1="48"
        x2="66"
        y2="48"
        stroke="var(--primary)"
        strokeWidth="1.4"
        strokeOpacity="0.45"
        strokeLinecap="round"
      />
    </svg>
  );
}
