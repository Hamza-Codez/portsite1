"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { BrandMark } from "@/components/ui/BrandMark";

const NAV_LINKS = [
  { index: "01", name: "Home", href: "/" },
  { index: "02", name: "Projects", href: "/projects" },
  { index: "03", name: "Services", href: "/services" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const [openPathname, setOpenPathname] = React.useState<string | null>(null);
  const [activeSectionId, setActiveSectionId] = React.useState<string>("home");
  const mobileMenuOpen = openPathname === pathname;

  const setMobileMenuOpen = React.useCallback(
    (next: boolean | ((prev: boolean) => boolean)) => {
      setOpenPathname((prevPath) => {
        const wasOpen = prevPath === pathname;
        const shouldOpen = typeof next === "function" ? next(wasOpen) : next;
        return shouldOpen ? pathname : null;
      });
    },
    [pathname]
  );

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenPathname(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  React.useEffect(() => {
    if (pathname !== "/") return;

    const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (visible && visible.target.id) {
          setActiveSectionId(visible.target.id);
        }
      },
      {
        rootMargin: "-25% 0px -50% 0px",
        threshold: 0.1,
      }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [pathname]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {pathname === "/" ? `Active Scene: ${activeSectionId}` : `Active Route: ${pathname}`}
      </div>

      {/* Fixed Full-Width 0px Top Datum Bar */}
      <header className="fixed top-0 inset-x-0 z-50 h-14 bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.14)] rounded-none">
        <nav
          aria-label="Main Navigation"
          className="h-full max-w-7xl mx-auto pl-4 sm:pl-6 lg:pl-8 flex items-center justify-between"
        >
          {/* Left Brand Emblem + Wordmark */}
          <Link
            href="/"
            className="group inline-flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors rounded-none py-1"
          >
            <BrandMark className="w-6 h-6 shrink-0 transition-transform duration-200 group-hover:scale-[1.04]" />
            <span>HAMZA AHMAD</span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-7 h-full">
            {NAV_LINKS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`h-full flex items-center px-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] border-b-2 transition-colors rounded-none ${
                    active
                      ? "border-[#E63216] text-[#FFFFFF]"
                      : "border-transparent text-[#FFFFFF] hover:text-[#FFFFFF]"
                  }`}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>

          {/* Right Controls: Mobile Trigger + Flush Vermilion Contact CTA */}
          <div className="h-full flex items-center">
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="md:hidden h-full min-w-[48px] px-4 flex items-center justify-center text-[#FFFFFF] hover:text-[#E63216] border-l border-[rgba(244,243,239,0.14)] font-mono text-lg leading-none transition-colors rounded-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? "×" : "≡"}
            </button>

            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="h-full px-4 sm:px-6 flex items-center gap-1.5 bg-[#E63216] hover:bg-[#c82910] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none whitespace-nowrap"
            >
              <span>Contact</span>
              <DirectionalArrow direction="right" />
            </Link>
          </div>
        </nav>
      </header>

      {/* Editorial Class-A Mobile Navigation Sheet + Dismissible Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-14 z-30 md:hidden bg-[#000000]/80"
            />
            <motion.div
              key="mobile-nav-drawer"
              id="mobile-navigation"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="fixed top-14 inset-x-0 z-40 md:hidden max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain metallic-black-surface border-b-2 border-[#E63216] pb-[env(safe-area-inset-bottom)] rounded-none shadow-[0_24px_48px_rgba(0,0,0,0.85)]"
            >
              {/* Primary Editorial Route List (01..05) with Slow Graceful Slide-Right Cascade */}
              <div className="flex flex-col divide-y divide-[rgba(255,255,255,0.1)]">
                {NAV_LINKS.map((item, idx) => {
                  const active = isActive(item.href);
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        duration: 0.48,
                        delay: 0.06 + idx * 0.09,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                    >
                      <Link
                        href={item.href}
                        aria-current={active ? "page" : undefined}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`relative min-h-[56px] flex items-center justify-between px-5 py-3.5 transition-colors rounded-none border-l-[3px] ${
                          active
                            ? "border-l-[#E63216] bg-[rgba(230,50,22,0.08)] text-[#FFFFFF]"
                            : "border-l-transparent text-[#FFFFFF]/85 hover:text-[#FFFFFF] hover:bg-[rgba(255,255,255,0.03)]"
                        }`}
                      >
                        <div className="flex items-baseline gap-4">
                          <span
                            className={`font-mono text-[11px] font-bold tabular-nums tracking-[0.1em] ${
                              active ? "text-[#E63216]" : "text-[#FFFFFF]/40"
                            }`}
                          >
                            {item.index}
                          </span>
                          <span className="font-[family-name:var(--font-space-grotesk)] text-[21px] font-bold uppercase tracking-[-0.03em] leading-none">
                            {item.name}
                          </span>
                        </div>

                        <span
                          className={
                            active ? "text-[#E63216]" : "text-[#FFFFFF]/35"
                          }
                        >
                          <DirectionalArrow
                            direction={active ? "right" : "up-right"}
                            className="w-4 h-4"
                          />
                        </span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
