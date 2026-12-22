"use client";

import * as React from "react";
import gsap from "gsap";
import { journey } from "@/lib/profile";
import { useMediaQuery } from "@/lib/useMediaQuery";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { JourneyTheater } from "@/components/sections/JourneyTheater";

const AUTOPLAY_SECONDS = 4.2;

export function Journey() {
  // Start at Chapter 03 (2022 CS inflection point), matching the iconic midpoint frame
  const [activeIndex, setActiveIndex] = React.useState<number>(2);
  const [isPlaying, setIsPlaying] = React.useState<boolean>(true);
  const [isVisible, setIsVisible] = React.useState<boolean>(false);
  const isDesktopStage = useMediaQuery("(min-width: 768px)");

  const sectionRef = React.useRef<HTMLElement | null>(null);
  const desktopCardContentRef = React.useRef<HTMLDivElement | null>(null);
  const mobileCardContentRef = React.useRef<HTMLDivElement | null>(null);
  const desktopProgressBarRef = React.useRef<HTMLDivElement | null>(null);
  const mobileProgressBarRef = React.useRef<HTMLDivElement | null>(null);

  const totalChapters = journey.length;
  const activeChapter = journey[activeIndex] ?? journey[0];
  const chapterNumber = `0${activeIndex + 1}`;
  const totalLabel = `0${totalChapters}`;

  // Mobile Top-Right Circular Progress Ring math (r = 22 -> circumference ≈ 138.23)
  const ringCircumference = 2 * Math.PI * 22;
  const ringOffset = ringCircumference * (1 - (activeIndex + 1) / totalChapters);

  const goPrev = React.useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + totalChapters) % totalChapters);
  }, [totalChapters]);

  const goNext = React.useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % totalChapters);
  }, [totalChapters]);

  const handleSelectNode = React.useCallback((index: number) => {
    setActiveIndex(index);
  }, []);

  // Auto-pause off-screen via IntersectionObserver
  React.useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Crisp editorial shutter-wipe reveal on Dossier Card chapter change
  React.useEffect(() => {
    const targets = [
      desktopCardContentRef.current,
      mobileCardContentRef.current,
    ].filter(Boolean);
    if (targets.length === 0) return;

    const tween = gsap.fromTo(
      targets,
      { opacity: 0, y: 8 },
      {
        opacity: 1,
        y: 0,
        duration: 0.36,
        ease: "power3.out",
        force3D: true,
        overwrite: "auto",
      }
    );
    return () => {
      tween.kill();
    };
  }, [activeIndex]);

  // Synchronized top hairline progress sweep + auto-advance timer (pauses only when user clicks Pause)
  React.useEffect(() => {
    const bars = [
      desktopProgressBarRef.current,
      mobileProgressBarRef.current,
    ].filter(Boolean);
    const shouldRun = isVisible && isPlaying;

    if (bars.length === 0) return;

    if (!shouldRun) {
      gsap.killTweensOf(bars);
      return;
    }

    const tween = gsap.fromTo(
      bars,
      { scaleX: 0 },
      {
        scaleX: 1,
        duration: AUTOPLAY_SECONDS,
        ease: "none",
        onComplete: () => {
          setActiveIndex((prev) => (prev + 1) % totalChapters);
        },
      }
    );

    return () => {
      tween.kill();
    };
  }, [activeIndex, isVisible, isPlaying, totalChapters]);

  const handleKeyDown = React.useCallback(
    (e: React.KeyboardEvent<HTMLElement>) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        goPrev();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        goNext();
      } else if (e.key === " " && e.target === e.currentTarget) {
        e.preventDefault();
        setIsPlaying((p) => !p);
      }
    },
    [goPrev, goNext]
  );

  return (
    <section
      ref={sectionRef}
      id="journey"
      data-scroll-reveal="custom"
      aria-label="Career & Academic Chronology"
      onKeyDown={handleKeyDown}
      className="relative w-full metallic-black-surface text-[#FFFFFF] border-b border-[rgba(244,243,239,0.14)] pt-16 sm:pt-20 lg:pt-20 pb-10 sm:pb-12 lg:pb-10 lg:min-h-[100dvh] lg:max-h-[960px] flex flex-col justify-center rounded-none overflow-hidden contain-paint"
    >
      {/* Preserved Red Corner Fume Shadow Radiating from Bottom-Left Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[320px] sm:w-[480px] lg:w-[640px] h-[280px] sm:h-[420px] lg:h-[520px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      {/* Preserved Red Corner Fume Shadow Radiating from Top-Right Corner & Side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[320px] sm:w-[480px] lg:w-[640px] h-[280px] sm:h-[420px] lg:h-[520px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.18) 40%, rgba(230, 50, 22, 0.05) 65%, transparent 75%)",
        }}
      />

      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col justify-between gap-5 sm:gap-6 lg:gap-7">
        {/* Top Perimeter Coordinates + Header (with Top-Right Circular Progress Ring on Mobile) */}
        <div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-2.5 mb-5 sm:mb-6">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              05 · TRAJECTORY
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
              2017 — 2026
            </span>
          </div>

          <div className="flex items-start justify-between gap-4 md:items-end">
            <div className="min-w-0">
              <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(2rem,4.2vw,3.6rem)] text-[#FFFFFF] max-w-[15ch]">
                Evolution &amp; Foundations.
              </h2>
              <p className="mt-3 md:hidden font-sans text-[13.5px] leading-[1.5] text-[#FFFFFF]/90 max-w-[34ch]">
                A deliberate progression from empirical biological sciences into
                distributed computer systems and agentic AI.
              </p>
            </div>

            {/* Mobile Top-Right Animated Circular Vermilion Progress Ring (01..05) */}
            <div
              className="md:hidden relative w-14 h-14 shrink-0 flex items-center justify-center"
              aria-label={`Chapter ${activeIndex + 1} of ${totalChapters}`}
            >
              <svg viewBox="0 0 56 56" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="rgba(0,0,0,0.45)"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="3"
                />
                <circle
                  cx="28"
                  cy="28"
                  r="22"
                  fill="none"
                  stroke="#E63216"
                  strokeWidth="3.2"
                  strokeLinecap="square"
                  strokeDasharray={ringCircumference.toFixed(2)}
                  strokeDashoffset={ringOffset.toFixed(2)}
                  className="transition-[stroke-dashoffset] duration-500 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                <span className="font-mono text-[12px] font-bold text-[#FFFFFF] tabular-nums">
                  {chapterNumber}
                </span>
                <span className="font-mono text-[8.5px] font-semibold text-[#E63216] tabular-nums mt-0.5">
                  OF {totalLabel}
                </span>
              </div>
            </div>

            {/* Desktop Intro Paragraph */}
            <p className="hidden md:block font-sans text-[15px] leading-[1.5] text-[#FFFFFF] max-w-[38ch]">
              A deliberate progression from empirical biological sciences into
              distributed computer systems and agentic artificial intelligence.
            </p>
          </div>
        </div>

        {/* =================================================================
            MOBILE CURVED-ROAD DIAGONAL STAGE (< md)
            Left-aligned 3D Dossier Card -> Sweeping Bottom Curved Road -> Bottom-Right Controls
            ================================================================= */}
        <div className="md:hidden relative flex flex-col">
          {/* Upper-Left Pocket: Strictly Non-Variable Fixed-Height 3D Pure-Black Dossier Card */}
          <div className="relative w-[88%] max-w-[330px] z-20">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-[5px] translate-y-[5px] bg-[#08090B] border-b-2 border-l-2 border-[#E63216]/90 border-t border-r border-[rgba(255,255,255,0.06)] rounded-none"
            />
            <div
              role="tabpanel"
              aria-live="polite"
              className="relative bg-[#000000] border border-[rgba(255,255,255,0.16)] rounded-none overflow-hidden h-[222px] flex items-start"
              style={{
                boxShadow:
                  "0 18px 36px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.16), inset -1px 0 0 rgba(255, 255, 255, 0.08)",
              }}
            >
              {/* Flush Top Auto-Play Progress Hairline */}
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[rgba(255,255,255,0.06)] z-20"
              >
                <div
                  ref={mobileProgressBarRef}
                  className="h-full w-full bg-[#E63216] origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-[210px] h-[120px] z-0"
                style={{
                  background:
                    "radial-gradient(ellipse at bottom right, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.08) 48%, transparent 72%)",
                }}
              />

              <div
                ref={mobileCardContentRef}
                className="relative z-10 w-full h-full px-4 pt-4 pb-4 flex flex-col justify-start"
              >
                <div className="flex items-center justify-between gap-2 h-7 shrink-0">
                  <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#E63216]">
                    {activeChapter.period}
                  </span>
                  <span
                    aria-hidden="true"
                    className="font-mono font-bold tabular-nums leading-none text-[1.6rem] select-none"
                    style={{
                      color: "transparent",
                      WebkitTextStroke: "1.2px #E63216",
                    }}
                  >
                    {chapterNumber}
                  </span>
                </div>

                <span className="block font-mono text-[10px] font-medium uppercase tracking-[0.06em] text-[#FFFFFF]/70 truncate mt-1 h-4 shrink-0">
                  {activeChapter.place}
                </span>

                <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.025em] leading-[1.16] text-[16.5px] text-[#FFFFFF] mt-1.5 min-h-[40px] line-clamp-2 shrink-0">
                  {activeChapter.title}
                </h3>

                <p className="font-sans text-[13px] leading-[1.46] text-[#FFFFFF] mt-1.5 line-clamp-4">
                  {activeChapter.description}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom Sweeping Curved Road (Bottom-Left 2017 -> Upper-Right 2026) */}
          <div className="relative z-10 -mx-2 -mt-6">
            <JourneyTheater
              variant="mobile"
              activeIndex={activeIndex}
              onSelect={handleSelectNode}
              isVisible={isVisible && !isDesktopStage}
            />
          </div>

          {/* Bottom-Right Pocket Shifted Upward Below Curve: Compact Carved 3D Textured Controls */}
          <div className="relative z-20 -mt-16 pr-1 flex items-center justify-end gap-1.5">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous milestone"
              style={{
                background:
                  "linear-gradient(155deg, #20232C 0%, #0B0C10 58%, #040406 100%)",
                boxShadow:
                  "-2px 3px 0 #9E1B07, 0 8px 14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.24), inset -1px 0 0 rgba(255,255,255,0.1)",
              }}
              className="w-8 h-8 flex items-center justify-center border border-[rgba(255,255,255,0.22)] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none"
            >
              <DirectionalArrow direction="left" className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              aria-pressed={!isPlaying}
              aria-label={isPlaying ? "Pause chronology playback" : "Play chronology playback"}
              style={{
                background:
                  "linear-gradient(155deg, #20232C 0%, #0B0C10 58%, #040406 100%)",
                boxShadow:
                  "-2px 3px 0 #E63216, 0 8px 14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.24), inset -1px 0 0 rgba(255,255,255,0.1)",
              }}
              className="h-8 px-2.5 flex items-center justify-center border border-[rgba(255,255,255,0.22)] font-mono text-[10px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF] hover:border-[#E63216] hover:text-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none min-w-[54px]"
            >
              {isPlaying ? "PAUSE" : "PLAY"}
            </button>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next milestone"
              style={{
                background:
                  "linear-gradient(155deg, #20232C 0%, #0B0C10 58%, #040406 100%)",
                boxShadow:
                  "-2px 3px 0 #9E1B07, 0 8px 14px rgba(0,0,0,0.75), inset 0 1px 0 rgba(255,255,255,0.24), inset -1px 0 0 rgba(255,255,255,0.1)",
              }}
              className="w-8 h-8 flex items-center justify-center border border-[rgba(255,255,255,0.22)] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none"
            >
              <DirectionalArrow direction="right" className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* =================================================================
            DESKTOP HORIZONTAL THEATER STAGE (md+, 100% Untouched)
            ================================================================= */}
        <div className="hidden md:block space-y-5">
          {/* Extruded Architectural Walkway + 5 Monuments + Bipedal Walking Bot */}
          <div className="w-full">
            <JourneyTheater
              variant="desktop"
              activeIndex={activeIndex}
              onSelect={handleSelectNode}
              isVisible={isVisible && isDesktopStage}
            />
          </div>

          {/* 3D Extruded Pure-Black Theatrical Dossier Stage Plaque (Fixed Height — Zero Fluctuation) */}
          <div className="relative max-w-5xl mx-auto">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 -translate-x-[6px] translate-y-[6px] bg-[#08090B] border-b-2 border-l-2 border-[#E63216]/90 border-t border-r border-[rgba(255,255,255,0.06)] rounded-none"
            />

            <div
              role="tabpanel"
              aria-live="polite"
              className="relative bg-[#000000] border border-[rgba(255,255,255,0.16)] rounded-none overflow-hidden h-[196px] lg:h-[184px] flex items-center shadow-[0_20px_42px_rgba(0,0,0,0.72)]"
              style={{
                boxShadow:
                  "0 20px 42px rgba(0, 0, 0, 0.72), inset 0 1px 0 rgba(255, 255, 255, 0.16), inset -1px 0 0 rgba(255, 255, 255, 0.08)",
              }}
            >
              <div
                aria-hidden="true"
                className="absolute top-0 left-0 right-0 h-[2px] bg-[rgba(255,255,255,0.06)] z-20"
              >
                <div
                  ref={desktopProgressBarRef}
                  className="h-full w-full bg-[#E63216] origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 w-[360px] h-[180px] z-0"
                style={{
                  background:
                    "radial-gradient(ellipse at bottom right, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.08) 48%, transparent 72%)",
                }}
              />

              <div
                ref={desktopCardContentRef}
                className="relative z-10 w-full px-8 py-6 lg:px-10 lg:py-6 grid grid-cols-12 gap-6 items-center"
              >
                <div className="col-span-3">
                  <span
                    aria-hidden="true"
                    className="font-mono font-bold tabular-nums leading-[0.86] text-[clamp(2.75rem,4.6vw,4.25rem)] select-none block"
                    style={{
                      color: "transparent",
                      WebkitTextStroke: "1.5px #E63216",
                    }}
                  >
                    {chapterNumber}
                  </span>
                </div>

                <div className="col-span-9 space-y-2">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
                    <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.1em] text-[#E63216]">
                      {activeChapter.period}
                    </span>
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/75">
                      · {activeChapter.place}
                    </span>
                  </div>

                  <h3 className="font-[family-name:var(--font-space-grotesk)] font-bold tracking-[-0.03em] leading-[1.12] text-2xl text-[#FFFFFF]">
                    {activeChapter.title}
                  </h3>

                  <p className="font-sans text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[58ch]">
                    {activeChapter.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Director's Transport Bar (Desktop) */}
          <div className="max-w-5xl mx-auto pt-2 flex items-center gap-6">
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous milestone"
                className="w-11 h-10 flex items-center justify-center border border-[rgba(255,255,255,0.22)] bg-[#000000] text-[#FFFFFF] hover:border-[#E63216] hover:bg-[#E63216] transition-colors rounded-none"
              >
                <DirectionalArrow direction="left" className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-pressed={!isPlaying}
                aria-label={isPlaying ? "Pause chronology playback" : "Play chronology playback"}
                className="h-10 px-5 flex items-center justify-center border border-[rgba(255,255,255,0.22)] bg-[#000000] font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] hover:border-[#E63216] hover:text-[#E63216] transition-colors rounded-none min-w-[78px]"
              >
                {isPlaying ? "PAUSE" : "PLAY"}
              </button>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next milestone"
                className="w-11 h-10 flex items-center justify-center border border-[rgba(255,255,255,0.22)] bg-[#000000] text-[#FFFFFF] hover:border-[#E63216] hover:bg-[#E63216] transition-colors rounded-none"
              >
                <DirectionalArrow direction="right" className="w-4 h-4" />
              </button>
            </div>

            <div
              aria-hidden="true"
              className="relative flex-1 h-[1px] bg-[rgba(255,255,255,0.18)] overflow-hidden"
            >
              <div
                className="absolute top-0 bottom-0 bg-[#E63216] transition-all duration-500 ease-out"
                style={{
                  width: `${100 / totalChapters}%`,
                  left: `${(activeIndex / totalChapters) * 100}%`,
                }}
              />
            </div>

            <span className="font-mono text-[12px] font-semibold uppercase tracking-[0.12em] text-[#FFFFFF] tabular-nums shrink-0">
              {chapterNumber} OF {totalLabel}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
