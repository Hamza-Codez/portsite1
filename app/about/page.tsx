import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/Container";
import { AboutHeader } from "@/components/about/AboutHeader";
import { About } from "@/components/sections/About";
import { Education } from "@/components/sections/Education";
import { Credentials } from "@/components/sections/Credentials";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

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
      <AboutHeader />

      <About />
      <Education />
      <Credentials />

      {/* Flat Closing Inquiry Bar */}
      <section className="w-full bg-[#0A0A0B] text-[#F4F3EF] py-16 sm:py-20 border-t border-[rgba(244,243,239,0.14)] rounded-none">
        <Container className="max-w-7xl flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2">
            <span className="block font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              04 · NEXT STEP
            </span>
            <h2 className="font-[family-name:var(--font-space-grotesk)] font-extrabold uppercase tracking-[-0.035em] text-2xl sm:text-4xl text-[#F4F3EF]">
              Initiate an Engineering Conversation.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="inline-flex items-center gap-1.5 px-5 py-3 bg-[#E63216] hover:bg-[#c82910] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none"
            >
              <span>Contact</span>
              <DirectionalArrow direction="right" />
            </Link>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-5 py-3 border border-[rgba(244,243,239,0.14)] hover:border-[#F4F3EF] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] transition-colors rounded-none"
            >
              <span>Project Archive</span>
              <DirectionalArrow direction="right" />
            </Link>
          </div>
        </Container>
      </section>
    </div>
  );
}
