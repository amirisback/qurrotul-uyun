import { describe, it, expect } from "vitest";
import fs from "node:fs";
import path from "node:path";
import { renderToStaticMarkup } from "react-dom/server";

import HomePage from "@/app/page";
import {
  HeroEditorialIllustration,
  CycleWellnessIllustration,
  HadithManuscriptIllustration,
  PillarSectionMotif,
  ChapterShelfAccent,
} from "@/app/_components/homepage-illustrations";
import {
  IslamicBackgroundPattern,
  RubElHizb,
  RamadanHilal,
  RamadanFanous,
  IslamicDivider,
  TazhibCorner,
  RamadanPillBadge,
} from "@/app/_components/islamic-ornaments";

const ROOT = process.cwd();
const ILLUSTRATIONS_PATH = path.resolve(
  ROOT,
  "src/app/_components/homepage-illustrations.tsx"
);
const PAGE_PATH = path.resolve(ROOT, "src/app/page.tsx");
const GLOBALS_CSS_PATH = path.resolve(ROOT, "src/app/globals.css");
const PACKAGE_JSON_PATH = path.resolve(ROOT, "package.json");

const illustrationsSource = fs.readFileSync(ILLUSTRATIONS_PATH, "utf-8");
const pageSource = fs.readFileSync(PAGE_PATH, "utf-8");
const globalsCss = fs.readFileSync(GLOBALS_CSS_PATH, "utf-8");
const packageJson = JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf-8")) as {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
};

/**
 * Extracts balanced `{ ... }` blocks following a header regex match in CSS.
 */
function extractBalancedBlock(css: string, headerRegex: RegExp): string | null {
  const match = headerRegex.exec(css);
  if (!match || match.index === undefined) return null;
  const openBraceIndex = css.indexOf("{", match.index + match[0].length - 1);
  if (openBraceIndex === -1) return null;

  let depth = 0;
  for (let i = openBraceIndex; i < css.length; i++) {
    if (css[i] === "{") depth++;
    else if (css[i] === "}") {
      depth--;
      if (depth === 0) {
        return css.slice(openBraceIndex + 1, i);
      }
    }
  }
  return null;
}

/**
 * Removes balanced blocks matching a header regex so outer CSS can be inspected cleanly.
 */
function stripBalancedBlocks(css: string, headerRegex: RegExp): string {
  let result = css;
  const flags = headerRegex.flags.replace("g", "");
  const singleRegex = new RegExp(headerRegex.source, flags);

  while (true) {
    const match = singleRegex.exec(result);
    if (!match || match.index === undefined) break;
    const openBraceIndex = result.indexOf("{", match.index);
    if (openBraceIndex === -1) break;

    let depth = 0;
    let closeIndex = -1;
    for (let i = openBraceIndex; i < result.length; i++) {
      if (result[i] === "{") depth++;
      else if (result[i] === "}") {
        depth--;
        if (depth === 0) {
          closeIndex = i;
          break;
        }
      }
    }
    if (closeIndex === -1) break;
    result = result.slice(0, match.index) + result.slice(closeIndex + 1);
  }
  return result;
}

/**
 * Extracts all `<defs>...</defs>` IDs from rendered SVG/HTML markup.
 */
function extractDefsIds(markup: string): string[] {
  const ids: string[] = [];
  const defsRegex = /<defs\b[^>]*>([\s\S]*?)<\/defs>/gi;
  let defsMatch: RegExpExecArray | null;
  while ((defsMatch = defsRegex.exec(markup)) !== null) {
    const defsBody = defsMatch[1];
    const idRegex = /\bid="([^"]+)"/g;
    let idMatch: RegExpExecArray | null;
    while ((idMatch = idRegex.exec(defsBody)) !== null) {
      ids.push(idMatch[1]);
    }
  }
  return ids;
}

/**
 * Extracts all `url(#id)` references from rendered SVG/HTML markup.
 */
