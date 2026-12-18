"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const NAV_LINKS = [
  { name: "Home", href: "/" },
  { name: "Services", href: "/services" },
  { name: "Projects", href: "/projects" },
  { name: "Writing", href: "/writing" },
  { name: "About", href: "/about" },
] as const;

const HOME_SCENES = [
  { id: "manifesto", label: "Manifesto" },
  { id: "projects", label: "Works" },
  { id: "capabilities", label: "Disciplines" },
  { id: "journey", label: "Trajectory" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [activeSectionId, setActiveSectionId] = React.useState<string>("home");

  React.useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMobileMenuOpen(false);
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
          {/* Left Wordmark */}
          <Link
            href="/"
            className="font-mono text-xs font-bold uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#E63216] transition-colors rounded-none py-1"
          >
            HAMZA AHMAD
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
                      ? "border-[#E63216] text-[#F4F3EF]"
                      : "border-transparent text-[#FFFFFF] hover:text-[#F4F3EF]"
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
              className="md:hidden h-full min-w-[48px] px-4 flex items-center justify-center text-[#F4F3EF] hover:text-[#E63216] border-l border-[rgba(244,243,239,0.14)] font-mono text-lg leading-none transition-colors rounded-none"
              aria-label="Toggle Navigation Menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? "×" : "≡"}
            </button>

            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="h-full px-4 sm:px-6 flex items-center gap-1.5 bg-[#E63216] hover:bg-[#c82910] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none whitespace-nowrap"
            >
              <span>Contact</span>
              <DirectionalArrow direction="right" />
            </Link>
          </div>
        </nav>
      </header>

      {/* Edge-to-Edge 0px Mobile Navigation Drawer + Dismissible Backdrop */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              key="mobile-nav-backdrop"
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 top-14 z-30 md:hidden bg-[#0A0A0B]/75"
            />
            <motion.div
              key="mobile-nav-drawer"
              id="mobile-navigation"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="fixed top-14 inset-x-0 z-40 md:hidden max-h-[calc(100dvh-3.5rem)] overflow-y-auto overscroll-contain bg-[#0A0A0B] border-b border-[rgba(244,243,239,0.14)] pb-[env(safe-area-inset-bottom)] rounded-none"
            >
              <div className="flex flex-col divide-y divide-[rgba(244,243,239,0.14)]">
                {NAV_LINKS.map((item) => {
                  const active = isActive(item.href);
                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`min-h-[48px] flex items-center justify-between py-3.5 px-6 font-mono text-xs font-medium uppercase tracking-[0.08em] transition-colors rounded-none ${
                        active
                          ? "bg-[#121316] text-[#E63216]"
                          : "text-[#F4F3EF] hover:bg-[#121316]"
                      }`}
                    >
                      <span>{item.name}</span>
                      {active && <DirectionalArrow direction="right" />}
                    </Link>
                  );
                })}
              </div>

              {pathname === "/" && (
                <div className="border-t border-[rgba(244,243,239,0.14)] px-6 py-4 bg-[#121316]">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] mb-2.5">
                    Index
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 border-t border-l border-[rgba(244,243,239,0.14)]">
                    {HOME_SCENES.map((scene) => (
                      <a
                        key={scene.id}
                        href={`#${scene.id}`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`min-h-[44px] py-2.5 px-2 flex items-center justify-center text-center font-mono text-[11px] uppercase tracking-[0.08em] border-r border-b border-[rgba(244,243,239,0.14)] transition-colors rounded-none ${
                          activeSectionId === scene.id
                            ? "bg-[#E63216] text-[#F4F3EF] font-bold"
                            : "bg-[#0A0A0B] text-[#FFFFFF] hover:text-[#F4F3EF]"
                        }`}
                      >
                        {scene.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
