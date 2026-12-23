"use client";

import * as React from "react";
import Link from "next/link";
import gsap from "gsap";
import { Container } from "@/components/Container";
import { ProjectCaseStudy } from "@/lib/case-studies";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

interface CaseStudyHeaderProps {
  study: ProjectCaseStudy;
}

export function CaseStudyHeader({ study }: CaseStudyHeaderProps) {
  const headerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    if (!headerRef.current) return;
    const ctx = gsap.context(() => {
      const items = headerRef.current?.querySelectorAll("[data-cs-reveal]");
      if (items && items.length) {
        gsap.fromTo(
          items,
          { y: 12, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.06,
            ease: "power3.out",
          }
        );
      }
    }, headerRef);

    return () => ctx.revert();
  }, [study.slug]);

  return (
    <header
      ref={headerRef}
      className="relative mb-10 sm:mb-14 border-b border-[rgba(244,243,239,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-10 sm:pb-12 overflow-hidden"
    >
      {/* Top-Right Vermilion Corner Fume (Full-Bleed Viewport Anchor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 w-[340px] sm:w-[540px] h-[240px] sm:h-[360px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.38) 0%, rgba(230, 50, 22, 0.14) 40%, transparent 72%)",
        }}
      />

      {/* Bottom-Left Vermilion Corner Fume (Full-Bleed Seam Anchor) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 w-[300px] sm:w-[460px] h-[180px] sm:h-[260px] select-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.09) 42%, transparent 72%)",
        }}
      />

      <Container className="max-w-5xl relative z-10">
        {/* Back to Gallery Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3">
          <Link
            href="/projects"
            className="min-h-[36px] inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors"
          >
            <DirectionalArrow direction="left" />
            <span>ARCHIVE · PROJECTS</span>
          </Link>
          <div className="flex items-center gap-2">
            <span
              aria-hidden="true"
              className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
            >
              <span className="w-1 h-1 bg-[#E63216]" />
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              EXHIBIT · {study.year}
            </span>
          </div>
        </div>

        {/* Category, Year & Archetype */}
        <div
          data-cs-reveal
          className="flex flex-wrap items-center gap-3 mb-4 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]"
        >
          <span className="text-[#FFFFFF]">{study.category}</span>
          <span>·</span>
          <span>{study.year}</span>
          <span>·</span>
          <span>
            ARCHETYPE:{" "}
            <strong className="text-[#FFFFFF] font-medium">
              {study.presentation}
            </strong>
          </span>
        </div>

        {/* Monumental Title */}
        <h1
          data-cs-reveal
          className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,8.5vw,4.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[#FFFFFF] mb-4 break-words"
        >
          {study.title}
        </h1>

        {/* Tagline */}
        <p
          data-cs-reveal
          className="font-sans text-[16px] sm:text-[18px] leading-[1.55] text-[#FFFFFF] max-w-[58ch] mb-8"
        >
          {study.tagline}
        </p>

        {/* Project Meta Ledger (Role, Timeframe, Deployment) */}
        <div
          data-cs-reveal
          className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[rgba(244,243,239,0.14)] border border-[rgba(244,243,239,0.14)] bg-[#121316] p-4 sm:p-5 rounded-none"
        >
          <div className="py-2 sm:py-0 sm:px-4 first:pl-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              ROLE
            </p>
            <p className="font-sans text-[15px] font-normal text-[#FFFFFF] mt-1">
              {study.role}
            </p>
          </div>

          <div className="py-2 sm:py-0 sm:px-4">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              TIMEFRAME
            </p>
            <p className="font-sans text-[15px] font-normal text-[#FFFFFF] mt-1">
              {study.timeframe}
            </p>
          </div>

          <div className="py-2 sm:py-0 sm:px-4 last:pr-0">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              DEPLOYMENT
            </p>
            <p className="font-sans text-[15px] font-normal text-[#FFFFFF] mt-1">
              {study.evidence.deploymentStatus}
            </p>
          </div>
        </div>

        {/* Metric Ledger with Grounded Bottom-Right Vermilion Fumes */}
        {study.metrics.length > 0 && (
          <div
            data-cs-reveal
            className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-px bg-[rgba(244,243,239,0.14)] border border-[rgba(244,243,239,0.14)] rounded-none"
          >
            {study.metrics.map((m) => (
              <div
                key={m.label}
                className="relative bg-[#0A0A0B] p-4 sm:p-6 rounded-none flex flex-col justify-between overflow-hidden"
              >
                {/* Grounded Bottom-Right Vermilion Corner Fume */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 select-none z-0"
                  style={{
                    background:
                      "radial-gradient(ellipse 180px 85px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)",
                  }}
                />

                <div className="relative z-10">
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                    {m.label}
                  </p>
                  <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-4xl font-extrabold uppercase tracking-[-0.035em] text-[#FFFFFF]">
                    {m.value}
                  </p>
                  {m.detail && (
                    <p className="mt-2 font-mono text-[11px] text-[#FFFFFF]">
                      {m.detail}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Direct Action Triggers */}
        <div
          data-cs-reveal
          className="mt-8 flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4"
        >
          {study.evidence.liveUrl && (
            <a
              href={study.evidence.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
            >
              <span>LIVE DEMONSTRATION</span>
              <DirectionalArrow direction="up-right" />
            </a>
          )}

          <a
            href={study.evidence.sourceUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-6 py-3 border border-[rgba(244,243,239,0.22)] hover:border-[#E63216] hover:bg-[#E63216] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
          >
            <span>SOURCE REPOSITORY</span>
            <DirectionalArrow direction="up-right" />
          </a>
        </div>
      </Container>
    </header>
  );
}
