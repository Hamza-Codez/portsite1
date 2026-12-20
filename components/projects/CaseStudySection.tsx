"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { useReducedMotion } from "@/lib/useMediaQuery";

const EASE = [0.16, 1, 0.3, 1] as const;

interface CaseStudySectionProps {
  id?: string;
  index: string;
  title: string;
  latinSubtitle?: string;
  summary?: string;
  children: React.ReactNode;
}

export function CaseStudySection({
  id,
  index,
  title,
  latinSubtitle,
  summary,
  children,
}: CaseStudySectionProps) {
  const prefersReduced = useReducedMotion();

  return (
    <motion.section
      id={id}
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: EASE }}
      className="relative mb-12 border border-[rgba(244,243,239,0.14)] bg-[#121316] text-[#FFFFFF] rounded-none"
    >
      {/* Section Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] px-5 sm:px-7 py-3.5 sm:py-4">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
            {index}
          </span>
          <span className="h-3 w-[1px] bg-[rgba(244,243,239,0.2)]" />
          <h2 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold uppercase tracking-[-0.035em] text-[#FFFFFF]">
            {title}
          </h2>
        </div>

        {latinSubtitle && (
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            {latinSubtitle}
          </span>
        )}
      </div>

      {/* Section Content Chamber */}
      <div className="p-5 sm:p-8 md:p-10">
        {summary && (
          <p className="mb-6 border-l-2 border-[#E63216] bg-[#0A0A0B] p-4 font-sans text-[15px] sm:text-[16px] leading-[1.55] text-[#FFFFFF] max-w-[58ch] rounded-none">
            {summary}
          </p>
        )}

        <div className="space-y-4">{children}</div>
      </div>
    </motion.section>
  );
}
