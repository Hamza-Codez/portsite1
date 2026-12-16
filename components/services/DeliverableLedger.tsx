"use client";

import * as React from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { canHoverPointer } from "@/lib/useMediaQuery";
import type { DomainPavilion } from "@/lib/types";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type DeliverableItem = NonNullable<
  DomainPavilion["businessValue"]
>["coreDeliverables"][number];

interface DeliverableLedgerProps {
  deliverables: readonly DeliverableItem[];
  surface?: "obsidian" | "elevated";
}

export function DeliverableLedger({
  deliverables,
  surface = "elevated",
}: DeliverableLedgerProps) {
  const [hoveredIdx, setHoveredIdx] = React.useState<number | null>(null);
  const hasInteractedRef = React.useRef(false);

  const ledgerRef = React.useRef<HTMLDivElement | null>(null);
  const barRefs = React.useRef<(HTMLSpanElement | null)[]>([]);
  const fumeRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const crosshairRefs = React.useRef<(HTMLDivElement | null)[]>([]);
  const contentRefs = React.useRef<(HTMLDivElement | null)[]>([]);

  // Initialize GPU transforms & ScrollTrigger staggered reveal (Tailwind v4-safe)
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      deliverables.forEach((_, idx) => {
        const barEl = barRefs.current[idx];
        const fumeEl = fumeRefs.current[idx];
        const crosshairEl = crosshairRefs.current[idx];
        const contentEl = contentRefs.current[idx];

        if (barEl) {
          gsap.set(barEl, { scaleY: 0, transformOrigin: "top center" });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.45,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
        if (crosshairEl) {
          gsap.set(crosshairEl, { opacity: 0.3, rotation: 0 });
        }
        if (contentEl) {
          gsap.set(contentEl, { x: 0, opacity: 1 });
        }
      });

      const validContents = contentRefs.current.filter(
        (el): el is HTMLDivElement => el !== null
      );

      if (ledgerRef.current && validContents.length > 0) {
        gsap.fromTo(
          validContents,
          { y: 18, opacity: 0.001 },
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            stagger: 0.09,
            ease: "power3.out",
            scrollTrigger: {
              trigger: ledgerRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }
    }, ledgerRef);

    return () => ctx.revert();
  }, [deliverables]);

  // 4-Layer GSAP hover spotlight + sibling attenuation
  React.useEffect(() => {
    if (!hasInteractedRef.current) return;

    deliverables.forEach((_, idx) => {
      const isHovered = hoveredIdx === idx;
      const hasOtherHover = hoveredIdx !== null && hoveredIdx !== idx;

      const barEl = barRefs.current[idx];
      const fumeEl = fumeRefs.current[idx];
      const crosshairEl = crosshairRefs.current[idx];
      const contentEl = contentRefs.current[idx];

      if (barEl) {
        gsap.to(barEl, {
          scaleY: isHovered ? 1 : 0,
          duration: 0.38,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }
      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : hasOtherHover ? 0.24 : 0.45,
          scale: isHovered ? 1.03 : hasOtherHover ? 0.92 : 0.94,
          duration: 0.45,
          ease: "sine.out",
          overwrite: "auto",
        });
      }
      if (crosshairEl) {
        gsap.to(crosshairEl, {
          opacity: isHovered ? 0.9 : hasOtherHover ? 0.18 : 0.3,
          rotation: isHovered ? 90 : 0,
          duration: 0.42,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
      if (contentEl) {
        gsap.to(contentEl, {
          x: isHovered ? 4 : 0,
          opacity: hasOtherHover ? 0.72 : 1,
          duration: 0.34,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredIdx, deliverables]);

  const shellClasses =
    surface === "obsidian"
      ? "border border-[rgba(10,10,11,0.2)] bg-[#0A0A0B] text-[#FFFFFF]"
      : "border border-[rgba(244,243,239,0.14)] bg-[#121316] text-[#FFFFFF]";

  return (
    <div
      ref={ledgerRef}
      onMouseLeave={() => {
        if (!canHoverPointer()) return;
        hasInteractedRef.current = true;
        setHoveredIdx(null);
      }}
      className={`${shellClasses} divide-y divide-[rgba(244,243,239,0.14)] rounded-none`}
    >
      {deliverables.map((item, idx) => (
        <div
          key={item.title}
          onMouseEnter={() => {
            if (!canHoverPointer()) return;
            hasInteractedRef.current = true;
            setHoveredIdx(idx);
          }}
          className="relative p-6 sm:p-7 overflow-hidden"
        >
          {/* Layer 1: Left 2px Vermilion Datum Bar */}
          <span
            ref={(el) => {
              barRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#E63216] z-20"
          />

          {/* Layer 2: Grounded Bottom-Right Vermilion Corner Fume */}
          <div
            ref={(el) => {
              fumeRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 select-none z-0"
            style={{
              background:
                "radial-gradient(ellipse 340px 120px at 100% 100%, rgba(230, 50, 22, 0.55) 0%, rgba(230, 50, 22, 0.22) 35%, rgba(230, 50, 22, 0.06) 65%, transparent 80%)",
            }}
          />

          {/* Layer 3: Pure-CSS Top-Right Architectural Registration Crosshair */}
          <div
            ref={(el) => {
              crosshairRefs.current[idx] = el;
            }}
            aria-hidden="true"
            className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10"
          >
            <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
            <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
          </div>

          {/* Layer 4: Stage Content */}
          <div
            ref={(el) => {
              contentRefs.current[idx] = el;
            }}
            className="relative z-10 space-y-2 pr-4"
          >
            <div className="flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216]">
                {item.timeline}
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                STAGE 0{idx + 1}
              </span>
            </div>
            <h3 className="font-[family-name:var(--font-space-grotesk)] text-base sm:text-lg font-bold uppercase tracking-[-0.02em] text-[#FFFFFF]">
              {item.title}
            </h3>
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-[#FFFFFF]">
              {item.deliverable}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
