"use client";

import * as React from "react";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import { useReducedMotion } from "@/lib/useMediaQuery";

export function KeyboardSectionNavigation() {
  const lenis = useLenis();
  const prefersReduced = useReducedMotion();
  const [announcement, setAnnouncement] = useState("");
  const [showHint, setShowHint] = useState(false);

  useEffect(() => {
    // Show keyboard navigation hint briefly on initial load
    const timer = setTimeout(() => {
      setShowHint(true);
    }, 1500);

    const hideTimer = setTimeout(() => {
      setShowHint(false);
    }, 7000);

    return () => {
      clearTimeout(timer);
      clearTimeout(hideTimer);
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in form controls
      const activeTag = document.activeElement?.tagName?.toLowerCase();
      if (
        activeTag === "input" ||
        activeTag === "textarea" ||
        activeTag === "select" ||
        (document.activeElement as HTMLElement)?.isContentEditable
      ) {
        return;
      }

      // Don't intercept if modifier keys are pressed (e.g. Cmd+K, Ctrl+J)
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      const key = e.key.toLowerCase();
      if (key !== "j" && key !== "k") return;

      const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
      if (sections.length === 0) return;

      // Find current scroll position
      const scrollY = window.scrollY || window.pageYOffset;
      const navOffset = 120; // Clearance offset

      if (key === "j") {
        // Find the next section below current viewport
        const nextSection = sections.find((s) => s.offsetTop > scrollY + navOffset + 20);
        if (nextSection) {
          e.preventDefault();
          const label = nextSection.getAttribute("aria-label") || nextSection.id;
          setAnnouncement(`Navigated to ${label}`);
          lenis?.scrollTo(nextSection, {
            offset: -96,
            duration: prefersReduced ? 0 : 0.9,
            immediate: !!prefersReduced,
          });
        }
      } else if (key === "k") {
        // Find the closest previous section above current viewport
        const prevSections = sections.filter((s) => s.offsetTop < scrollY + navOffset - 20);
        const prevSection = prevSections[prevSections.length - 1];
        if (prevSection) {
          e.preventDefault();
          const label = prevSection.getAttribute("aria-label") || prevSection.id;
          setAnnouncement(`Navigated to ${label}`);
          lenis?.scrollTo(prevSection, {
            offset: -96,
            duration: prefersReduced ? 0 : 0.9,
            immediate: !!prefersReduced,
          });
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [lenis, prefersReduced]);

  return (
    <>
      {/* Screen Reader Polite Announcement Region */}
      <div
        className="sr-only"
        role="status"
        aria-live="polite"
        aria-atomic="true"
      >
        {announcement}
      </div>

      {/* Discreet Keyboard Traversal Keycap Pill */}
      {showHint && (
        <aside
          aria-label="Keyboard shortcuts"
          className="fixed bottom-4 right-4 z-40 hidden lg:flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-950/85 px-3 py-1.5 backdrop-blur-md shadow-xl text-[#FFFFFF] font-mono text-[10px] select-none transition-opacity duration-500"
        >
          <div className="flex items-center gap-1">
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200 border border-zinc-700 font-bold">J</kbd>
            <kbd className="rounded bg-zinc-800 px-1.5 py-0.5 text-zinc-200 border border-zinc-700 font-bold">K</kbd>
          </div>
          <span className="text-[#FFFFFF]">Navigate Sections</span>
          <button
            type="button"
            onClick={() => setShowHint(false)}
            aria-label="Dismiss keyboard shortcut hint"
            className="text-[#FFFFFF] hover:text-white ml-1 font-bold text-xs"
          >
            &times;
          </button>
        </aside>
      )}
    </>
  );
}
