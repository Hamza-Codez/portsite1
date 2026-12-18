"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { articles } from "@/lib/articles";
import { canHoverPointer } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { ParametricScaleField } from "@/components/projects/ParametricScaleField";

const TRACKS = [
  "All",
  "AI Systems",
  "Full-Stack",
  "UI/UX Craft",
  "Perspectives",
] as const;

export function WritingHub() {
  const [selectedTrack, setSelectedTrack] = React.useState<string>("All");
  const [hoveredSlug, setHoveredSlug] = React.useState<string | null>(null);

  const headerRef = React.useRef<HTMLElement | null>(null);
  const ledgerRef = React.useRef<HTMLDivElement | null>(null);
  const cardRefs = React.useRef<Record<string, HTMLAnchorElement | null>>({});
  const leftBarRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const seamRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});
  const fumeRefs = React.useRef<Record<string, HTMLDivElement | null>>({});
  const ctaRefs = React.useRef<Record<string, HTMLSpanElement | null>>({});

  const filteredArticles = React.useMemo(() => {
    if (selectedTrack === "All") return articles;
    return articles.filter((a) => a.track === selectedTrack);
  }, [selectedTrack]);

  const handleTrackChange = (track: string) => {
    setHoveredSlug(null);
    setSelectedTrack(track);
  };

  // Initialize GSAP resting states cleanly (zero Tailwind v4 scale/opacity conflicts)
  React.useEffect(() => {
    const ctx = gsap.context(() => {
      filteredArticles.forEach((article) => {
        const slug = article.slug;
        const cardEl = cardRefs.current[slug];
        const leftBarEl = leftBarRefs.current[slug];
        const seamEl = seamRefs.current[slug];
        const fumeEl = fumeRefs.current[slug];
        const ctaEl = ctaRefs.current[slug];

        if (cardEl) gsap.set(cardEl, { y: 0, opacity: 1 });
        if (leftBarEl) {
          gsap.set(leftBarEl, { scaleY: 0, transformOrigin: "top center" });
        }
        if (seamEl) {
          gsap.set(seamEl, { scaleX: 0, transformOrigin: "left center" });
        }
        if (fumeEl) {
          gsap.set(fumeEl, {
            opacity: 0.35,
            scale: 0.94,
            transformOrigin: "bottom right",
          });
        }
        if (ctaEl) gsap.set(ctaEl, { x: 0 });
      });
    }, ledgerRef);

    return () => ctx.revert();
  }, [filteredArticles]);

  // Orchestrate GSAP hover spotlight, Vermilion datum/seam draw, fume bloom & CTA shift
  React.useEffect(() => {
    filteredArticles.forEach((article) => {
      const slug = article.slug;
      const isHovered = hoveredSlug === slug;
      const isIdle = hoveredSlug === null;

      const cardEl = cardRefs.current[slug];
      const leftBarEl = leftBarRefs.current[slug];
      const seamEl = seamRefs.current[slug];
      const fumeEl = fumeRefs.current[slug];
      const ctaEl = ctaRefs.current[slug];

      if (cardEl) {
        gsap.to(cardEl, {
          y: isHovered ? -4 : 0,
          opacity: isHovered || isIdle ? 1 : 0.55,
          duration: isHovered ? 0.42 : 0.4,
          ease: isHovered ? "power3.out" : "power2.out",
          overwrite: "auto",
        });
      }

      if (leftBarEl) {
        gsap.to(leftBarEl, {
          scaleY: isHovered ? 1 : 0,
          duration: isHovered ? 0.42 : 0.35,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (seamEl) {
        gsap.to(seamEl, {
          scaleX: isHovered ? 1 : 0,
          duration: isHovered ? 0.48 : 0.38,
          ease: "power2.inOut",
          overwrite: "auto",
        });
      }

      if (fumeEl) {
        gsap.to(fumeEl, {
          opacity: isHovered ? 1 : 0.35,
          scale: isHovered ? 1 : 0.94,
          duration: isHovered ? 0.52 : 0.4,
          ease: isHovered ? "sine.out" : "sine.inOut",
          overwrite: "auto",
        });
      }

      if (ctaEl) {
        gsap.to(ctaEl, {
          x: isHovered ? 5 : 0,
          duration: isHovered ? 0.38 : 0.32,
          ease: "power3.out",
          overwrite: "auto",
        });
      }
    });
  }, [hoveredSlug, filteredArticles]);

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#FFFFFF] rounded-none">
      {/* Full-Width Dual-Fume Zero-Gap Header */}
      <header
        ref={headerRef}
        className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] pt-28 sm:pt-32 lg:pt-36 pb-0 border-b border-[rgba(244,243,239,0.14)] overflow-hidden rounded-none"
      >
        {/* Bottom-Left Vermilion Corner Fume */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[300px] sm:h-[440px] lg:h-[540px] select-none z-0"
          style={{
            background:
              "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.42) 0%, rgba(230, 50, 22, 0.16) 40%, rgba(230, 50, 22, 0.04) 65%, transparent 75%)",
          }}
        />

        {/* Softened Top-Right Red Ambient Fume (Preserves Crisp Metallic Zinc Contrast) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 w-[360px] sm:w-[540px] lg:w-[720px] h-[300px] sm:h-[440px] lg:h-[540px] select-none z-0"
          style={{
            background:
              "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.11) 40%, rgba(230, 50, 22, 0.03) 65%, transparent 75%)",
          }}
        />

        {/* Molded Perspective Anodized Black & Dark Zinc Scale Relief */}
        <ParametricScaleField containerRef={headerRef} />

        <Container className="max-w-7xl relative z-10">
          {/* Display Headline & Concise Summary */}
          <div className="max-w-3xl mb-8 sm:mb-10">
            <h1 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2.25rem,5.5vw,4.75rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[#FFFFFF]">
              Architectural Notes &amp; Essays.
            </h1>
            <p className="mt-4 font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[46ch]">
              Observations on building autonomous agents, scalable web systems,
              and the empirical discipline behind resilient software engineering.
            </p>
          </div>

          {/* Flush Bottom Track Filter Strip */}
          <div className="border-t border-[rgba(244,243,239,0.14)] py-3 flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-5 sm:gap-6 overflow-x-auto no-scrollbar whitespace-nowrap -mx-1 px-1">
              {TRACKS.map((track) => {
                const count =
                  track === "All"
                    ? articles.length
                    : articles.filter((a) => a.track === track).length;
                const isSelected = selectedTrack === track;

                return (
                  <button
                    key={track}
                    type="button"
                    onClick={() => handleTrackChange(track)}
                    className={`min-h-[40px] shrink-0 py-2 border-b-2 font-mono text-[11px] uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer ${
                      isSelected
                        ? "border-[#E63216] text-[#FFFFFF] font-semibold"
                        : "border-transparent text-[#FFFFFF]/75 hover:text-[#FFFFFF] font-medium"
                    }`}
                  >
                    {track === "UI/UX Craft" ? "UI & UX Craft" : track}{" "}
                    <span className="tabular-nums opacity-70">{count}</span>
                  </button>
                );
              })}
            </div>

            <span className="font-mono tabular-nums text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
              {String(filteredArticles.length).padStart(2, "0")} OF{" "}
              {String(articles.length).padStart(2, "0")}
            </span>
          </div>
        </Container>
      </header>

      {/* GSAP Spotlight Essay Ledger */}
      <main className="w-full py-12 sm:py-16">
        <Container className="max-w-7xl">
          {filteredArticles.length === 0 ? (
            <div className="py-16 text-center">
              <div className="max-w-md mx-auto p-8 border border-[rgba(244,243,239,0.14)] bg-[#121316] rounded-none">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#FFFFFF]">
                  No essays published in track &ldquo;{selectedTrack}&rdquo;.
                </p>
                <button
                  type="button"
                  onClick={() => handleTrackChange("All")}
                  className="mt-5 px-4 py-2.5 bg-[#E63216] hover:bg-[#c82910] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none cursor-pointer"
                >
                  Reset Filter
                </button>
              </div>
            </div>
          ) : (
            <div
              ref={ledgerRef}
              onMouseLeave={() => {
                if (canHoverPointer()) setHoveredSlug(null);
              }}
              className="space-y-4"
            >
              {filteredArticles.map((article, index) => {
                const isHovered = hoveredSlug === article.slug;

                return (
                  <Link
                    key={article.slug}
                    ref={(el) => {
                      cardRefs.current[article.slug] = el;
                    }}
                    href={`/writing/${article.slug}`}
                    onMouseEnter={() => {
                      if (canHoverPointer()) setHoveredSlug(article.slug);
                    }}
                    className={`group relative block border bg-[#121316] p-6 sm:p-8 transition-colors duration-300 rounded-none overflow-hidden ${
                      isHovered
                        ? "border-[#E63216]"
                        : "border-[rgba(244,243,239,0.14)]"
                    }`}
                  >
                    {/* GSAP 2px Vermilion Left Datum Bar */}
                    <span
                      ref={(el) => {
                        leftBarRefs.current[article.slug] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute left-0 top-0 bottom-0 w-[2px] bg-[#E63216] z-20"
                    />

                    {/* GSAP 1px Vermilion Top Scan-Rule */}
                    <span
                      ref={(el) => {
                        seamRefs.current[article.slug] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 left-0 right-0 h-px bg-[#E63216] z-20"
                    />

                    {/* Grounded Bottom-Right Vermilion Corner Fume */}
                    <div
                      ref={(el) => {
                        fumeRefs.current[article.slug] = el;
                      }}
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 select-none z-0"
                      style={{
                        background:
                          "radial-gradient(ellipse 260px 105px at 100% 100%, rgba(230, 50, 22, 0.48) 0%, rgba(230, 50, 22, 0.18) 38%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
                      }}
                    />

                    <div className="relative z-10">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 border-b border-[rgba(244,243,239,0.14)] pb-2.5">
                        <div className="flex items-center gap-3">
                          <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216]">
                            {String(index + 1).padStart(2, "0")}
                          </span>
                          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                            {article.track}
                          </span>
                          <span className="font-mono text-[11px] text-[#FFFFFF]">
                            ·
                          </span>
                          <span className="font-mono text-[11px] text-[#FFFFFF]">
                            {article.readingTime}
                          </span>
                        </div>

                        <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
                          {article.publishedAt}
                        </span>
                      </div>

                      <h2 className="font-[family-name:var(--font-space-grotesk)] text-xl sm:text-2xl font-bold uppercase tracking-[-0.03em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors mb-2">
                        {article.title}
                      </h2>

                      <p className="font-sans text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[58ch] mb-4">
                        {article.summary}
                      </p>

                      <span
                        ref={(el) => {
                          ctaRefs.current[article.slug] = el;
                        }}
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors"
                      >
                        <span>READ ESSAY</span>
                        <DirectionalArrow direction="right" />
                      </span>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </Container>
      </main>
    </div>
  );
}