function extractUrlReferences(markup: string): string[] {
  const refs: string[] = [];
  const refRegex = /url\(#([^)]+)\)/g;
  let match: RegExpExecArray | null;
  while ((match = refRegex.exec(markup)) !== null) {
    refs.push(match[1]);
  }
  return refs;
}

describe("TASK-004 QA Audit & Quality Gate: Homepage Editorial Illustrations & Calm Motion", () => {
  const illustrationComponents = [
    {
      name: "HeroEditorialIllustration",
      Component: HeroEditorialIllustration,
      expectedViewBox: "0 0 360 270",
      expectedPrefix: "hp-hero-",
      expectedIds: [
        "hp-hero-glow-rad",
        "hp-hero-arch-wash",
        "hp-hero-page-grad",
        "hp-hero-gold-grad",
      ],
    },
    {
      name: "CycleWellnessIllustration",
      Component: CycleWellnessIllustration,
      expectedViewBox: "0 0 180 180",
      expectedPrefix: "hp-cycle-",
      expectedIds: [
        "hp-cycle-halo",
        "hp-cycle-moon-wash",
        "hp-cycle-leaf-wash",
      ],
    },
    {
      name: "HadithManuscriptIllustration",
      Component: HadithManuscriptIllustration,
      expectedViewBox: "0 0 180 150",
      expectedPrefix: "hp-hadith-",
      expectedIds: [
        "hp-hadith-glow",
        "hp-hadith-scroll-wash",
        "hp-hadith-qalam-grad",
      ],
    },
    {
      name: "PillarSectionMotif",
      Component: PillarSectionMotif,
      expectedViewBox: "0 0 180 28",
      expectedPrefix: "hp-pillar-",
      expectedIds: ["hp-pillar-fade-l", "hp-pillar-fade-r"],
    },
    {
      name: "ChapterShelfAccent",
      Component: ChapterShelfAccent,
      expectedViewBox: "0 0 72 56",
      expectedPrefix: "hp-chapter-",
      expectedIds: ["hp-chapter-spine-primary", "hp-chapter-spine-accent"],
    },
  ];

  describe("AC-01: Contextual Editorial Illustrations & Non-Cluttered Homepage Integration", () => {
    it("renders all 5 bespoke illustration components with locked viewBox contracts and className forwarding", () => {
      for (const item of illustrationComponents) {
        const html = renderToStaticMarkup(
          <item.Component className="w-full h-full custom-qa-class" />
        );
        expect(html).toContain("<svg");
        expect(html).toContain(`viewBox="${item.expectedViewBox}"`);
        expect(html).toContain("custom-qa-class");
      }
    });

    it("integrates all 5 illustrations into HomePage without breaking core copy, Arabic hadith, or navigation links", async () => {
      const html = renderToStaticMarkup(
        await HomePage({ searchParams: Promise.resolve({ ramadan: "false" }) })
      );

      // All 5 illustrations present via their unique viewBox + defs anchors
      expect(html).toContain('viewBox="0 0 360 270"');
      expect(html).toContain('id="hp-hero-glow-rad"');
      expect(html).toContain('viewBox="0 0 180 180"');
      expect(html).toContain('id="hp-cycle-halo"');
      expect(html).toContain('viewBox="0 0 180 150"');
      expect(html).toContain('id="hp-hadith-glow"');
      expect(html).toContain('viewBox="0 0 180 28"');
      expect(html).toContain('id="hp-pillar-fade-l"');
      expect(html).toContain('viewBox="0 0 72 56"');
      expect(html).toContain('id="hp-chapter-spine-primary"');

      // Core content, Arabic text, and navigation links intact
      expect(html).toContain(
        "Panduan Membina Rumah Tangga Sakinah &amp; Adab Pernikahan Islami"
      );
      expect(html).toContain("Pilar Pembahasan Utama");
      expect(html).toContain(
        "Pelacak Siklus Haid &amp; Masa Subur Islami Terpadu"
      );
      expect(html).toContain(
        "خَيْرُكُمْ خَيْرُكُمْ لِأَهْلِهِ وَأَنَا خَيْرُكُمْ لِأَهْلِي"
      );
      expect(html).toContain("Daftar Bab Kitab Qurrotul Uyun");
      expect(html).toContain('href="/kitab"');
      expect(html).toContain('href="/doa"');
      expect(html).toContain('href="/siklus-haid"');
      expect(html).toContain('href="/kitab?bab=11"');
      expect(html).toContain('href="/panduan-waktu"');

      // Overflow safety & responsive layout structure
      expect(html).toContain("lg:grid-cols-12");
      expect(html).toContain("overflow-hidden");
      expect(html).toContain("min-w-0");
      expect(html).toContain("max-w-full");
    });
  });

  describe("AC-02: Calm Editorial Motion Guardrails (Anti-Lebay Parameters)", () => {
    const noPrefBlock = extractBalancedBlock(
      globalsCss,
      /@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/
    );

    it("defines all motion classes inside @media (prefers-reduced-motion: no-preference) within PRD numeric guardrails", () => {
      expect(noPrefBlock).not.toBeNull();
      const block = noPrefBlock as string;

      // .hp-enter: <= 600ms, 1x (not infinite), cubic-bezier(0.22, 1, 0.36, 1)
      const enterBlock = extractBalancedBlock(block, /\.hp-enter\s*\{/);
      expect(enterBlock).not.toBeNull();
      const enterDurationMatch = /hp-fade-up\s+(\d+)ms/.exec(
        enterBlock as string
      );
      expect(enterDurationMatch).not.toBeNull();
      expect(Number(enterDurationMatch?.[1])).toBeLessThanOrEqual(600);
      expect(enterBlock).toContain("cubic-bezier(0.22, 1, 0.36, 1)");
      expect(enterBlock).toContain("both");
      expect(enterBlock).not.toContain("infinite");

      // hp-fade-up displacement <= 12px
      const fadeUpBlock = extractBalancedBlock(block, /@keyframes\s+hp-fade-up/);
      expect(fadeUpBlock).not.toBeNull();
      const fadeUpTranslate = /translateY\((-?\d+(?:\.\d+)?)px\)/.exec(
        fadeUpBlock as string
      );
      expect(fadeUpTranslate).not.toBeNull();
      expect(Math.abs(Number(fadeUpTranslate?.[1]))).toBeLessThanOrEqual(12);

      // Stagger delays: 70ms, 140ms, 210ms (all <= 250ms)
      for (const [cls, expectedMs] of [
        ["hp-delay-1", 70],
        ["hp-delay-2", 140],
        ["hp-delay-3", 210],
      ] as const) {
        const delayBlock = extractBalancedBlock(
          block,
          new RegExp(`\\.${cls}\\s*\\{`)
        );
        expect(delayBlock).not.toBeNull();
        const msMatch = /animation-delay\s*:\s*(\d+)ms/.exec(
          delayBlock as string
        );
        expect(Number(msMatch?.[1])).toBe(expectedMs);
        expect(Number(msMatch?.[1])).toBeLessThanOrEqual(250);
      }

      // .hp-ambient-float: period >= 6s, amplitude <= 4px, SVG transform-box centered
      const floatRule = extractBalancedBlock(block, /\.hp-ambient-float\s*\{/);
      expect(floatRule).not.toBeNull();
      expect(floatRule).toContain("transform-box: fill-box");
      expect(floatRule).toContain("transform-origin: center");
      const floatDuration = /hp-gentle-float\s+(\d+(?:\.\d+)?)s/.exec(
        floatRule as string
      );
      expect(Number(floatDuration?.[1])).toBeGreaterThanOrEqual(6);

      const floatKeyframes = extractBalancedBlock(
        block,
        /@keyframes\s+hp-gentle-float/
      );
      expect(floatKeyframes).not.toBeNull();
      const floatAmp = /translateY\((-?\d+(?:\.\d+)?)px\)/.exec(
        floatKeyframes as string
      );
      expect(Math.abs(Number(floatAmp?.[1]))).toBeLessThanOrEqual(4);

      // .hp-ambient-breathe: period >= 6s, scale <= 1.03, no flash/blink (opacity >= 0.5)
      const breatheRule = extractBalancedBlock(
        block,
        /\.hp-ambient-breathe\s*\{/
      );
      expect(breatheRule).not.toBeNull();
      expect(breatheRule).toContain("transform-box: fill-box");
      expect(breatheRule).toContain("transform-origin: center");
      const breatheDuration = /hp-soft-breathe\s+(\d+(?:\.\d+)?)s/.exec(
        breatheRule as string
      );
      expect(Number(breatheDuration?.[1])).toBeGreaterThanOrEqual(6);

      const breatheKeyframes = extractBalancedBlock(
        block,
        /@keyframes\s+hp-soft-breathe/
      );
      expect(breatheKeyframes).not.toBeNull();
      const scaleMatches = [
        ...(breatheKeyframes as string).matchAll(/scale\((\d+(?:\.\d+)?)\)/g),
      ].map((m) => Number(m[1]));
      expect(scaleMatches.length).toBeGreaterThan(0);
      for (const s of scaleMatches) {
        expect(s).toBeLessThanOrEqual(1.03);
      }
      const opacityMatches = [
        ...(breatheKeyframes as string).matchAll(
          /opacity\s*:\s*(\d+(?:\.\d+)?)/g
        ),
      ].map((m) => Number(m[1]));
      for (const op of opacityMatches) {
        expect(op).toBeGreaterThanOrEqual(0.5);
      }

      // .hp-card-lift hover: duration <= 250ms, translateY(-2px), no transition: all
      const cardLiftRule = extractBalancedBlock(block, /\.hp-card-lift\s*\{/);
      expect(cardLiftRule).not.toBeNull();
      const liftDuration = /transition-duration\s*:\s*(\d+)ms/.exec(
        cardLiftRule as string
      );
      expect(Number(liftDuration?.[1])).toBeLessThanOrEqual(250);
      expect(cardLiftRule).not.toContain("transition: all");
      expect(cardLiftRule).not.toContain("transition-property: all");

      const cardLiftHover = extractBalancedBlock(
        block,
        /\.hp-card-lift:hover[\s\S]*?\{/
      );
      expect(cardLiftHover).not.toBeNull();
      const liftPx = /translateY\((-?\d+(?:\.\d+)?)px\)/.exec(
        cardLiftHover as string
      );
      expect(Math.abs(Number(liftPx?.[1]))).toBeLessThanOrEqual(4);
    });

    it("wires calm motion classes cleanly in HomePage without transition-all regressions", async () => {
      const html = renderToStaticMarkup(
        await HomePage({ searchParams: Promise.resolve({ ramadan: "false" }) })
      );

      expect(html).toContain("hp-enter");
      expect(html).toContain("hp-delay-1");
      expect(html).toContain("hp-delay-2");
      expect(html).toContain("hp-delay-3");
      expect(html).toContain("hp-reveal");
      expect(html).toContain("hp-card-lift");
      expect(html).toContain("hp-ambient-float");
      expect(html).toContain("hp-ambient-breathe");
      expect(pageSource).not.toContain("transition-all");
    });
  });

  describe("AC-03: Progressive Scroll-Reveal via CSS View Timeline", () => {
    it("gates .hp-reveal inside @supports ((animation-timeline: view()) and (animation-range: entry)) with timeline/range declared AFTER animation shorthand", () => {
      const noPrefBlock = extractBalancedBlock(
        globalsCss,
        /@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/
      );
      expect(noPrefBlock).not.toBeNull();

      const supportsBlock = extractBalancedBlock(
        noPrefBlock as string,
        /@supports\s*\(\s*\(\s*animation-timeline\s*:\s*view\(\)\s*\)\s*and\s*\(\s*animation-range\s*:\s*entry\s*\)\s*\)/
      );
      expect(supportsBlock).not.toBeNull();

      const revealRule = extractBalancedBlock(
        supportsBlock as string,
        /\.hp-reveal\s*\{/
      );
      expect(revealRule).not.toBeNull();

      const rule = revealRule as string;
      const animationIdx = rule.search(/\banimation\s*:/);
      const timelineIdx = rule.search(/\banimation-timeline\s*:\s*view\(\)/);
      const rangeIdx = rule.search(/\banimation-range\s*:\s*entry\b/);

      expect(animationIdx).toBeGreaterThanOrEqual(0);
      expect(timelineIdx).toBeGreaterThan(animationIdx);
      expect(rangeIdx).toBeGreaterThan(animationIdx);
    });
  });

  describe("AC-04: Strict prefers-reduced-motion Compliance", () => {
    it("keeps all .hp-* motion rules strictly opt-in so default/reduced-motion state stays static and visible (opacity: 1)", () => {
      const cssOutsideNoPref = stripBalancedBlocks(
        globalsCss,
        /@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/
      );

      // No motion classes or hp-* keyframes outside the no-preference media query
      expect(cssOutsideNoPref).not.toMatch(/\.hp-enter\b/);
      expect(cssOutsideNoPref).not.toMatch(/\.hp-delay-[123]\b/);
      expect(cssOutsideNoPref).not.toMatch(/\.hp-ambient-float\b/);
      expect(cssOutsideNoPref).not.toMatch(/\.hp-ambient-breathe\b/);
      expect(cssOutsideNoPref).not.toMatch(/\.hp-reveal\b/);
      expect(cssOutsideNoPref).not.toMatch(/@keyframes\s+hp-/);

      // Non-spatial .hp-card-lift fallback outside media query must NOT animate transform or set opacity: 0
      const baseCardLift = extractBalancedBlock(
        cssOutsideNoPref,
        /\.hp-card-lift\s*\{/
      );
      expect(baseCardLift).not.toBeNull();
      expect(baseCardLift).not.toContain("transform");
      expect(baseCardLift).not.toContain("animation");
      expect(baseCardLift).not.toContain("opacity");

      // Preserve existing reduced-motion rule for Ramadan lantern sway
      const reduceBlock = extractBalancedBlock(
        globalsCss,
        /@media\s*\(\s*prefers-reduced-motion\s*:\s*reduce\s*\)/
      );
      expect(reduceBlock).not.toBeNull();
      expect(reduceBlock).toContain(".animate-lantern-sway");
      expect(reduceBlock).toContain("animation: none");
    });

    it("guards Tailwind utility micro-animations on HomePage with motion-reduce classes", () => {
      expect(pageSource).toContain("motion-reduce:animate-none");
      expect(pageSource).toContain("motion-reduce:transform-none");
    });
  });

  describe("AC-05: Zero CLS & 100% Compositor-Only CSS Keyframes", () => {
    it("ensures every @keyframes hp-* block animates strictly opacity and/or transform (zero layout/paint properties)", () => {
      const noPrefBlock = extractBalancedBlock(
        globalsCss,
        /@media\s*\(\s*prefers-reduced-motion\s*:\s*no-preference\s*\)/
      );
      expect(noPrefBlock).not.toBeNull();

      const keyframeNames = [
        "hp-fade-up",
        "hp-gentle-float",
        "hp-soft-breathe",
        "hp-scroll-reveal",
      ];
      const allowedProps = new Set(["opacity", "transform"]);

      for (const name of keyframeNames) {
        const kfBody = extractBalancedBlock(
          noPrefBlock as string,
          new RegExp(`@keyframes\\s+${name}\\b`)
        );
        expect(kfBody, `Missing @keyframes ${name}`).not.toBeNull();

        // Extract every `property: value;` declaration inside the keyframe stops
        const declMatches = [
          ...(kfBody as string).matchAll(/([a-z-]+)\s*:\s*[^;{}]+;/gi),
        ];
        expect(declMatches.length).toBeGreaterThan(0);

        for (const match of declMatches) {
          const prop = match[1].toLowerCase();
          expect(
            allowedProps.has(prop),
            `Non-compositor property "${prop}" found in @keyframes ${name}`
          ).toBe(true);
        }
      }
    });

    it("locks explicit container dimensions (aspect/height/width) around every illustration in HomePage for CLS = 0", () => {
      expect(pageSource).toContain(
        "w-[220px] sm:w-[268px] lg:w-[344px] max-w-full aspect-[4/3] shrink-0"
      );
      expect(pageSource).toContain("w-36 sm:w-44 h-7");
      expect(pageSource).toContain(
        "w-24 h-24 md:w-32 md:h-32 lg:w-36 lg:h-36 aspect-square shrink-0"
      );
      expect(pageSource).toContain(
        "w-28 md:w-32 lg:w-36 aspect-[6/5] shrink-0"
      );
      expect(pageSource).toContain("w-12 sm:w-14 aspect-[9/7] shrink-0");
    });
  });

  describe("AC-06: Light & Dark Mode Harmony and Ramadan Seasonal Compatibility", () => {
    it("uses CSS custom properties exclusively in homepage-illustrations.tsx with zero hardcoded hex or rgb colors", () => {
      expect(illustrationsSource).toContain("var(--primary)");
      expect(illustrationsSource).toContain("var(--accent)");
      expect(illustrationsSource).toContain("var(--gold-warm)");
      expect(illustrationsSource).toContain("var(--card)");
      expect(illustrationsSource).toContain("var(--border)");
      expect(illustrationsSource).toContain("var(--muted-foreground)");
      expect(illustrationsSource).toContain("var(--haid-ring)");
      expect(illustrationsSource).toContain("var(--suci-ring)");
      expect(illustrationsSource).toContain("var(--fertile-ring)");

      // Zero hardcoded hex or rgb/hsl colors in SVG illustration file
      expect(illustrationsSource).not.toMatch(/#[0-9a-fA-F]{3,8}\b/);
      expect(illustrationsSource).not.toMatch(/\brgba?\s*\(/i);
      expect(illustrationsSource).not.toMatch(/\bhsla?\s*\(/i);
    });

    it("renders HomePage cleanly in Ramadan mode (ramadan=true) with safe-zone spacing and z-index separation", async () => {
      const htmlRamadan = renderToStaticMarkup(
        await HomePage({ searchParams: Promise.resolve({ ramadan: "true" }) })
      );

      // Ramadan seasonal ornaments present
      expect(htmlRamadan).toContain("Bulan Suci Ramadan");
      expect(htmlRamadan).toContain('id="hilal-crescent-grad"');
      expect(htmlRamadan).toContain('id="fanous-glow-grad"');
      expect(htmlRamadan).toContain("animate-lantern-sway");

      // Safe-zone top padding and z-index layering (z-0 ornaments vs z-10 hero content)
      expect(htmlRamadan).toContain("pt-14 pb-12 md:pt-16 md:pb-16");
      expect(htmlRamadan).toContain("lg:pt-6");
      expect(htmlRamadan).toContain("z-0 pointer-events-none select-none");
      expect(htmlRamadan).toContain("relative z-10");

      // HeroEditorialIllustration still rendered cleanly alongside Ramadan ornaments
      expect(htmlRamadan).toContain('id="hp-hero-glow-rad"');
      expect(htmlRamadan).toContain('viewBox="0 0 360 270"');
    });

    it("renders HomePage cleanly in Non-Ramadan mode (ramadan=false) without Ramadan ornaments while preserving all 5 illustrations", async () => {
      const htmlNormal = renderToStaticMarkup(
        await HomePage({ searchParams: Promise.resolve({ ramadan: "false" }) })
      );

      expect(htmlNormal).not.toContain("Bulan Suci Ramadan");
      expect(htmlNormal).not.toContain('id="hilal-crescent-grad"');
      expect(htmlNormal).not.toContain('id="fanous-glow-grad"');
      expect(htmlNormal).toContain("pt-10 pb-12 md:pt-14 md:pb-16");

      // All 5 editorial illustrations remain rendered
      for (const item of illustrationComponents) {
        expect(htmlNormal).toContain(`viewBox="${item.expectedViewBox}"`);
        for (const defId of item.expectedIds) {
          expect(htmlNormal).toContain(`id="${defId}"`);
        }
      }
    });
  });

  describe("AC-07: Zero External Dependencies, Server Component Compliance & Zero Suppressions", () => {
    it("verifies homepage-illustrations.tsx and page.tsx are pure React Server Components (no 'use client')", () => {
      expect(illustrationsSource).not.toMatch(/["']use client["']/);
      expect(pageSource).not.toMatch(/["']use client["']/);
    });

    it("verifies package.json contains zero external animation libraries", () => {
      const allDeps = {
        ...(packageJson.dependencies ?? {}),
        ...(packageJson.devDependencies ?? {}),
      };
      const forbiddenAnimationLibs = [
        "framer-motion",
        "motion",
        "gsap",
        "lottie-react",
        "lottie-web",
        "aos",
        "react-spring",
        "@react-spring/web",
        "animejs",
        "lenis",
      ];
      for (const lib of forbiddenAnimationLibs) {
        expect(allDeps[lib], `Unexpected animation dependency: ${lib}`).toBeUndefined();
      }
    });

    it("verifies modified/created files contain zero lint or TypeScript suppression comments", () => {
      const suppressionPattern =
        /@ts-ignore|@ts-expect-error|@ts-nocheck|eslint-disable|stylelint-disable|@SuppressWarnings/i;

      expect(illustrationsSource).not.toMatch(suppressionPattern);
      expect(pageSource).not.toMatch(suppressionPattern);
      expect(globalsCss).not.toMatch(suppressionPattern);
    });
  });

  describe("AC-08: SVG Security, Accessibility & <defs> ID Uniqueness", () => {
    it("verifies every illustration <svg> has aria-hidden='true', focusable='false', explicit viewBox, and zero XSS/injection vectors", () => {
      const dangerousPatterns = [
        /<script\b/i,
        /<foreignobject\b/i,
        /\bon[a-z]+\s*=/i,
        /javascript:/i,
        /data:text\/html/i,
        /<!entity/i,
        /dangerouslySetInnerHTML/,
      ];

      // Source-level security check
      for (const pattern of dangerousPatterns) {
        expect(illustrationsSource).not.toMatch(pattern);
      }

      // No external http(s) URLs in SVG attributes except standard xmlns="http://www.w3.org/2000/svg"
      const sourceWithoutXmlns = illustrationsSource.replaceAll(
        'xmlns="http://www.w3.org/2000/svg"',
        ""
      );
      expect(sourceWithoutXmlns).not.toMatch(/https?:\/\//i);

      // Rendered markup check per component
      for (const item of illustrationComponents) {
        const html = renderToStaticMarkup(<item.Component />);
        expect(html).toContain('aria-hidden="true"');
        expect(html).toContain('focusable="false"');
        expect(html).toContain(`viewBox="${item.expectedViewBox}"`);
        expect(html).toContain('xmlns="http://www.w3.org/2000/svg"');

        for (const pattern of dangerousPatterns) {
          expect(html).not.toMatch(pattern);
        }

        // Verify all component <defs> IDs use exact prefix and every url(#...) resolves
        const defsIds = extractDefsIds(html);
        expect(defsIds).toEqual(item.expectedIds);
        for (const id of defsIds) {
          expect(id.startsWith(item.expectedPrefix)).toBe(true);
        }

        const urlRefs = extractUrlReferences(html);
        for (const ref of urlRefs) {
          expect(
            defsIds.includes(ref),
            `Unresolved url(#${ref}) in ${item.name}`
          ).toBe(true);
        }
      }
    });

    it("verifies zero duplicate <defs> IDs when all 5 illustrations and all islamic-ornaments components render together", () => {
      const combinedHtml = renderToStaticMarkup(
        <div>
          <IslamicBackgroundPattern />
          <RamadanHilal />
          <RamadanFanous />
          <RamadanPillBadge />
          <IslamicDivider />
          <TazhibCorner />
          <RubElHizb />
          <HeroEditorialIllustration />
          <CycleWellnessIllustration />
          <HadithManuscriptIllustration />
          <PillarSectionMotif />
          <ChapterShelfAccent />
        </div>
      );

      const allDefsIds = extractDefsIds(combinedHtml);
      const uniqueIds = new Set(allDefsIds);
      expect(allDefsIds.length).toBe(20); // 6 from islamic-ornaments + 14 from homepage-illustrations
      expect(uniqueIds.size).toBe(allDefsIds.length);
    });

    it("verifies zero duplicate hp-* <defs> IDs and zero XSS vectors across full HomePage renders (ramadan=true and ramadan=false)", async () => {
      const dangerousPatterns = [
        /<script\b/i,
        /<foreignobject\b/i,
        /\bon[a-z]+\s*=/i,
        /javascript:/i,
        /data:text\/html/i,
      ];

      for (const ramadanValue of ["true", "false"] as const) {
        const html = renderToStaticMarkup(
          await HomePage({
            searchParams: Promise.resolve({ ramadan: ramadanValue }),
          })
        );

        for (const pattern of dangerousPatterns) {
          expect(html).not.toMatch(pattern);
        }

        const allDefsIds = extractDefsIds(html);
        const hpDefsIds = allDefsIds.filter((id) => id.startsWith("hp-"));
        const nonHpDefsIds = new Set(
          allDefsIds.filter((id) => !id.startsWith("hp-"))
        );

        // Exactly 14 unique hp-* defs IDs rendered once each with zero duplicates
        expect(hpDefsIds.length).toBe(14);
        expect(new Set(hpDefsIds).size).toBe(14);

        // Zero collision between hp-* IDs and existing islamic-ornaments IDs
        for (const id of hpDefsIds) {
          expect(nonHpDefsIds.has(id)).toBe(false);
        }

        // Every url(#hp-...) reference resolves cleanly to a defined hp-* ID
        const hpRefs = extractUrlReferences(html).filter((ref) =>
          ref.startsWith("hp-")
        );
        const hpIdSet = new Set(hpDefsIds);
        for (const ref of hpRefs) {
          expect(hpIdSet.has(ref)).toBe(true);
        }
      }
    });
  });
});
