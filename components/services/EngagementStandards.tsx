"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { engagementProtocols } from "@/lib/services-pavilion";

export function EngagementStandards() {
  return (
    <section
      id="standards"
      aria-label="Institutional Hygiene & Engagement Standards"
      className="relative w-full bg-[#F4F3EF] text-[#0A0A0B] border-b border-[rgba(10,10,11,0.14)] py-16 sm:py-24 rounded-none"
    >
      <Container className="max-w-7xl">
        {/* Perimeter Coordinate */}
        <div className="flex items-center justify-between border-b border-[rgba(10,10,11,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
            05 / STANDARDS
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
            INSTITUTIONAL HYGIENE &amp; SLA PROTOCOLS
          </span>
        </div>

              {/* Section Heading */}
              <div className="mb-12">
                <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.98] text-[#0A0A0B] mb-4">
                  Institutional Hygiene &amp; Engagement Standards.
                </h2>
                <p className="font-sans text-[15px] sm:text-[16px] leading-[1.55] text-[#0A0A0B] max-w-[45ch]">
                  Guaranteed operational invariants governing intellectual property, code
                  handover, SLA responsiveness, and deterministic delivery.
                </p>
              </div>

              {/* 4-Column 1px-Divided Protocol Ledger */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-[rgba(10,10,11,0.14)] border border-[rgba(10,10,11,0.14)] rounded-none">
                {engagementProtocols.map((protocol, i) => (
            <div
              key={protocol.title}
              className="bg-[#F4F3EF] p-6 sm:p-8 flex flex-col justify-between rounded-none"
            >
              <div>
                <div className="flex items-center justify-between mb-4 border-b border-[rgba(10,10,11,0.14)] pb-2">
                  <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216]">
                    0{i + 1} // PROTOCOL
                  </span>
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                    {protocol.sla}
                  </span>
                </div>

                <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold uppercase tracking-[-0.02em] text-[#0A0A0B] mb-3">
                  {protocol.title}
                </h3>

                <p className="font-sans text-[14px] leading-[1.55] text-[#0A0A0B] mb-6">
                  {protocol.description}
                </p>
              </div>

                    <div className="border-t border-[rgba(10,10,11,0.14)] pt-3">
                      <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#0A0A0B]">
                        PLEDGE // {protocol.pledge}
                      </p>
                    </div>
                  </div>
                ))}
            </div>
        </Container>
    </section>
  );
}
