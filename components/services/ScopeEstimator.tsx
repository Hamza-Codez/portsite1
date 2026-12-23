"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Container } from "@/components/Container";
import { scopeTiers, scopeAddons } from "@/lib/services-pavilion";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

interface BusTrace {
  key: string;
  d: string;
  port: [number, number];
  dock: [number, number];
  isPrimary: boolean;
}

export function ScopeEstimator() {
  const [selectedTierId, setSelectedTierId] = React.useState<string>(
    scopeTiers[0]?.id || "sprint-mvp"
  );
  const [selectedAddonIds, setSelectedAddonIds] = React.useState<Set<string>>(
    new Set()
  );
  const [pulseNonce, setPulseNonce] = React.useState<number>(1);
  const [lastTriggeredKey, setLastTriggeredKey] = React.useState<string>(
    `tier-${scopeTiers[0]?.id || "sprint-mvp"}`
  );

  const workbenchRef = React.useRef<HTMLDivElement | null>(null);
  const ledgerRef = React.useRef<HTMLDivElement | null>(null);
  const tierRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const addonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});

  const [busSize, setBusSize] = React.useState({ w: 0, h: 0 });
  const [busTraces, setBusTraces] = React.useState<BusTrace[]>([]);

  const selectedTier = React.useMemo(() => {
    return (
      scopeTiers.find((tier) => tier.id === selectedTierId) || scopeTiers[0]
    );
  }, [selectedTierId]);

  const selectedAddonsList = React.useMemo(() => {
    return scopeAddons.filter((addon) => selectedAddonIds.has(addon.id));
  }, [selectedAddonIds]);

  const handleSelectTier = (id: string) => {
    setSelectedTierId(id);
    setLastTriggeredKey(`tier-${id}`);
    setPulseNonce((n) => n + 1);
  };

  const toggleAddon = (id: string) => {
    setSelectedAddonIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
    setLastTriggeredKey(`addon-${id}`);
    setPulseNonce((n) => n + 1);
  };

  const clearAddons = () => {
    setSelectedAddonIds(new Set());
    setLastTriggeredKey(`tier-${selectedTier.id}`);
    setPulseNonce((n) => n + 1);
  };

  // Measure live 45°-mitered PCB traces from Left Tier + Right Active Switches into the Wider Center Screen
  const recomputeBus = React.useCallback(() => {
    const wbEl = workbenchRef.current;
    const ledEl = ledgerRef.current;
    if (!wbEl || !ledEl || window.innerWidth < 1024) {
      setBusTraces([]);
      return;
    }

    const wbRect = wbEl.getBoundingClientRect();
    const ledRect = ledEl.getBoundingClientRect();
    if (wbRect.width < 100) return;

    const screenLeft = ledRect.left - wbRect.left;
    const screenRight = ledRect.right - wbRect.left;
    const screenTop = ledRect.top - wbRect.top;
    const screenH = ledRect.height;

    const nextTraces: BusTrace[] = [];

    // 1. Active Left Tier -> Left Edge of Center Screen
    const tierEl = tierRefs.current[selectedTier.id];
    if (tierEl) {
      const r = tierEl.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        const portX = r.right - wbRect.left;
        const portY = r.top + r.height / 2 - wbRect.top;
        const dockX = screenLeft + 2;
        const dockY = Math.min(screenTop + screenH - 70, Math.max(screenTop + 44, portY));
        const dy = dockY - portY;
        const absDy = Math.abs(dy);
        const span = Math.abs(dockX - portX);

        let d: string;
        if (absDy < 3 || span < absDy + 8) {
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        } else {
          const stub = Math.max(8, (span - absDy) * 0.48);
          const e1X = portX + stub;
          const e2X = e1X + absDy;
          d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${e1X.toFixed(1)} ${portY.toFixed(1)} L ${e2X.toFixed(1)} ${dockY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
        }

        nextTraces.push({
          key: `tier-${selectedTier.id}`,
          d,
          port: [portX, portY],
          dock: [dockX, dockY],
          isPrimary: true,
        });
      }
    }

    // 2. Active Right Subsystem Switches -> Right Edge of Center Screen
    selectedAddonsList.forEach((addon) => {
      const el = addonRefs.current[addon.id];
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.width === 0 || r.height === 0) return;

      const portX = r.left - wbRect.left;
      const portY = r.top + r.height / 2 - wbRect.top;
      const dockX = screenRight - 2;
      const dockY = Math.min(screenTop + screenH - 70, Math.max(screenTop + 44, portY));
      const dy = dockY - portY;
      const absDy = Math.abs(dy);
      const span = Math.abs(portX - dockX);

      let d: string;
      if (absDy < 3 || span < absDy + 8) {
        d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
      } else {
        const stub = Math.max(8, (span - absDy) * 0.48);
        const e1X = portX - stub;
        const e2X = e1X - absDy;
        d = `M ${portX.toFixed(1)} ${portY.toFixed(1)} L ${e1X.toFixed(1)} ${portY.toFixed(1)} L ${e2X.toFixed(1)} ${dockY.toFixed(1)} L ${dockX.toFixed(1)} ${dockY.toFixed(1)}`;
      }

      nextTraces.push({
        key: `addon-${addon.id}`,
        d,
        port: [portX, portY],
        dock: [dockX, dockY],
        isPrimary: false,
      });
    });

    setBusSize({ w: wbRect.width, h: wbRect.height });
    setBusTraces(nextTraces);
  }, [selectedTier.id, selectedAddonsList]);

  React.useEffect(() => {
    const wbEl = workbenchRef.current;
    if (!wbEl) return;

    recomputeBus();
    const rafId = requestAnimationFrame(recomputeBus);
    const ro = new ResizeObserver(() => recomputeBus());
    ro.observe(wbEl);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [recomputeBus]);

  const totalSprintUnits = Math.min(
    6,
    selectedTier.sprintCount + selectedAddonsList.length
  );

  return (
    <section
      id="scope-estimator"
      data-scroll-reveal="custom"
      aria-label="Interactive Scope & Timeline Estimator"
      className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] border-b border-[rgba(244,243,239,0.14)] py-12 sm:py-14 lg:py-10 lg:min-h-[100dvh] flex flex-col justify-center rounded-none overflow-x-clip contain-paint"
    >
      <Container className="max-w-7xl relative z-10">
        {/* Compact Landscape Header Strip */}
        <div className="mb-6 lg:mb-7 border-b border-[rgba(244,243,239,0.14)] pb-3 flex flex-col lg:flex-row lg:items-end justify-between gap-2.5">
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#C9220C] shrink-0">
              02 · SCOPE SWITCHBOARD
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(1.65rem,2.8vw,2.35rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[#FFFFFF]">
              Scope &amp; Timeline Estimator.
            </h2>
          </div>
          <p className="font-sans text-[13.5px] leading-[1.45] text-[#FFFFFF]/70 max-w-[44ch]">
            Select a core tier on the left and toggle subsystems on the right.
          </p>
        </div>

        {/* Compact Mobile Live Scope Summary Bar */}
        <div
          className="lg:hidden mb-6 border border-[#B81D0A] bg-[#050506] px-4 py-3 flex flex-wrap items-center justify-between gap-3 rounded-none"
          style={{ boxShadow: "-3px 3px 0 #9E1B07" }}
        >
          <div>
            <span className="block font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#C9220C]">
              LIVE ESTIMATE · {selectedAddonsList.length} ADD-ON
              {selectedAddonsList.length === 1 ? "" : "S"}
            </span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold uppercase tracking-[-0.02em] text-[#FFFFFF]">
              {selectedTier.baseTimeline}
            </span>
          </div>
          <a
            href="#scope-ledger"
            className="min-h-[36px] px-3.5 py-1.5 inline-flex items-center gap-1.5 bg-[#B81D0A] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-colors"
          >
            <span>VIEW CONSOLE</span>
            <DirectionalArrow direction="down" className="w-3.5 h-3.5" />
          </a>
        </div>

        {/* ===================================================================
            WIDE-CENTER 3-COLUMN STAGE
            Left (3 cols): Minimalist Tiers | Center (6 cols): Wider 3D Dark Metallic Screen + Dense White Backdrop Fume | Right (3 cols): Minimalist Switches
            =================================================================== */}
        <div
          ref={workbenchRef}
          className="relative grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-center"
        >
          {/* Live 45°-Mitered PCB Signal Bus Connecting Both Flanks -> Wider Center Screen */}
          {busTraces.length > 0 && (
            <svg
              aria-hidden="true"
              width={busSize.w}
              height={busSize.h}
              viewBox={`0 0 ${busSize.w} ${busSize.h}`}
              className="pointer-events-none hidden lg:block absolute inset-0 z-10 overflow-visible"
            >
              {busTraces.map((t) => {
                const isJustFired = t.key === lastTriggeredKey;
                return (
                  <g key={t.key}>
                    <path
                      d={t.d}
                      fill="none"
                      stroke="rgba(184, 29, 10, 0.38)"
                      strokeWidth={t.isPrimary ? "2" : "1.4"}
                      strokeLinejoin="miter"
                    />
                    <path
                      key={`${t.key}-${isJustFired ? pulseNonce : 0}`}
                      d={t.d}
                      fill="none"
                      stroke="#C9220C"
                      strokeWidth={t.isPrimary ? "2.2" : "1.6"}
                      strokeLinecap="square"
                      pathLength={100}
                      className="reactor-fuel-pulse"
                    />
                    <circle cx={t.port[0]} cy={t.port[1]} r="2.5" fill="#C9220C" />
                    <circle cx={t.dock[0]} cy={t.dock[1]} r="2.6" fill="#C9220C" />
                  </g>
                );
              })}
            </svg>
          )}

          {/* LEFT (3 Cols): MINIMALISTIC STACKED CORE TIERS */}
          <div className="relative z-20 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.14)] pb-1.5 mb-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF]">
                01 · TIER
              </span>
              <span className="font-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[#C9220C]">
                SELECT 1
              </span>
            </div>

            <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-2.5">
              {scopeTiers.map((tier) => {
                const isSelected = selectedTier.id === tier.id;
                return (
                  <button
                    key={tier.id}
                    ref={(el) => {
                      tierRefs.current[tier.id] = el;
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleSelectTier(tier.id)}
                    style={{
                      background: isSelected
                        ? "linear-gradient(155deg, #1A1D26 0%, #090A0D 56%, #020203 100%)"
                        : "linear-gradient(155deg, #12141B 0%, #06070A 62%, #020203 100%)",
                      boxShadow: isSelected
                        ? "-3px 3px 0 #A81A0A, 0 10px 20px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.24)"
                        : "-2px 3px 0 #1A1D26, 0 5px 12px rgba(0,0,0,0.48), inset 0 1px 0 rgba(255,255,255,0.12)",
                    }}
                    className={`group relative px-3 lg:px-3.5 py-2.5 lg:py-3 text-left border rounded-none transition-all duration-150 cursor-pointer active:translate-y-[2px] active:-translate-x-[1px] ${
                      isSelected
                        ? "border-[#B81D0A]"
                        : "border-[rgba(255,255,255,0.14)] hover:border-[rgba(255,255,255,0.34)]"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5 mb-1">
                      <span className="font-mono text-[10.5px] lg:text-[11px] font-bold uppercase tracking-[0.06em] lg:tracking-[0.08em] text-[#C9220C] truncate">
                        {tier.baseTimeline}
                      </span>
                      <span
                        className={`w-2 h-2 shrink-0 transition-colors ${
                          isSelected ? "bg-[#C9220C]" : "bg-[#2A2E39]"
                        }`}
                      />
                    </div>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-[12.5px] lg:text-[13.5px] font-bold uppercase tracking-[-0.02em] text-[#FFFFFF] leading-[1.15]">
                      {tier.name}
                    </h3>
                  </button>
                );
              })}
            </div>
          </div>

          {/* CENTER (6 Cols): TRUE WIDESCREEN LANDSCAPE DESKTOP MONITOR (White & Metallic Gray Aluminum) */}
          <div
            ref={ledgerRef}
            id="scope-ledger"
            className="relative z-20 lg:col-span-6 scroll-mt-24 flex flex-col items-center"
          >
            {/* Brushed Metallic Silver-Gray Widescreen Desktop Chassis */}
            <div
              className="relative z-10 w-full max-w-[640px] p-[7px] sm:p-[9px] rounded-none"
              style={{
                background:
                  "linear-gradient(155deg, #E6E8ED 0%, #C2C6D0 42%, #989EA9 100%)",
                border: "1px solid #FFFFFF",
                boxShadow:
                  "0 24px 48px rgba(0, 0, 0, 0.72), inset 0 1px 0 #FFFFFF, inset 0 -1px 0 rgba(10,10,11,0.22)",
              }}
            >
              {/* Slim Pure-White Widescreen Glass Interior (Side-by-Side 2-Col Landscape Layout) */}
              <div className="relative w-full bg-[#FFFFFF] border border-[#0A0A0B]/20 text-[#0A0A0B] rounded-none overflow-hidden">
                {/* Top Monitor Status Bar */}
                <div className="flex items-center justify-between gap-2 px-3 sm:px-4 py-2 bg-[#F4F5F7] border-b border-[rgba(10,10,11,0.12)]">
                  <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
                    <span className="w-2 h-2 bg-[#B81D0A] shrink-0" />
                    <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] sm:tracking-[0.1em] text-[#B81D0A] truncate">
                      LIVE SCOPE<span className="hidden sm:inline"> TERMINAL</span>
                    </span>
                  </div>
                  <span className="font-mono text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.06em] sm:tracking-[0.08em] text-[#0A0A0B] tabular-nums shrink-0">
                    {selectedTier.sprintCount}{" "}
                    {selectedTier.sprintCount === 1 ? "SPRINT" : "SPRINTS"}
                    {selectedAddonsList.length > 0
                      ? ` + ${selectedAddonsList.length}`
                      : ""}
                    {selectedAddonsList.length > 0 && (
                      <span className="hidden sm:inline">
                        {` SUBSYSTEM${selectedAddonsList.length === 1 ? "" : "S"}`}
                      </span>
                    )}
                  </span>
                </div>

                {/* True Widescreen Side-by-Side 2-Column Body (Short Landscape Aspect Ratio) */}
                <div className="p-3.5 sm:p-5 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-stretch">
                  {/* Left Column (5 cols): Delivery Window + Complexity Load + Transmit CTA */}
                  <div className="sm:col-span-5 flex flex-col justify-between gap-3.5 sm:border-r sm:border-[rgba(10,10,11,0.12)] sm:pr-4">
                    <div aria-live="polite">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[#0A0A0B]/55 block mb-0.5">
                        DELIVERY WINDOW
                      </span>
                      <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                          key={`${selectedTier.id}-${selectedAddonsList.length}`}
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                        >
                          <p className="font-[family-name:var(--font-space-grotesk)] text-2xl font-extrabold uppercase tracking-[-0.035em] text-[#0A0A0B] leading-none">
                            {selectedTier.baseTimeline}
                          </p>
                          {selectedTier.idealFor && (
                            <p className="mt-1.5 font-sans text-[12px] leading-[1.4] text-[#0A0A0B]/75 line-clamp-2">
                              {selectedTier.idealFor}
                            </p>
                          )}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* 6-Block Serious Crimson Complexity Meter */}
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#0A0A0B]/55">
                          LOAD
                        </span>
                        <span className="font-mono text-[10.5px] font-bold text-[#B81D0A] tabular-nums">
                          {totalSprintUnits} / 6
                        </span>
                      </div>
                      <div className="grid grid-cols-6 gap-1" aria-hidden="true">
                        {[1, 2, 3, 4, 5, 6].map((unit) => {
                          const lit = unit <= totalSprintUnits;
                          return (
                            <span
                              key={unit}
                              className={`h-2 transition-colors duration-200 ${
                                lit
                                  ? "bg-[#B81D0A]"
                                  : "bg-[#E6E8EC] border border-[rgba(10,10,11,0.1)]"
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>

                    {/* Transmit Inquiry CTA */}
                    <Link
                      href="/#contact"
                      className="w-full min-h-[38px] inline-flex items-center justify-center gap-1.5 py-2 px-3 bg-[#B81D0A] hover:bg-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-center rounded-none transition-colors whitespace-nowrap"
                    >
                      <span>TRANSMIT INQUIRY</span>
                      <DirectionalArrow direction="right" className="w-3.5 h-3.5" />
                    </Link>
                  </div>

                  {/* Right Column (7 cols): Deliverables + Active Subsystems */}
                  <div className="sm:col-span-7 flex flex-col justify-between gap-3">
                    <div>
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#0A0A0B] block mb-1.5">
                        INCLUDED DELIVERABLES ({selectedTier.includedDeliverables.length})
                      </span>
                      <ul className="space-y-1 font-sans text-[12px] leading-[1.38] text-[#0A0A0B]/85">
                        {selectedTier.includedDeliverables.map((item, i) => (
                          <li key={i} className="flex items-start gap-1.5">
                            <span className="text-[#B81D0A] font-bold">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {selectedAddonsList.length > 0 && (
                      <div className="border-t border-[rgba(10,10,11,0.12)] pt-2">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#B81D0A]">
                            SUBSYSTEMS ({selectedAddonsList.length})
                          </span>
                          <button
                            type="button"
                            onClick={clearAddons}
                            className="px-1.5 py-0.5 border border-[rgba(10,10,11,0.22)] hover:border-[#B81D0A] hover:text-[#B81D0A] font-mono text-[10px] font-bold uppercase tracking-[0.08em] text-[#0A0A0B] transition-colors cursor-pointer rounded-none leading-none"
                          >
                            RESET
                          </button>
                        </div>
                        <ul className="flex flex-wrap gap-x-3 gap-y-0.5 font-sans text-[12px] leading-[1.35] text-[#0A0A0B]">
                          {selectedAddonsList.map((addon) => (
                            <li key={addon.id} className="flex items-center gap-1">
                              <span className="text-[#B81D0A] font-bold">+</span>
                              <span>{addon.name}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* Iconic Slim Metallic Silver-Gray Lower Monitor Chin */}
              <div
                aria-hidden="true"
                className="h-5 w-full flex items-center justify-center"
              >
                <span className="w-2.5 h-2.5 rounded-full bg-[#0A0A0B]/20 border border-[#FFFFFF]/60 flex items-center justify-center">
                  <span className="w-1 h-1 rounded-full bg-[#B81D0A]" />
                </span>
              </div>
            </div>

            {/* Brushed Metallic Silver-Gray Aluminum Desktop Stand */}
            <div aria-hidden="true" className="relative z-10 w-full max-w-[300px] sm:max-w-[640px] pointer-events-none -mt-[1px]">
              <svg viewBox="0 0 640 52" className="w-full h-auto block overflow-visible">
                <defs>
                  <linearGradient id="desktop-silver-neck" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#8A909E" />
                    <stop offset="28%" stopColor="#E4E7EE" />
                    <stop offset="52%" stopColor="#B8BDC9" />
                    <stop offset="78%" stopColor="#DFE2E9" />
                    <stop offset="100%" stopColor="#7C8290" />
                  </linearGradient>
                  <linearGradient id="desktop-silver-foot" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#EFF1F5" />
                    <stop offset="55%" stopColor="#C2C7D2" />
                    <stop offset="100%" stopColor="#8A909E" />
                  </linearGradient>
                </defs>

                {/* Machined Silver-Gray Tapered Stand Neck */}
                <polygon
                  points="282,0 358,0 368,40 272,40"
                  fill="url(#desktop-silver-neck)"
                  stroke="rgba(255,255,255,0.55)"
                  strokeWidth="0.7"
                />
                <rect x="312" y="16" width="16" height="5" fill="#0A0A0B" stroke="rgba(255,255,255,0.45)" strokeWidth="0.6" />

                {/* Chamfered Metallic Silver-Gray Base Foot */}
                <polygon
                  points="204,40 436,40 448,46.5 192,46.5"
                  fill="url(#desktop-silver-foot)"
                  stroke="#FFFFFF"
                  strokeWidth="0.75"
                />
                <rect x="192" y="46.5" width="256" height="3.5" fill="#7D8391" />
                <line x1="194" y1="50" x2="446" y2="50" stroke="#B81D0A" strokeWidth="1.1" />
              </svg>
            </div>
          </div>

          {/* RIGHT (3 Cols): MINIMALISTIC STACKED SUBSYSTEM SWITCHES */}
          <div className="relative z-20 lg:col-span-3">
            <div className="flex items-center justify-between border-b border-[rgba(255,255,255,0.14)] pb-1.5 mb-3">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.1em] text-[#FFFFFF]">
                02 · SWITCHES
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/60 tabular-nums">
                {selectedAddonsList.length} ON
              </span>
            </div>

            <div className="grid grid-cols-2 lg:flex lg:flex-col gap-2 lg:gap-2.5">
              {scopeAddons.map((addon) => {
                const isSelected = selectedAddonIds.has(addon.id);
                return (
                  <button
                    key={addon.id}
                    ref={(el) => {
                      addonRefs.current[addon.id] = el;
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleAddon(addon.id)}
                    style={{
                      background: isSelected
                        ? "linear-gradient(155deg, #1A1D26 0%, #090A0D 56%, #020203 100%)"
                        : "linear-gradient(155deg, #12141B 0%, #06070A 62%, #020203 100%)",
                      boxShadow: isSelected
                        ? "2px 3px 0 #A81A0A, 0 8px 18px rgba(0,0,0,0.6), inset 0 1px 0 rgba(255,255,255,0.22)"
                        : "2px 3px 0 #1A1D26, 0 5px 12px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,255,255,0.12)",
                    }}
                    className={`group relative px-2.5 lg:px-3.5 py-2.5 lg:py-3 text-left border rounded-none transition-all duration-150 cursor-pointer flex flex-col lg:flex-row items-start lg:items-center justify-between gap-2 lg:gap-3 active:translate-y-[2px] active:translate-x-[1px] ${
                      isSelected
                        ? "border-[#B81D0A]"
                        : "border-[rgba(255,255,255,0.14)] hover:border-[rgba(255,255,255,0.34)]"
                    }`}
                  >
                    {/* Serious Mechanical Hardware Breaker Toggle Switch */}
                    <span
                      aria-hidden="true"
                      className={`w-8 lg:w-9 h-4 lg:h-4.5 p-0.5 border flex items-center shrink-0 transition-colors duration-200 ${
                        isSelected
                          ? "border-[#B81D0A] bg-[#220703] justify-end"
                          : "border-[rgba(255,255,255,0.22)] bg-[#050507] justify-start"
                      }`}
                    >
                      <span
                        className={`block w-3 lg:w-3.5 h-2.5 lg:h-3 transition-colors duration-200 ${
                          isSelected
                            ? "bg-[#C9220C]"
                            : "bg-[#3A3F4E] group-hover:bg-[#5A6278]"
                        }`}
                      />
                    </span>

                    <div className="min-w-0 w-full lg:flex-1 text-left lg:text-right">
                      <span className="font-mono text-[10.5px] font-bold uppercase tracking-[0.06em] text-[#C9220C] block leading-none mb-1">
                        {addon.timelineImpact}
                      </span>
                      <h4 className="font-[family-name:var(--font-space-grotesk)] text-[12px] lg:text-[13px] font-bold uppercase tracking-[-0.02em] text-[#FFFFFF] leading-[1.15] line-clamp-2 lg:truncate">
                        {addon.name}
                      </h4>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
