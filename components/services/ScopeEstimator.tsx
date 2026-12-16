"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { scopeTiers, scopeAddons } from "@/lib/services-pavilion";

export function ScopeEstimator() {
  const [selectedTierId, setSelectedTierId] = React.useState<string>(
    scopeTiers[0]?.id || "sprint-mvp"
  );
  const [selectedAddonIds, setSelectedAddonIds] = React.useState<Set<string>>(
    new Set()
  );

  const selectedTier = React.useMemo(() => {
    return (
      scopeTiers.find((tier) => tier.id === selectedTierId) || scopeTiers[0]
    );
  }, [selectedTierId]);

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
  };

  const clearAddons = () => {
    setSelectedAddonIds(new Set());
  };

  const selectedAddonsList = React.useMemo(() => {
    return scopeAddons.filter((addon) => selectedAddonIds.has(addon.id));
  }, [selectedAddonIds]);

  return (
    <section
      id="scope-estimator"
      aria-label="Interactive Scope & Timeline Estimator"
      className="relative w-full bg-[#0A0A0B] text-[#F4F3EF] border-b border-[rgba(244,243,239,0.14)] py-16 sm:py-24 rounded-none"
    >
      <Container className="max-w-7xl">
        {/* Perimeter Coordinate */}
        <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            05 / SCOPE CALCULATOR
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
            DETERMINISTIC TIMELINE &amp; DELIVERABLES ESTIMATOR
          </span>
        </div>

        {/* Section Heading */}
        <div className="mb-12">
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.98] text-[#F4F3EF] mb-4">
            Interactive Scope &amp; Timeline Estimator.
          </h2>
          <p className="font-sans text-[15px] sm:text-[16px] leading-[1.55] text-[#FFFFFF] max-w-[45ch]">
            Select an engagement tier and modular architectural add-ons to
            evaluate timeline impact and delivery milestones.
          </p>
        </div>

        {/* Compact Mobile Live Scope Summary Bar */}
        <div className="lg:hidden mb-6 border border-[#E63216] bg-[#0A0A0B] px-4 py-3 flex flex-wrap items-center justify-between gap-3 rounded-none">
          <div>
            <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              LIVE ESTIMATE · {selectedAddonsList.length} ADD-ON
              {selectedAddonsList.length === 1 ? "" : "S"}
            </span>
            <span className="font-[family-name:var(--font-space-grotesk)] text-lg font-extrabold uppercase tracking-[-0.02em] text-[#FFFFFF]">
              {selectedTier.baseTimeline}
            </span>
          </div>
          <a
            href="#scope-ledger"
            className="min-h-[40px] px-3.5 py-2 inline-flex items-center border border-[rgba(244,243,239,0.24)] bg-[#121316] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:border-[#E63216] rounded-none transition-colors"
          >
            VIEW LEDGER ↓
          </a>
        </div>

        {/* Main 2-Column Estimator Workbench */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Configuration Matrix (8 cols) */}
          <div className="lg:col-span-8 space-y-8">
            {/* Step 01: Symmetrical 2x2 Tier Selection */}
            <div className="border border-[rgba(244,243,239,0.14)] bg-[#121316] p-6 sm:p-8 rounded-none">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-4">
                01 // SELECT CORE ENGAGEMENT TIER
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scopeTiers.map((tier) => {
                  const isSelected = selectedTier.id === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => setSelectedTierId(tier.id)}
                      className={`relative min-h-[48px] p-4 sm:p-5 text-left border border-l-2 rounded-none transition-colors cursor-pointer flex flex-col justify-between overflow-hidden ${
                        isSelected
                          ? "border-[#E63216] border-l-[#E63216] bg-[#0A0A0B]"
                          : "border-[rgba(244,243,239,0.14)] border-l-transparent bg-[#121316] hover:border-[rgba(244,243,239,0.3)]"
                      }`}
                    >
                      {/* Grounded Bottom-Right Red Corner Fume on Active Tier */}
                      {isSelected && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 select-none z-0"
                          style={{
                            background:
                              "radial-gradient(ellipse 200px 90px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, rgba(230, 50, 22, 0.04) 65%, transparent 80%)",
                          }}
                        />
                      )}

                      <div className="relative z-10 w-full">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216]">
                            {tier.baseTimeline}
                          </span>
                          {/* 1px Swiss Drafting Reticle on Active Tier */}
                          {isSelected && (
                            <span
                              aria-hidden="true"
                              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
                            >
                              <span className="w-1 h-1 bg-[#E63216]" />
                            </span>
                          )}
                        </div>
                        <h3 className="font-[family-name:var(--font-space-grotesk)] text-sm sm:text-base font-bold uppercase tracking-[-0.02em] text-[#F4F3EF]">
                          {tier.name}
                        </h3>
                      </div>

                      <p className="relative z-10 mt-3 font-sans text-[14px] leading-[1.5] text-[#FFFFFF] line-clamp-2">
                        {tier.tagline}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 02: Modular Add-ons */}
            <div className="border border-[rgba(244,243,239,0.14)] bg-[#121316] p-6 sm:p-8 rounded-none">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-4">
                02 // ARCHITECTURAL ADD-ONS &amp; SUBSYSTEMS
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {scopeAddons.map((addon) => {
                  const isSelected = selectedAddonIds.has(addon.id);
                  return (
                    <button
                      key={addon.id}
                      type="button"
                      aria-pressed={isSelected}
                      onClick={() => toggleAddon(addon.id)}
                      className={`relative min-h-[48px] p-4 text-left border border-l-2 rounded-none transition-colors cursor-pointer flex items-start justify-between gap-3 overflow-hidden ${
                        isSelected
                          ? "border-[#E63216] border-l-[#E63216] bg-[#0A0A0B]"
                          : "border-[rgba(244,243,239,0.14)] border-l-transparent bg-[#121316] hover:border-[rgba(244,243,239,0.3)]"
                      }`}
                    >
                      {/* Grounded Bottom-Right Red Corner Fume on Selected Add-On */}
                      {isSelected && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 select-none z-0"
                          style={{
                            background:
                              "radial-gradient(ellipse 180px 80px at 100% 100%, rgba(230, 50, 22, 0.40) 0%, rgba(230, 50, 22, 0.14) 40%, rgba(230, 50, 22, 0.03) 65%, transparent 80%)",
                          }}
                        />
                      )}

                      <div className="relative z-10">
                        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                          {addon.timelineImpact}
                        </span>
                        <h4 className="font-[family-name:var(--font-space-grotesk)] text-sm font-bold uppercase text-[#F4F3EF]">
                          {addon.name}
                        </h4>
                        <p className="mt-1 font-sans text-[14px] leading-[1.5] text-[#FFFFFF]">
                          {addon.deliverableAddition}
                        </p>
                      </div>

                      <span
                        className={`relative z-10 font-mono text-[11px] font-bold px-2 py-0.5 border select-none shrink-0 ${
                          isSelected
                            ? "border-[#E63216] bg-[#E63216] text-[#F4F3EF]"
                            : "border-[rgba(244,243,239,0.14)] text-[#FFFFFF]"
                        }`}
                      >
                        {isSelected ? "ADDED" : "+"}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Carbon Obsidian Real-Time Scope Ledger (4 cols) */}
          <div
            id="scope-ledger"
            className="relative lg:col-span-4 border border-[#E63216] bg-[#0A0A0B] p-6 sm:p-8 text-[#F4F3EF] rounded-none lg:sticky lg:top-24 overflow-hidden scroll-mt-24"
          >
            {/* Grounded Red Corner Fume Sticking Flush to Bottom Border & Corner */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 select-none z-0"
              style={{
                background:
                  "radial-gradient(ellipse 320px 140px at 100% 100%, rgba(230, 50, 22, 0.50) 0%, rgba(230, 50, 22, 0.20) 35%, rgba(230, 50, 22, 0.05) 65%, transparent 80%)",
              }}
            />

            {/* Pure-CSS Top-Right Architectural Registration Crosshair */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10 opacity-40"
            >
              <span className="absolute top-1/2 left-0 w-full h-px bg-[#F4F3EF] -translate-y-1/2" />
              <span className="absolute left-1/2 top-0 h-full w-px bg-[#F4F3EF] -translate-x-1/2" />
            </div>

            <div className="relative z-10">
              <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-3 mb-6">
                <div className="flex items-center gap-2">
                  {/* 1px Swiss Drafting Reticle Circle + Vermilion Datum Dot */}
                  <span
                    aria-hidden="true"
                    className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
                  >
                    <span className="w-1 h-1 bg-[#E63216]" />
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                    ESTIMATED SCOPE
                  </span>
                </div>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                  {selectedTier.sprintCount}{" "}
                  {selectedTier.sprintCount === 1 ? "SPRINT" : "SPRINTS"}
                </span>
              </div>

              <div className="mb-6" aria-live="polite">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                  DELIVERY WINDOW
                </span>
                <p className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.035em] text-[#F4F3EF]">
                  {selectedTier.baseTimeline}
                </p>
                {selectedTier.idealFor && (
                  <p className="mt-2 font-sans text-[14px] leading-[1.55] text-[#FFFFFF]">
                    {selectedTier.idealFor}
                  </p>
                )}
              </div>

              <div className="mb-6 border-t border-[rgba(244,243,239,0.14)] pt-4">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-2">
                  INCLUDED DELIVERABLES ({selectedTier.includedDeliverables.length})
                </span>
                <ul className="space-y-1.5 font-sans text-[14px] leading-[1.5] text-[#FFFFFF]">
                  {selectedTier.includedDeliverables.map((item, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-[#E63216]">—</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {selectedAddonsList.length > 0 && (
                <div className="mb-6 border-t border-[rgba(244,243,239,0.14)] pt-4">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                      SELECTED ADD-ONS ({selectedAddonsList.length})
                    </span>
                    <button
                      type="button"
                      onClick={clearAddons}
                      className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#F4F3EF] transition-colors cursor-pointer"
                    >
                      RESET
                    </button>
                  </div>
                  <ul className="space-y-1.5 font-sans text-[14px] leading-[1.5] text-[#FFFFFF]">
                    {selectedAddonsList.map((addon) => (
                      <li key={addon.id} className="flex items-start gap-2">
                        <span className="text-[#E63216]">+</span>
                        <span>{addon.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Pure-CSS 1px Segmented Architectural Datum Rule */}
              <div
                aria-hidden="true"
                className="mb-5 flex items-center gap-1.5"
              >
                <span className="h-px w-8 bg-[#E63216]" />
                <span className="h-px w-4 bg-[rgba(244,243,239,0.28)]" />
                <span className="h-px flex-1 bg-[rgba(244,243,239,0.12)]" />
              </div>

              <div>
                <a
                  href="/#contact"
                  className="w-full min-h-[44px] inline-flex items-center justify-center py-3 px-4 bg-[#E63216] hover:bg-[#F4F3EF] hover:text-[#0A0A0B] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-center rounded-none transition-colors"
                >
                  TRANSMIT INQUIRY →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
