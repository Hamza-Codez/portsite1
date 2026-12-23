import type { Metadata } from "next";
import dynamic from "next/dynamic";
import { ServicesBriefingRoom } from "@/components/services/ServicesBriefingRoom";
import { clientFAQs, scopeTiers } from "@/lib/services-pavilion";
import { SITE_URL } from "@/lib/site";
import { profile } from "@/lib/profile";

const ScopeEstimator = dynamic(() =>
  import("@/components/services/ScopeEstimator").then((m) => m.ScopeEstimator)
);
const EngagementStandards = dynamic(() =>
  import("@/components/services/EngagementStandards").then(
    (m) => m.EngagementStandards
  )
);
const ClientFAQAccordion = dynamic(() =>
  import("@/components/services/ClientFAQAccordion").then(
    (m) => m.ClientFAQAccordion
  )
);

export const metadata: Metadata = {
  title: "Engineering Services & Scope Estimator",
  description:
    "Production-grade AI agentic workflows, scalable full-stack platforms, design systems, and technical code audits by Muhammad Hamza Ahmad.",
  alternates: {
    canonical: "/services",
  },
  openGraph: {
    title: "Engineering Services & Scope Estimator | Hamza Ahmad",
    description:
      "Production-grade AI agentic workflows, scalable full-stack platforms, design systems, and technical code audits by Muhammad Hamza Ahmad.",
    url: `${SITE_URL}/services`,
    images: [
      {
        url: "/api/og?title=Engineering%20Services&track=AI%20SYSTEMS%20%C2%B7%20FULL-STACK",
        width: 1200,
        height: 630,
        alt: "Engineering Services — Hamza Ahmad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: [
      "/api/og?title=Engineering%20Services&track=AI%20SYSTEMS%20%C2%B7%20FULL-STACK",
    ],
  },
};

export default function ServicesPage() {
  const servicesJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/services#service`,
        name: `${profile.fullName} — Engineering Services`,
        url: `${SITE_URL}/services`,
        provider: { "@id": `${SITE_URL}/#person` },
        areaServed: "Worldwide",
        serviceType: [
          "AI Systems & Agentic Engineering",
          "Full-Stack Platform Engineering",
          "UI/UX Design Systems & Motion Engineering",
          "Technical Strategy & Architecture Code Audits",
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Engineering Engagement Tiers",
          itemListElement: scopeTiers.map((tier) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: tier.name,
              description: `${tier.tagline} Typical delivery window: ${tier.baseTimeline}. Ideal for: ${tier.idealFor}`,
            },
          })),
        },
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/services#faq`,
        mainEntity: clientFAQs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="bg-[#0A0A0B] text-[#FFFFFF] min-h-screen rounded-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />

      {/* 01. Pure-White 3D Projector & Slides Briefing Deck */}
      <ServicesBriefingRoom />

      {/* 02. Interactive Project Scope & Timeline Estimator */}
      <ScopeEstimator />

      {/* 03. Institutional Hygiene & Engagement Standards */}
      <EngagementStandards />

      {/* 04. Client Consultation FAQ Accordion */}
      <ClientFAQAccordion />
    </div>
  );
}
