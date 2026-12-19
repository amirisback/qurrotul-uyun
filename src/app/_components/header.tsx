"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useFavorites } from "@/lib/use-favorites";
import { SearchModal } from "./search-modal";
import { MobileDrawer } from "./mobile-drawer";
import { ThemeSwitcher } from "./theme-switcher";
import { LanguageSwitcher } from "./language-switcher";
import { RubElHizb } from "./islamic-ornaments";

export function Header() {
  const pathname = usePathname();
  const { totalFavorites, isLoaded } = useFavorites();
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !isSearchOpen) {
        e.preventDefault();
        setIsSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isSearchOpen]);

  const navLinks = [
    { href: "/", label: "Beranda" },
    { href: "/kitab", label: "Kitab" },
    { href: "/doa", label: "Doa" },
    { href: "/panduan-waktu", label: "Waktu Jima'" },
    { href: "/siklus-haid", label: "Siklus Haid" },
    { href: "/tentang", label: "Tentang" },
  ];

  const isRouteActive = (href: string): boolean =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  const isFavoritesActive = isRouteActive("/favorit");

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/75 bg-background/85 backdrop-blur-xl supports-[backdrop-filter]:bg-background/75 transition-colors duration-200">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 xl:gap-4 px-4 sm:px-6 xl:px-8">
          {/* Zone 1 — Brand Lockup */}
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

          {/* Zone 2 — Desktop Navigation Capsule */}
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

          {/* Zone 3 — Right Utility Cluster */}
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

            {/* 4. Theme Switcher (Desktop & Tablet) */}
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
        </div>
        {/* Subtle Ramadan Golden Rim */}
        <div
          className="h-px w-full bg-gradient-to-r from-transparent via-accent/35 dark:via-accent/45 to-transparent"
          aria-hidden="true"
        />
      </header>

      {/* Global Search Modal */}
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />

      {/* Mobile Drawer Menu */}
      <MobileDrawer
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOpenSearch={() => setIsSearchOpen(true)}
      />
    </>
  );
}
