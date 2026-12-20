import type { Metadata } from "next";
import { PavilionHeader } from "@/components/services/PavilionHeader";
import { AISystemsPavilion } from "@/components/services/AISystemsPavilion";
import { FullStackPavilion } from "@/components/services/FullStackPavilion";
import { UIUXCraftPavilion } from "@/components/services/UIUXCraftPavilion";
import { CodeAuditPavilion } from "@/components/services/CodeAuditPavilion";
import { ScopeEstimator } from "@/components/services/ScopeEstimator";
import { EngagementStandards } from "@/components/services/EngagementStandards";
import { ClientFAQAccordion } from "@/components/services/ClientFAQAccordion";
import { domainPavilions } from "@/lib/services-pavilion";

export const metadata: Metadata = {
  title: "Crafted Engineering Services & Solutions Matrix | Hamza Ahmad",
  description:
  "Production-grade AI agentic workflows, scalable full-stack platforms, design systems, and technical code audits by Hamza Ahmad.",
  openGraph: {
    title: "Crafted Engineering Services & Solutions Matrix | Hamza Ahmad",
    description:
    "Production-grade AI agentic workflows, scalable full-stack platforms, design systems, and technical code audits by Hamza Ahmad.",
    url: "https://hamzaahmad.dev/services",
  },
};

export default function ServicesPage() {
  const aiPavilion =
    domainPavilions.find((p) => p.id === "ai-systems") || domainPavilions[0];
  const fullStackPavilion =
    domainPavilions.find((p) => p.id === "full-stack") || domainPavilions[1];
  const uiuxPavilion =
    domainPavilions.find((p) => p.id === "ui-ux") || domainPavilions[2];
  const auditPavilion =
    domainPavilions.find((p) => p.id === "consulting") || domainPavilions[3];

  return (
    <div className="bg-[#0A0A0B] text-[#FFFFFF] min-h-screen rounded-none">
      {/* 01. Executive Pavilion Dossier Header & Anchor Nav */}
      <PavilionHeader />

        {/* 02. Domain 01: AI Systems & Agentic Engineering */}
        <AISystemsPavilion pavilion={aiPavilion} />

        {/* 03. Domain 02: Scalable Full-Stack Architecture */}
        <FullStackPavilion pavilion={fullStackPavilion} />

        {/* 04. Domain 03: High-Craft UI/UX & Design Systems */}
        <UIUXCraftPavilion pavilion={uiuxPavilion} />

        {/* 05. Domain 04: Technical Strategy & Code Audits */}
        <CodeAuditPavilion pavilion={auditPavilion} />

        {/* 06. Interactive Project Scope & Timeline Estimator */}
        <ScopeEstimator />

        {/* 07. Institutional Hygiene & Engagement Standards */}
        <EngagementStandards />

        {/* 08. Client Consultation FAQ Accordion */}
        <ClientFAQAccordion />
      </div>
      );
}
