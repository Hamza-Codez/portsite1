import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Credentials } from "@/components/sections/Credentials";

export const metadata: Metadata = {
  title: "About & Engineering Foundations | Muhammad Hamza Ahmad",
  description:
    "Biographical narrative, Triad engineering philosophy, pre-medical empirical roots, computer science education, and credentials of Hamza Ahmad.",
  openGraph: {
    title: "About & Foundations | Hamza Ahmad",
    description:
      "Biographical narrative, Triad engineering philosophy, pre-medical empirical roots, computer science education, and credentials of Hamza Ahmad.",
    url: "https://hamzaahmad.dev/about",
  },
};

export default function AboutPage() {
  return (
    <div className="w-full bg-[#0A0A0B] text-[#F4F3EF]">
      {/* Architectural Dossier Header */}
      <section className="w-full bg-[#0A0A0B] text-[#F4F3EF] pt-24 sm:pt-28 lg:pt-32 pb-12 border-b border-[rgba(244,243,239,0.14)] rounded-none">
        <Container className="max-w-7xl">
          <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-3 mb-8">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              01 / DOSSIER
            </span>
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
              MUHAMMAD HAMZA AHMAD
            </span>
          </div>

          <div className="max-w-3xl">
            <h1 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] leading-[0.94] text-[clamp(2.5rem,6vw,5.25rem)] text-[#F4F3EF]">
              Architecture &amp; Foundations.
            </h1>

            <p className="mt-4 font-sans text-[15px] sm:text-base leading-[1.55] text-[#FFFFFF] max-w-[42ch]">
              A synthesis of empirical biological reasoning, distributed systems
              engineering, and deliberate full-stack craftsmanship.
            </p>
          </div>

          {/* Flat 0px Section Anchor Bar */}
          <div className="mt-8 border-t border-b border-[rgba(244,243,239,0.14)] py-3 flex flex-wrap items-center gap-6">
            <a
              href="#about"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#E63216] transition-colors"
            >
              01 Philosophy ↓
            </a>
            <a
              href="#education"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#E63216] transition-colors"
            >
              02 Education ↓
            </a>
            <a
              href="#credentials"
              className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#F4F3EF] hover:text-[#E63216] transition-colors"
            >
              03 Credentials ↓
            </a>
          </div>
        </Container>
      </section>

      <About />
      <Education />
      <Credentials />

      {/* Flat Closing Inquiry Bar */}
      <section className="w-full bg-[#0A0A0B] text-[#F4F3EF] py-16 sm:py-20 border-t border-[rgba(244,243,239,0.14)] rounded-none">
        <Container className="max-w-7xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              04 / NEXT STEP
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] text-2xl sm:text-4xl text-[#F4F3EF]">
              Initiate an Engineering Conversation.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="px-5 py-3 bg-[#E63216] hover:bg-[#c82910] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none"
            >
              Contact →
            </Link>
            <Link
              href="/projects"
              className="px-5 py-3 border border-[rgba(244,243,239,0.14)] hover:border-[#F4F3EF] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none"
            >
              Project Archive →
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
