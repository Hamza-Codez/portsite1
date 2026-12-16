"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import type { Article } from "@/lib/articles";
import { canHoverPointer } from "@/lib/useMediaQuery";

interface AdjacentArticleRailProps {
  prev?: Article | null;
  next?: Article | null;
}

export function AdjacentArticleRail({ prev, next }: AdjacentArticleRailProps) {
  const [hoveredSide, setHoveredSide] = React.useState<"prev" | "next" | null>(
    null
  );

  const rootRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const labelRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});

  React.useEffect(() => {
    const ctx = gsap.context(() => {
      (["prev", "next"] as const).forEach((side) => {
        const cardEl = cardRefs.current[side];
        const seamEl = seamRefs.current[side];
        const fumeEl = fumeRefs.current[side];
        const labelEl = labelRefs.current[side];

        if (cardEl) gsap.set(cardEl, { y: 0 });
        if (seamEl) {
          gsap.set(seamEl, {
            scaleX: 0,
            transformOrigin: side === "prev" ? "right center" : "left center",
          });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.35,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
        if (labelEl) gsap.set(labelEl, { x: 0 });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [prev?.slug, next?.slug]);

  React.useEffect(() => {
    (["prev", "next"] as const).forEach((side) => {
      const isHovered = hoveredSide === side;
      const cardEl = cardRefs.current[side];
      const seamEl = seamRefs.current[side];
      const fumeEl = fumeRefs.current[side];
      const labelEl = labelRefs.current[side];

      if (cardEl) {
        gsap.to(cardEl, {
          y: isHovered ? -4 : 0,
          duration: 0.4,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: 0.45,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : 0.35,
          scale: isHovered ? 1 : 0.94,
          duration: 0.5,
          ease: "sine.out",
          overwrite: "auto",
        });
      }
      if (labelEl) {
        gsap.to(labelEl, {
          x: isHovered ? (side === "prev" ? -5 : 5) : 0,
          duration: 0.36,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredSide]);

  return (
    <div ref={rootRef}>
      {/* Adjacent Essay Traversal Rail */}
      {(prev || next) && (
        <nav
          aria-label="Adjacent Essay Traversal"
          onMouseLeave={() => {
            if (canHoverPointer()) setHoveredSide(null);
          }}
          className="mt-12 pt-8 border-t border-[rgba(244,243,239,0.14)] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          {prev ? (
            <Link
              ref={(el) => {
                cardRefs.current.prev = el;
              }}
              href={`/writing/${prev.slug}`}
              onMouseEnter={() => {
                if (canHoverPointer()) setHoveredSide("prev");
              }}
              className={`relative flex flex-col justify-between border bg-[#121316] p-5 sm:p-6 transition-colors duration-300 rounded-none overflow-hidden group ${
                hoveredSide === "prev"
                  ? "border-[#E63216]"
                  : "border-[rgba(244,243,239,0.14)]"
              }`}
            >
              <span
                ref={(el) => {
                  seamRefs.current.prev = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
              />
              <div
                ref={(el) => {
                  fumeRefs.current.prev = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 200px 90px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)",
                }}
              />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <span
                  ref={(el) => {
                    labelRefs.current.prev = el;
                  }}
                  className="inline-block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors mb-3"
                >
                  ← PREVIOUS ESSAY
                </span>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                    {prev.track} · {prev.readingTime}
                  </span>
                  <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold uppercase tracking-[-0.02em] text-[#FFFFFF] line-clamp-2">
                    {prev.title}
                  </h4>
                </div>
              </div>
            </Link>
          ) : (
            <div className="border border-dashed border-[rgba(244,243,239,0.14)] p-5 sm:p-6 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF] rounded-none">
              OPENING ESSAY OF ARCHIVE
            </div>
          )}

          {next ? (
            <Link
              ref={(el) => {
                cardRefs.current.next = el;
              }}
              href={`/writing/${next.slug}`}
              onMouseEnter={() => {
                if (canHoverPointer()) setHoveredSide("next");
              }}
              className={`relative flex flex-col justify-between border bg-[#121316] p-5 sm:p-6 text-left sm:text-right transition-colors duration-300 rounded-none overflow-hidden group ${
                hoveredSide === "next"
                  ? "border-[#E63216]"
                  : "border-[rgba(244,243,239,0.14)]"
              }`}
            >
              <span
                ref={(el) => {
                  seamRefs.current.next = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
              />
              <div
                ref={(el) => {
                  fumeRefs.current.next = el;
                }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 200px 90px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)",
                }}
              />

              <div className="relative z-10 flex flex-col justify-between h-full">
                <span
                  ref={(el) => {
                    labelRefs.current.next = el;
                  }}
                  className="inline-block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors mb-3"
                >
                  NEXT ESSAY →
                </span>
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                    {next.track} · {next.readingTime}
                  </span>
                  <h4 className="font-[family-name:var(--font-space-grotesk)] text-base font-bold uppercase tracking-[-0.02em] text-[#FFFFFF] line-clamp-2">
                    {next.title}
                  </h4>
                </div>
              </div>
            </Link>
          ) : (
            <div className="border border-dashed border-[rgba(244,243,239,0.14)] p-5 sm:p-6 flex items-center justify-center font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF] rounded-none">
              CONCLUDING ESSAY OF ARCHIVE
            </div>
          )}
        </nav>
      )}

      {/* Author Colophon with Grounded Fume & Drafting Marks */}
      <footer className="mt-8 pt-8 border-t border-[rgba(244,243,239,0.14)]">
        <div className="relative border border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 rounded-none overflow-hidden">
          {/* Grounded Bottom-Right Vermilion Corner Fume */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none z-0"
            style={{
              background:
                "radial-gradient(ellipse 300px 120px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
            }}
          />

          {/* Pure-CSS Top-Right Registration Crosshair */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10 opacity-35"
          >
            <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
            <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1">
              <span
                aria-hidden="true"
                className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
              >
                <span className="w-1 h-1 bg-[#E63216]" />
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                WRITTEN BY
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold uppercase tracking-[-0.035em] text-[#FFFFFF]">
              Muhammad Hamza Ahmad
            </h3>
            <p className="font-sans text-[14px] leading-[1.55] text-[#FFFFFF] mt-1 max-w-[42ch]">
              Software Engineer &amp; Systems Architect. Building AI-native
              workflows, scalable backends, and tactile user interfaces.
            </p>
          </div>

          <Link
            href="/#contact"
            className="relative z-10 w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center px-5 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors shrink-0 text-center whitespace-nowrap"
          >
            DISCUSS THIS TOPIC →
          </Link>
        </div>
      </footer>
    </div>
  );
}
