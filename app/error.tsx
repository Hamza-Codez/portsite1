"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("Runtime pipeline error:", error);
  }, [error]);

  return (
    <div className="min-h-[82vh] flex items-center justify-center pt-24 pb-16 bg-[#0A0A0B] text-[#FFFFFF] rounded-none">
      <Container className="max-w-xl">
        <div
          className="relative metallic-black-surface border border-[rgba(255,255,255,0.18)] text-[#FFFFFF] rounded-none"
          style={{
            boxShadow:
              "0 24px 54px rgba(0, 0, 0, 0.62), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
          }}
        >
          {/* Top 2px Crimson Status Hairline */}
          <div aria-hidden="true" className="h-[2px] w-full bg-[#E63216]" />

          <div className="p-6 sm:p-10">
            {/* Perimeter Status Bar */}
            <div className="flex items-center justify-between gap-2 border-b border-[rgba(255,255,255,0.14)] pb-3 mb-6">
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
                SYSTEM · RUNTIME FAULT
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/55">
                EXCEPTION
              </span>
            </div>

            {/* Baseline-Clipped Monumental 500 + Crimson Stamp */}
            <div className="flex items-end justify-between gap-3 border-b border-[rgba(255,255,255,0.14)] pb-0 mb-6">
              <div className="shrink-0 overflow-hidden leading-none pr-1">
                <span className="block font-mono font-bold tabular-nums text-[clamp(3rem,7vw,4.5rem)] leading-[0.74] translate-y-[14%] text-[#FFFFFF] select-none">
                  500
                </span>
              </div>

              <span className="mb-2 inline-flex items-center justify-center px-2.5 py-1 border border-[#C9220C]/85 bg-[#B81D0A]/20 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#FF6B54] whitespace-nowrap">
                RUNTIME ERROR
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.035em] leading-[1.02] text-[#FFFFFF] mb-3">
              Application Exception.
            </h1>

            <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.55] text-[#F4F3EF]/78 max-w-[44ch] mb-6">
              An unexpected error interrupted this route. Reload the segment or
              return to the home index.
            </p>

            {error.digest && (
              <div className="mb-6 px-3.5 py-2.5 bg-[#000000]/45 border border-[rgba(255,255,255,0.12)] font-mono text-[11px] text-[#F4F3EF]/80 rounded-none">
                <span className="text-[#E63216] font-bold mr-2">DIGEST</span>
                <span className="tabular-nums">{error.digest}</span>
              </div>
            )}

            {/* Action Row */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => reset()}
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 metallic-red-surface hover:brightness-110 text-[#FFFFFF] border border-[rgba(255,255,255,0.2)] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-all cursor-pointer whitespace-nowrap"
                style={{
                  boxShadow:
                    "0 8px 18px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.24)",
                }}
              >
                <span>RELOAD RUNTIME</span>
                <DirectionalArrow direction="right" />
              </button>
              <Link
                href="/"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 bg-[#000000]/45 border border-[rgba(255,255,255,0.18)] hover:border-[#E63216] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-colors text-center whitespace-nowrap"
              >
                RETURN HOME
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
