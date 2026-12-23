"use client";

import * as React from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Container } from "@/components/Container";
import { clientFAQs } from "@/lib/services-pavilion";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const CATEGORY_TABS = [
  { label: "ALL", value: "All" },
  { label: "SPRINTS", value: "Engagement & Sprints" },
  { label: "STACK", value: "Technical Stack" },
  { label: "BILLING & IP", value: "Billing & IP" },
  { label: "POST-LAUNCH", value: "Post-Launch" },
] as const;

type CategoryValue = (typeof CATEGORY_TABS)[number]["value"];

export function ClientFAQAccordion() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] =
    React.useState<CategoryValue>("All");
  const [openFaqId, setOpenFaqId] = React.useState<string | null>(
    clientFAQs[0]?.id ?? null
  );

  const filteredFaqs = React.useMemo(() => {
    if (selectedCategory === "All") return clientFAQs;
    return clientFAQs.filter((faq) => faq.category === selectedCategory);
  }, [selectedCategory]);

  const handleCategoryChange = (value: CategoryValue) => {
    setSelectedCategory(value);
    const nextList =
      value === "All"
        ? clientFAQs
        : clientFAQs.filter((faq) => faq.category === value);
    if (!nextList.some((faq) => faq.id === openFaqId)) {
      setOpenFaqId(nextList[0]?.id ?? null);
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      aria-label="Client Consultation FAQ"
      className="relative w-full bg-[#0A0A0B] text-[#FFFFFF] py-14 sm:py-24 rounded-none"
    >
      <Container className="max-w-7xl">
        {/* Perimeter Coordinate */}
        <div className="flex items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3 mb-10 sm:mb-12">
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
            04 · FAQ
          </span>
          <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/65 tabular-nums">
            {String(filteredFaqs.length).padStart(2, "0")}{" "}
            {filteredFaqs.length === 1 ? "ENTRY" : "ENTRIES"}
          </span>
        </div>

        {/* Minimalist Heading & Machined Metallic Filter Rail */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="font-[family-name:var(--font-space-grotesk)] text-[clamp(2rem,4vw,3.5rem)] font-extrabold uppercase tracking-[-0.035em] leading-[0.95] text-[#FFFFFF] mb-3">
              Frequently Asked.
            </h2>
            <p className="font-sans text-[14px] sm:text-[15px] leading-[1.55] text-[#F4F3EF]/72 max-w-[45ch]">
              Direct answers on sprint cadence, stack architecture, IP ownership,
              and post-launch handovers.
            </p>
          </div>

          {/* Machined .metallic-black-surface Category Filter Rail */}
          <div
            role="tablist"
            aria-label="Filter FAQ by topic"
            className="flex items-center gap-1 overflow-x-auto no-scrollbar whitespace-nowrap metallic-black-surface border border-[rgba(255,255,255,0.16)] p-1 rounded-none max-w-full"
            style={{
              boxShadow:
                "0 12px 26px rgba(0, 0, 0, 0.48), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
            }}
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = selectedCategory === tab.value;
              return (
                <button
                  key={tab.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleCategoryChange(tab.value)}
                  className={`min-h-[40px] lg:min-h-[36px] shrink-0 px-3 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer ${
                    isSelected
                      ? "metallic-red-surface text-[#FFFFFF] border border-[rgba(255,255,255,0.18)]"
                      : "text-[#FFFFFF]/60 hover:text-[#FFFFFF] border border-transparent"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stacked Minimalist Dark Metallic Accordion Slats */}
        <div className="space-y-2.5">
          {filteredFaqs.map((faq, i) => {
            const isOpen = openFaqId === faq.id;
            const num = String(i + 1).padStart(2, "0");

            return (
              <div
                key={faq.id}
                className={`relative metallic-black-surface border rounded-none transition-colors duration-200 ${
                  isOpen
                    ? "border-[rgba(255,255,255,0.22)]"
                    : "border-[rgba(255,255,255,0.12)] hover:border-[rgba(255,255,255,0.22)]"
                }`}
                style={{
                  boxShadow: isOpen
                    ? "0 18px 36px rgba(0, 0, 0, 0.54), inset 0 1px 0 rgba(255, 255, 255, 0.2)"
                    : "0 10px 22px rgba(0, 0, 0, 0.36), inset 0 1px 0 rgba(255, 255, 255, 0.12)",
                }}
              >
                {/* Left 2px Status Edge */}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 top-0 bottom-0 w-[2px] transition-colors duration-200 ${
                    isOpen ? "bg-[#E63216]" : "bg-transparent"
                  }`}
                />

                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${faq.id}`}
                  className="w-full min-h-[54px] px-3.5 sm:px-6 py-3.5 sm:py-4 flex items-center justify-between gap-3 sm:gap-4 text-left group cursor-pointer"
                >
                  <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                    <span className="shrink-0 font-mono text-[11px] font-bold tracking-[0.08em] text-[#E63216] tabular-nums">
                      {num}
                    </span>
                    <h3 className="font-[family-name:var(--font-space-grotesk)] text-[0.95rem] sm:text-[1.1rem] font-bold uppercase tracking-[-0.02em] leading-[1.22] text-[#FFFFFF] group-hover:text-[#F4F3EF] transition-colors">
                      {faq.question}
                    </h3>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:inline font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]/40">
                      {faq.category}
                    </span>

                    {/* Machined 28x28 Square Metallic Toggle Key */}
                    <span
                      aria-hidden="true"
                      className={`w-7 h-7 inline-flex items-center justify-center font-mono text-[15px] font-bold leading-none rounded-none border transition-colors duration-200 select-none ${
                        isOpen
                          ? "metallic-red-surface text-[#FFFFFF] border-[rgba(255,255,255,0.22)]"
                          : "bg-[#000000]/50 text-[#FFFFFF]/80 border-[rgba(255,255,255,0.16)] group-hover:border-[rgba(255,255,255,0.34)] group-hover:text-[#FFFFFF]"
                      }`}
                    >
                      {isOpen ? "−" : "+"}
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${faq.id}`}
                      initial={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: 0, opacity: 0 }
                      }
                      animate={
                        prefersReducedMotion
                          ? { opacity: 1 }
                          : { height: "auto", opacity: 1 }
                      }
                      exit={
                        prefersReducedMotion
                          ? { opacity: 0 }
                          : { height: 0, opacity: 0 }
                      }
                      transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="bg-[#000000]/45 border-t border-[rgba(255,255,255,0.10)] px-4 sm:px-6 py-4 sm:py-5">
                        <p className="sm:pl-10 font-sans text-[14px] sm:text-[15px] leading-[1.6] text-[#F4F3EF]/82 max-w-[58ch]">
                          {faq.answer}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Slim Metallic Direct-Inquiry Strip */}
        <div
          className="mt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 metallic-black-surface border border-[rgba(255,255,255,0.18)] px-5 sm:px-6 py-4 sm:py-5 rounded-none"
          style={{
            boxShadow:
              "0 18px 38px rgba(0, 0, 0, 0.52), inset 0 1px 0 rgba(255, 255, 255, 0.2)",
          }}
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-1.5 sm:gap-4">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216] whitespace-nowrap">
              DIRECT LINE
            </span>
            <p className="font-sans text-[14px] sm:text-[15px] text-[#F4F3EF]/85">
              Need an architecture evaluation or custom engagement scope?
            </p>
          </div>
          <Link
            href="/#contact"
            className="w-full sm:w-auto min-h-[40px] inline-flex items-center justify-center gap-1.5 px-5 py-2.5 metallic-red-surface hover:brightness-110 text-[#FFFFFF] border border-[rgba(255,255,255,0.2)] font-mono text-[11px] font-bold uppercase tracking-[0.08em] rounded-none transition-all whitespace-nowrap text-center"
            style={{
              boxShadow:
                "0 8px 18px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.24)",
            }}
          >
            <span>TRANSMIT INQUIRY</span>
            <DirectionalArrow direction="right" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
