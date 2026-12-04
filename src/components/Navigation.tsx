"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { BRAND_PROFILE } from "@/data/portfolioData";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/expertise", label: "Expertise" },
  { href: "/case-studies", label: "Case Studies" },
  { href: "/insights", label: "Insights" },
  { href: "/contact", label: "Contact" },
];

export default function Navigation() {
  const pathname = usePathname();
  const [openForPathname, setOpenForPathname] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const mobileOpen = openForPathname === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenForPathname(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "border-b border-navy/12 bg-paper/95 shadow-[0_4px_24px_-12px_rgba(11,21,40,0.12)] backdrop-blur-md"
          : "border-b border-navy/10 bg-paper/90 backdrop-blur-sm"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-navy focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-paper"
      >
        Skip to content
      </a>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
        {/* Brand Wordmark */}
        <Link
          href="/"
          aria-label="Emmanuel Ideh — Home"
          className="group flex items-center gap-3"
        >
          <span className="flex h-10 w-10 items-center justify-center border border-navy/20 bg-navy-deep font-heading text-base font-medium tracking-wider text-paper transition-colors group-hover:border-bronze">
            {BRAND_PROFILE.monogram}
          </span>
          <div className="flex flex-col">
            <span className="font-heading text-base font-medium leading-tight tracking-tight text-navy sm:text-lg">
              {BRAND_PROFILE.fullName}
            </span>
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.14em] text-ink-muted sm:inline">
              Product &amp; Growth Strategist
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Primary navigation" className="hidden lg:block">
          <ul className="flex items-center gap-1 xl:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      isActive
                        ? "text-navy font-semibold"
                        : "text-ink-secondary hover:text-navy"
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="absolute inset-x-3 -bottom-0.5 h-[2px] bg-bronze"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Desktop CTA + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <Link
            href="/contact"
            className="hidden items-center gap-1.5 border border-navy bg-navy px-4 py-2.5 text-xs font-semibold tracking-wide text-paper transition-all hover:bg-navy-deep sm:inline-flex"
          >
            <span>Let&apos;s Work Together</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-bronze-light" aria-hidden="true" />
          </Link>

          <button
            type="button"
            onClick={() =>
              setOpenForPathname((prev) => (prev === pathname ? null : pathname))
            }
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation-drawer"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-10 w-10 items-center justify-center border border-navy/20 bg-white text-navy transition-colors hover:border-navy lg:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation-drawer"
          className="border-t border-navy/12 bg-paper px-5 pb-6 pt-4 shadow-xl lg:hidden"
        >
          <nav aria-label="Mobile navigation">
            <ul className="divide-y divide-navy/10">
              {NAV_LINKS.map((link) => {
                const isActive =
                  link.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(link.href);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={isActive ? "page" : undefined}
                      onClick={() => setOpenForPathname(null)}
                      className={`flex items-center justify-between py-3.5 text-base font-medium ${
                        isActive ? "font-semibold text-navy" : "text-ink-secondary"
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && (
                        <span className="font-mono text-[10px] uppercase tracking-widest text-bronze">
                          Current
                        </span>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 flex flex-col gap-3 border-t border-navy/10 pt-5">
              <Link
                href="/contact"
                onClick={() => setOpenForPathname(null)}
                className="btn-primary-dark w-full justify-center"
              >
                <span>Let&apos;s Work Together</span>
                <ArrowUpRight className="h-4 w-4 text-bronze-light" aria-hidden="true" />
              </Link>
              <div className="flex items-center justify-between text-xs text-ink-muted">
                <a
                  href={`mailto:${BRAND_PROFILE.email}`}
                  className="underline underline-offset-4 hover:text-navy"
                >
                  {BRAND_PROFILE.email}
                </a>
                <a
                  href={BRAND_PROFILE.cvPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono uppercase tracking-wider text-bronze hover:text-navy"
                >
                  CV (PDF) ↗
                </a>
              </div>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
