"use client";

import * as React from "react";
import { Container } from "@/components/Container";
import { clientFAQs } from "@/lib/services-pavilion";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const CATEGORIES = [
  "All",
  "Engagement & Sprints",
  "Technical Stack",
  "Billing & IP",
  "Post-Launch",
] as const;

export function ClientFAQAccordion() {
  const [selectedCategory, setSelectedCategory] =
    React.useState<(typeof CATEGORIES)[number]>("All");
  const [openFaqId, setOpenFaqId] = React.useState<string | null>(
    clientFAQs[0]?.id || null
  );

  const filteredFaqs = React.useMemo(() => {
    if (selectedCategory === "All") return clientFAQs;
    return clientFAQs.filter((faq) => faq.category === selectedCategory);
  }, [selectedCategory]);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Client Consultation FAQ"
      className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] py-16 sm:py-24 rounded-none"
    >
      <Container className="max-w-7xl">
        {/* Perimeter Coordinate */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-10 sm:mb-14">
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
            07 · CONSULTATION FAQ
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
            ENGAGEMENT QUERIES &amp; CLARIFICATIONS
          </span>
        </div>

        {/* Section Heading & Category Filter Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.98] text-[#FFFFFF] mb-4">
              Frequently Clarified Inquiries.
            </h2>
            <p className="font-sans text-[15px] sm:text-[16px] leading-[1.55] text-[#FFFFFF] max-w-[45ch]">
              Direct operational answers covering sprint mechanics, technical
              ownership, production handovers, and billing terms.
            </p>
          </div>

          {/* Category Filter Chips (Rule 4: Zero Pill Clouds - 0px Buttons) */}
          <div className="flex items-center gap-1 overflow-x-auto no-scrollbar whitespace-nowrap border border-[rgba(244,243,239,0.14)] bg-[#121316] p-1 rounded-none max-w-full">
            {CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`min-h-[40px] shrink-0 px-3.5 py-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-[#E63216] text-[#FFFFFF]"
                      : "text-[#FFFFFF] hover:text-[#FFFFFF]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Hairline Accordion List */}
        <div className="divide-y divide-[rgba(244,243,239,0.14)] border-t border-b border-[rgba(244,243,239,0.14)]">
          {filteredFaqs.map((faq, i) => {
            const isOpen = openFaqId === faq.id;
            return (
              <div key={faq.id} className="py-5 sm:py-6">
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  className="w-full min-h-[44px] flex items-start justify-between gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-start gap-4 sm:gap-6">
                    <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216] pt-1">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-1">
                        {faq.category}
                      </span>
                      <h3 className="font-[family-name:var(--font-space-grotesk)] text-lg sm:text-xl font-bold uppercase tracking-[-0.02em] text-[#FFFFFF] group-hover:text-[#E63216] transition-colors">
                        {faq.question}
                      </h3>
                    </div>
                  </div>

                  <span className="font-mono text-xl font-bold text-[#FFFFFF] group-hover:text-[#FFFFFF] transition-colors select-none pt-1">
                    {isOpen ? "−" : "+"}
                  </span>
                </button>

                {isOpen && (
                  <div className="pl-6 sm:pl-12 pt-4 pr-2 sm:pr-12">
                    <p className="font-sans text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[58ch]">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Direct Footer CTA */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-[rgba(244,243,239,0.14)] bg-[#121316] p-6 rounded-none">
          <div>
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              HAVE A CUSTOM INQUIRY?
            </p>
            <p className="font-sans text-[15px] text-[#FFFFFF] mt-1">
              Direct access for architectural evaluation and custom requirements.
            </p>
          </div>
          <a
            href="/#contact"
            className="w-full sm:w-auto min-h-[44px] inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors whitespace-nowrap text-center"
          >
            <span>TRANSMIT INQUIRY</span>
            <DirectionalArrow direction="right" />
          </a>
        </div>
      </Container>
    </section>
  );
}
