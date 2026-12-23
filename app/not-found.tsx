import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

export default function NotFound() {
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
                SYSTEM · ROUTE CHECK
              </span>
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/55">
                UNRESOLVED PATH
              </span>
            </div>

            {/* Baseline-Clipped Monumental 404 + Crimson Stamp */}
            <div className="flex items-end justify-between gap-3 border-b border-[rgba(255,255,255,0.14)] pb-0 mb-6">
              <div className="shrink-0 overflow-hidden leading-none pr-1">
                <span className="block font-mono font-bold tabular-nums text-[clamp(3rem,7vw,4.5rem)] leading-[0.74] translate-y-[14%] text-[#FFFFFF] select-none">
                  404
                </span>
              </div>

              <span className="mb-2 inline-flex items-center justify-center px-2.5 py-1 border border-[#C9220C]/85 bg-[#B81D0A]/20 font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#FF6B54] whitespace-nowrap">
                NOT FOUND
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.035em] leading-[1.02] text-[#FFFFFF] mb-3">
              Page Not Found.
            </h1>

            <p className="font-sans text-[14.5px] sm:text-[15px] leading-[1.55] text-[#F4F3EF]/78 max-w-[44ch] mb-8">
              This route does not exist in the active portfolio archive. It may
              have been relocated or retired.
            </p>

            {/* Primary & Secondary Recovery Actions */}
            <div className="flex flex-col sm:flex-row gap-2.5">
              <Link
                href="/"
                className="min-h-[44px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 metallic-red-surface hover:brightness-110 text-[#FFFFFF] border border-[rgba(255,255,255,0.2)] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-all text-center whitespace-nowrap"
                style={{
                  boxShadow:
                    "0 8px 18px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.24)",
                }}
              >
                <span>RETURN HOME</span>
                <DirectionalArrow direction="right" />
              </Link>
              <Link
                href="/projects"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 bg-[#000000]/45 border border-[rgba(255,255,255,0.18)] hover:border-[#E63216] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-colors text-center whitespace-nowrap"
              >
                PROJECTS
              </Link>
              <Link
                href="/services"
                className="min-h-[44px] inline-flex items-center justify-center px-5 py-2.5 bg-[#000000]/45 border border-[rgba(255,255,255,0.18)] hover:border-[#E63216] text-[#FFFFFF] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-colors text-center whitespace-nowrap"
              >
                SERVICES
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
