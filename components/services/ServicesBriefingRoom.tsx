"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

const GOOGLE_SLIDES_ID = "1EgqZ717d0gOUTdhswMtzg01XoPTzv2LhVQo5jU-Izbs";
const GOOGLE_SLIDES_AUTO_URL = `https://docs.google.com/presentation/d/${GOOGLE_SLIDES_ID}/embed?start=true&loop=true&delayms=5000&rm=minimal`;

export function ServicesBriefingRoom() {
  const [deckLoaded, setDeckLoaded] = React.useState(false);
  const [isFullView, setIsFullView] = React.useState(false);
  const [restartKey, setRestartKey] = React.useState(0);
  const uid = React.useId().replace(/:/g, "");

  const handleRestart = () => {
    setDeckLoaded(false);
    setRestartKey((k) => k + 1);
  };

  // ESC exits Full View cleanly
  React.useEffect(() => {
    if (!isFullView) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullView(false);
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isFullView]);

  const renderProjectorAndScreen = (fullMode: boolean) => (
    <div
      className={`relative w-full mx-auto flex flex-col items-center select-none ${fullMode ? "max-w-[1160px]" : "max-w-[840px]"
        }`}
    >
      {/* =====================================================================
          3D TEXTURED OVERHEAD PROJECTOR UNIT + VOLUMETRIC LIGHT CONE
          ===================================================================== */}
      <div className="relative z-10 w-full flex flex-col items-center pointer-events-none">
        <svg
          viewBox="0 0 640 66"
          className="w-full max-w-[300px] sm:max-w-[540px] lg:max-w-[640px] h-auto block overflow-visible"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`${uid}-proj-top`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1A1D24" />
              <stop offset="35%" stopColor="#3B4150" />
              <stop offset="70%" stopColor="#20242E" />
              <stop offset="100%" stopColor="#101218" />
            </linearGradient>
            <linearGradient id={`${uid}-proj-body`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#272C38" />
              <stop offset="32%" stopColor="#111319" />
              <stop offset="100%" stopColor="#050507" />
            </linearGradient>
            <radialGradient id={`${uid}-proj-lens`} cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
              <stop offset="35%" stopColor="#E63216" stopOpacity="0.72" />
              <stop offset="75%" stopColor="#161820" />
              <stop offset="100%" stopColor="#050507" />
            </radialGradient>
            <linearGradient id={`${uid}-beam`} x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#E63216" stopOpacity="0.22" />
              <stop offset="45%" stopColor="#0A0A0B" stopOpacity="0.06" />
              <stop offset="100%" stopColor="#0A0A0B" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Volumetric Projection Light Cone Casting Onto the Framed Screen */}
          <polygon points="300,32 340,32 580,66 60,66" fill={`url(#${uid}-beam)`} />
          <line x1="300" y1="32" x2="60" y2="66" stroke="rgba(10,10,11,0.1)" strokeWidth="0.7" />
          <line x1="340" y1="32" x2="580" y2="66" stroke="rgba(10,10,11,0.1)" strokeWidth="0.7" />

          {/* Ceiling Suspension Mount Rod */}
          <rect x="315" y="0" width="10" height="8" fill="#0A0A0B" />
          <rect x="302" y="6" width="36" height="3" fill="#232732" />

          {/* 3D Machined Anodized Projector Chassis */}
          <polygon
            points="232,9 408,9 418,15 222,15"
            fill={`url(#${uid}-proj-top)`}
            stroke="rgba(255,255,255,0.28)"
            strokeWidth="0.7"
          />
          <rect
            x="222"
            y="15"
            width="196"
            height="19"
            fill={`url(#${uid}-proj-body)`}
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="0.8"
          />
          <line x1="222" y1="15.4" x2="418" y2="15.4" stroke="rgba(255,255,255,0.42)" strokeWidth="0.8" />
          <rect x="230" y="34" width="180" height="3" fill="#040406" />
          <line x1="232" y1="34" x2="408" y2="34" stroke="#E63216" strokeOpacity="0.75" strokeWidth="0.9" />

          {/* Left Cooling Vent Louvers */}
          {[236, 244, 252, 260, 268, 276].map((vx) => (
            <line key={vx} x1={vx} y1="20" x2={vx} y2="29" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          ))}

          {/* Center Precision Optical Lens Barrel */}
          <rect x="302" y="18" width="36" height="13" fill="#050507" stroke="rgba(255,255,255,0.28)" strokeWidth="0.75" />
          <circle cx="320" cy="24.5" r="5.5" fill={`url(#${uid}-proj-lens)`} stroke="rgba(255,255,255,0.42)" strokeWidth="0.7" />
          <circle cx="318.2" cy="23" r="1.3" fill="#FFFFFF" />

          {/* Right Status Telemetry LED + Micro Vents */}
          {[364, 372, 380, 388].map((vx) => (
            <line key={vx} x1={vx} y1="20" x2={vx} y2="29" stroke="rgba(255,255,255,0.22)" strokeWidth="1.2" />
          ))}
          <circle cx="403" cy="24.5" r="2.2" fill="#E63216" className="animate-pulse" />
          <circle cx="403" cy="24.5" r="0.8" fill="#FFFFFF" />
        </svg>
      </div>

      {/* =====================================================================
          3D TEXTURED ARCHITECTURAL PROJECTION SCREEN FRAME
          ===================================================================== */}
      <div className="relative z-20 w-full -mt-2.5 sm:-mt-4">
        {/* Top Motorized Screen Roll Casing */}
        <div
          aria-hidden="true"
          className="w-full sm:w-[102%] sm:-ml-[1%] h-2.5 sm:h-3 metallic-black-surface border border-[#0A0A0B] flex items-center justify-between px-3 rounded-none"
          style={{
            boxShadow:
              "0 4px 10px rgba(10,10,11,0.22), inset 0 1px 0 rgba(255,255,255,0.34)",
          }}
        >
          <span className="w-5 h-[2px] bg-[#E63216]" />
          <span className="w-16 h-[1px] bg-[rgba(255,255,255,0.25)]" />
          <span className="w-5 h-[2px] bg-[#E63216]" />
        </div>

        {/* 3D Extruded Anodized Frame Holding the 16:9 HD Slides */}
        <div
          className="relative w-full metallic-black-surface border border-[#0A0A0B] p-[5px] sm:p-[10px] rounded-none"
          style={{
            boxShadow:
              "-4px 6px 0 #1C1F28, 4px 6px 0 #1C1F28, 0 28px 56px -10px rgba(10, 10, 11, 0.28), inset 0 1px 0 rgba(255, 255, 255, 0.28), inset 0 -1px 0 rgba(255, 255, 255, 0.14)",
          }}
        >
          <div
            className={`relative w-full aspect-[16/9] bg-[#040406] border border-[rgba(255,255,255,0.16)] overflow-hidden ${fullMode ? "max-h-[74vh]" : "max-h-[58vh]"
              }`}
          >
            {!deckLoaded && (
              <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 bg-[#060608]">
                <span className="w-2 h-2 rounded-full bg-[#E63216] animate-pulse" />
                <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[#FFFFFF]/75">
                  PROJECTING SLIDES...
                </span>
              </div>
            )}
            <iframe
              key={`auto-${restartKey}`}
              src={GOOGLE_SLIDES_AUTO_URL}
              title="Hamza Ahmad — Engineering Services Presentation"
              onLoad={() => setDeckLoaded(true)}
              allowFullScreen
              loading="eager"
              className="relative z-20 w-full h-full border-0 block bg-[#040406]"
            />
          </div>
        </div>

        {/* Weighted Bottom Screen Tension Bar with Vermilion End Caps */}
        <div
          aria-hidden="true"
          className="w-full sm:w-[101%] sm:-ml-[0.5%] h-2 bg-[#0A0A0B] border-x border-b border-[rgba(255,255,255,0.2)] flex items-center justify-between px-1.5 rounded-none"
          style={{
            boxShadow: "0 10px 24px rgba(10, 10, 11, 0.22)",
          }}
        >
          <span className="w-3 h-[2px] bg-[#E63216]" />
          <span className="w-10 h-[2px] bg-[rgba(255,255,255,0.3)]" />
          <span className="w-3 h-[2px] bg-[#E63216]" />
        </div>
      </div>
    </div>
  );

  return (
    <>
      <section
        id="services-briefing"
        aria-label="Services Presentation Deck"
        className="relative w-full bg-[#FFFFFF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] pt-20 sm:pt-24 lg:pt-20 pb-10 lg:pb-6 lg:min-h-[100dvh] lg:h-[100dvh] flex flex-col justify-between rounded-none overflow-x-clip lg:overflow-hidden contain-paint"
      >
        {/* Minimalistic Merged Silver-Graphite & Metallic Vermilion Infinite-Flow Silk Ribbon (Half-Width, Full-Bleed) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden select-none flex items-center"
        >
          <div className="w-[160%] -ml-[30%] shrink-0 -rotate-[11deg] overflow-hidden">
            <div className="silk-ribbon-track flex w-[200%]">
              {[0, 1].map((tile) => (
                <svg
                  key={tile}
                  viewBox="0 0 1440 220"
                  preserveAspectRatio="none"
                  className="w-1/2 h-[78px] sm:h-[94px] lg:h-[106px] shrink-0 block"
                >
                  <defs>
                    <linearGradient id={`${uid}-obsidian-${tile}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#08090C" />
                      <stop offset="22%" stopColor="#262A35" />
                      <stop offset="50%" stopColor="#0D0E13" />
                      <stop offset="78%" stopColor="#323746" />
                      <stop offset="100%" stopColor="#08090C" />
                    </linearGradient>
                    <linearGradient id={`${uid}-vermilion-${tile}`} x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#7C1004" />
                      <stop offset="24%" stopColor="#D92B14" />
                      <stop offset="50%" stopColor="#FF5233" />
                      <stop offset="76%" stopColor="#C8220B" />
                      <stop offset="100%" stopColor="#7C1004" />
                    </linearGradient>
                    <linearGradient id={`${uid}-shadow-${tile}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#050507" stopOpacity="0.28" />
                      <stop offset="100%" stopColor="#050507" stopOpacity="0" />
                    </linearGradient>
                  </defs>

                  {/* Soft Sculpted Obsidian Wall Drop Shadow */}
                  <path
                    d="M 0 112 C 360 74, 720 150, 1080 112 C 1260 93, 1350 102, 1440 112 L 1440 198 C 1350 188, 1260 179, 1080 198 C 720 220, 360 158, 0 198 Z"
                    fill={`url(#${uid}-shadow-${tile})`}
                  />

                  {/* Anodized Graphite-to-Obsidian Backing Silk Ribbon (Frames & Elevates the Red Peak) */}
                  <path
                    d="M 0 66 C 360 108, 720 26, 1080 66 C 1260 86, 1350 76, 1440 66 L 1440 144 C 1350 154, 1260 164, 1080 144 C 720 104, 360 186, 0 144 Z"
                    fill={`url(#${uid}-obsidian-${tile})`}
                  />
                  {/* Crisp Metallic Top Edge on Obsidian Backing */}
                  <path
                    d="M 0 67 C 360 109, 720 27, 1080 67 C 1260 87, 1350 77, 1440 67"
                    fill="none"
                    stroke="rgba(255,255,255,0.34)"
                    strokeWidth="1.2"
                  />

                  {/* Primary Metallic Vermilion Silk Band Peaking Cleanly Over Obsidian */}
                  <path
                    d="M 0 88 C 360 50, 720 126, 1080 88 C 1260 69, 1350 78, 1440 88 L 1440 162 C 1350 152, 1260 143, 1080 162 C 720 200, 360 124, 0 162 Z"
                    fill={`url(#${uid}-vermilion-${tile})`}
                  />

                  {/* Crisp Specular Silk Thread Highlights */}
                  <path
                    d="M 0 90 C 360 52, 720 128, 1080 90 C 1260 71, 1350 80, 1440 90"
                    fill="none"
                    stroke="rgba(255,255,255,0.62)"
                    strokeWidth="1.5"
                  />
                  <path
                    d="M 0 161 C 360 123, 720 199, 1080 161 C 1260 142, 1350 151, 1440 161"
                    fill="none"
                    stroke="rgba(5,5,7,0.55)"
                    strokeWidth="1.3"
                  />
                </svg>
              ))}
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex-1 flex flex-col justify-between gap-4 lg:gap-3 min-h-0">
          {/* Identical Editorial Pure-White Header Pattern as /projects */}
          <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-2.5 border-b border-[rgba(10,10,11,0.14)] pb-3 shrink-0">
            <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#E63216] shrink-0">
                SERVICES · BRIEFING DECK
              </span>
              <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(1.65rem,3vw,2.45rem)] text-[#0A0A0B]">
                Engineering Services.
              </h1>
            </div>

            <span className="font-mono text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#0A0A0B]/60">
              AI SYSTEMS · FULL-STACK · UI/UX · AUDITS
            </span>
          </header>

          {/* Centered 3D Projector & Framed Slides + Symbolic Icon Controls on Right */}
          <div className="flex-1 flex flex-col lg:flex-row items-center justify-center gap-4 lg:gap-5 min-h-0 py-1">
            {/* Center 3D Projector & Framed Slides Screen */}
            <div className="w-full max-w-[840px]">
              {renderProjectorAndScreen(false)}
            </div>

            {/* Right of Screen Frame: Symbolic Icon-Only Carved 3D Buttons (Full View + Restart) */}
            <div className="flex flex-row lg:flex-col items-center justify-center gap-2.5 shrink-0 lg:pt-8">
              <button
                type="button"
                onClick={() => setIsFullView(true)}
                aria-label="Full view presentation"
                title="Full View"
                style={{
                  background:
                    "linear-gradient(155deg, #242832 0%, #0D0E13 58%, #040406 100%)",
                  boxShadow:
                    "-2px 3px 0 #1E222B, 0 6px 12px rgba(10,10,11,0.18), inset 0 1px 0 rgba(255,255,255,0.24)",
                }}
                className="w-11 h-11 lg:w-10 lg:h-10 flex items-center justify-center border border-[#0A0A0B] text-[#FFFFFF] hover:border-[#E63216] active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className="w-4 h-4"
                >
                  <path d="M8 3H3v5" />
                  <path d="M21 8V3h-5" />
                  <path d="M3 16v5h5" />
                  <path d="M16 21h5v-5" />
                </svg>
              </button>

              <button
                type="button"
                onClick={handleRestart}
                aria-label="Restart presentation"
                title="Restart Deck"
                style={{
                  background:
                    "linear-gradient(155deg, #F04024 0%, #E63216 54%, #9E1B07 100%)",
                  boxShadow:
                    "-2px 3px 0 #0A0A0B, 0 8px 16px rgba(10,10,11,0.22), inset 0 1px 0 rgba(255,255,255,0.34)",
                }}
                className="w-11 h-11 lg:w-10 lg:h-10 flex items-center justify-center border border-[#0A0A0B] text-[#FFFFFF] hover:brightness-110 active:translate-y-[2px] active:-translate-x-[1px] transition-all rounded-none cursor-pointer"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.3"
                  strokeLinecap="square"
                  strokeLinejoin="miter"
                  className="w-4 h-4 text-[#FFFFFF]"
                >
                  <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                  <path d="M3 3v5h5" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </section>

            {/* =====================================================================
          FULL VIEW PURE-WHITE PRESENTATION MODAL OVERLAY
          ===================================================================== */}
            <AnimatePresence>
              {isFullView && (
                <motion.div
                  key="services-full-view"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Full View Services Presentation"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="fixed inset-0 z-[90] bg-[#FFFFFF] text-[#0A0A0B] p-4 sm:p-8 flex flex-col justify-between overflow-y-auto"
                >
                  <div className="max-w-7xl w-full mx-auto flex-1 flex flex-col justify-between gap-4">
                    <div className="flex items-center justify-between gap-2 border-b border-[rgba(10,10,11,0.14)] pb-3">
                      <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#E63216]">
                        SERVICES · FULL VIEW DECK
                      </span>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleRestart}
                          aria-label="Restart presentation"
                          title="Restart Deck"
                          className="w-8 h-8 flex items-center justify-center bg-[#0A0A0B] text-[#FFFFFF] hover:bg-[#E63216] transition-colors rounded-none cursor-pointer"
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.3"
                            strokeLinecap="square"
                            strokeLinejoin="miter"
                            className="w-3.5 h-3.5"
                          >
                            <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
                            <path d="M3 3v5h5" />
                          </svg>
                        </button>
                        <button
                          type="button"
                          onClick={() => setIsFullView(false)}
                          aria-label="Close full view"
                          title="Close"
                          className="w-8 h-8 flex items-center justify-center bg-[#0A0A0B] text-[#FFFFFF] hover:bg-[#E63216] font-mono text-sm font-bold transition-colors rounded-none cursor-pointer"
                        >
                          ×
                        </button>
                      </div>
                    </div>

                    <div className="my-auto">{renderProjectorAndScreen(true)}</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </>
          );
}
