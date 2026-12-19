import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

let mockPathname = "/";
let mockFavoritesCount = 0;
let mockFavoritesLoaded = true;
let isMockMounted = true;
let currentMockTheme = "system";

vi.mock("next/navigation", () => ({
  usePathname: () => mockPathname,
  useRouter: () => ({
    push: vi.fn(),
    replace: vi.fn(),
    prefetch: vi.fn(),
    back: vi.fn(),
    forward: vi.fn(),
    refresh: vi.fn(),
  }),
  useSearchParams: () => new URLSearchParams(),
}));

vi.mock("@/lib/use-favorites", () => ({
  useFavorites: () => ({
    totalFavorites: mockFavoritesCount,
    isLoaded: mockFavoritesLoaded,
  }),
}));

vi.mock("react", async () => {
  const actual = await vi.importActual<typeof import("react")>("react");
  return {
    ...actual,
    useSyncExternalStore: (
      _subscribe: (onStoreChange: () => void) => () => void,
      getSnapshot: () => boolean,
      getServerSnapshot?: () => boolean
    ) => {
      if (isMockMounted) {
        return getSnapshot();
      }
      return getServerSnapshot ? getServerSnapshot() : getSnapshot();
    },
  };
});

vi.mock("next-themes", () => ({
  useTheme: () => ({
    theme: currentMockTheme,
    setTheme: vi.fn(),
  }),
}));

import { Header } from "../header";

function extractDesktopNav(html: string): string {
  const match = html.match(/<nav\b[^>]*aria-label="Navigasi utama"[^>]*>[\s\S]*?<\/nav>/);
  return match ? match[0] : "";
}

describe("Header Component Unit & Responsive Layout Tests (TASK-004)", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    mockPathname = "/";
    mockFavoritesCount = 0;
    mockFavoritesLoaded = true;
    isMockMounted = true;
    currentMockTheme = "system";
  });

  it("renders 6 single-line desktop nav links with whitespace-nowrap and no duplicate Favorit text link", () => {
    const html = renderToStaticMarkup(<Header />);
    const navHtml = extractDesktopNav(html);

    expect(navHtml).toContain('aria-label="Navigasi utama"');
    expect(navHtml).toContain("hidden lg:flex");

    const linkMatches = navHtml.match(/<a\b[^>]*>/g) ?? [];
    expect(linkMatches).toHaveLength(6);

    for (const anchorTag of linkMatches) {
      expect(anchorTag).toContain("whitespace-nowrap");
      expect(anchorTag).toContain("shrink-0");
    }

    expect(navHtml).toContain(">Beranda<");
    expect(navHtml).toContain(">Kitab<");
    expect(navHtml).toContain(">Doa<");
    expect(navHtml).toContain(">Waktu Jima&#x27;<");
    expect(navHtml).toContain(">Siklus Haid<");
    expect(navHtml).toContain(">Tentang<");
    expect(navHtml).not.toContain('href="/favorit"');
    expect(navHtml).not.toContain(">Favorit<");
  });

  it("marks active route on '/' and nested '/kitab/*' with aria-current='page' and 4-cue indicator", () => {
    mockPathname = "/";
    const homeNav = extractDesktopNav(renderToStaticMarkup(<Header />));
    expect(homeNav).toMatch(/<a[^>]*aria-current="page"[^>]*href="\/"|<a[^>]*href="\/"[^>]*aria-current="page"/);
    expect(homeNav).toContain("bg-card text-primary font-semibold");
    expect(homeNav).toContain("h-[2px] w-4 -translate-x-1/2 rounded-full bg-primary");

    mockPathname = "/kitab/bab-1";
    const nestedNav = extractDesktopNav(renderToStaticMarkup(<Header />));
    expect(nestedNav).toMatch(
      /<a[^>]*aria-current="page"[^>]*href="\/kitab"|<a[^>]*href="\/kitab"[^>]*aria-current="page"/
    );
  });

  it("applies active styling and aria-current='page' to canonical Bookmark button on '/favorit'", () => {
    mockPathname = "/favorit";
    const html = renderToStaticMarkup(<Header />);
    const navHtml = extractDesktopNav(html);

    expect(navHtml).not.toContain('aria-current="page"');

    const bookmarkMatch = html.match(/<a\b[^>]*href="\/favorit"[^>]*>[\s\S]*?<\/a>/);
    expect(bookmarkMatch).not.toBeNull();
    const bookmarkHtml = bookmarkMatch![0];

    expect(bookmarkHtml).toContain('aria-current="page"');
    expect(bookmarkHtml).toContain("bg-accent/15");
    expect(bookmarkHtml).toContain("ring-1 ring-accent/45");
    expect(bookmarkHtml).toContain('fill="currentColor"');
    expect(bookmarkHtml).toContain("h-[2px] w-3.5 -translate-x-1/2 rounded-full bg-accent");
  });

  it("caps Bookmark favorites badge at 99+ when count exceeds 99 and formats accessible label", () => {
    mockFavoritesLoaded = true;
    mockFavoritesCount = 12;
    const html12 = renderToStaticMarkup(<Header />);
    expect(html12).toContain('aria-label="Item Favorit (12 tersimpan)"');
    expect(html12).toContain(">12<");

    mockFavoritesCount = 150;
    const html150 = renderToStaticMarkup(<Header />);
    expect(html150).toContain('aria-label="Item Favorit (150 tersimpan)"');
    expect(html150).toContain(">99+<");
    expect(html150).not.toContain(">150<");
  });

  it("uses max-w-7xl container, lg:flex desktop nav, lg:hidden hamburger, and preserves ThemeSwitcher & hidden LanguageSwitcher", () => {
    const html = renderToStaticMarkup(<Header />);

    expect(html).toContain("max-w-7xl");
    expect(html).toContain("hidden lg:flex");
    expect(html).toContain("lg:hidden");
    expect(html).toContain("hidden sm:flex items-center");
    expect(html).toContain('aria-label="Pilih tema tampilan"');
    expect(html).toContain('<span class="sr-only">Terang</span>');
    expect(html).toContain('<span class="sr-only">Gelap</span>');
    expect(html).toContain('<span class="sr-only">Sistem</span>');
    expect(html).toContain('<div class="hidden" aria-hidden="true">');

    const visibleHeaderHtml = html.replace(
      /<div class="hidden" aria-hidden="true">[\s\S]*?<\/div><\/div><\/div>/,
      ""
    );
    expect(visibleHeaderHtml).not.toContain("transition-all");
  });

  it("renders exact 96px compact ThemeSwitcher skeleton during SSR for zero CLS", () => {
    isMockMounted = false;
    const html = renderToStaticMarkup(<Header />);
    expect(html).toContain("w-[96px]");
    expect(html).toContain("h-[34px]");
    expect(html).toContain('role="status"');
  });
});
