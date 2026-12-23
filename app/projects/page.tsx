import type { Metadata } from "next";
import { CuratedProjectGallery } from "@/components/projects/CuratedProjectGallery";
import { CASE_STUDIES } from "@/lib/case-studies";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Projects & Architectural Case Studies",
  description:
    "Curated exhibition of 10 verified software applications: autonomous AI agents, distributed systems, full-stack platforms, and academic software builds by Muhammad Hamza Ahmad.",
  alternates: {
    canonical: "/projects",
  },
  openGraph: {
    title: "Projects & Architectural Case Studies | Hamza Ahmad",
    description:
      "Curated exhibition of 10 verified software applications: autonomous AI agents, distributed systems, full-stack platforms, and academic software builds by Muhammad Hamza Ahmad.",
    url: `${SITE_URL}/projects`,
    images: [
      {
        url: "/api/og?title=Selected%20Works&track=10%20VERIFIED%20SYSTEMS",
        width: 1200,
        height: 630,
        alt: "Selected Works — Hamza Ahmad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/api/og?title=Selected%20Works&track=10%20VERIFIED%20SYSTEMS"],
  },
};

export default function ProjectsPage() {
  const collectionJsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${SITE_URL}/projects#collection`,
    name: "Selected Works & Architectural Case Studies — Hamza Ahmad",
    url: `${SITE_URL}/projects`,
    description:
      "10 verified production software systems, AI agentic workflows, and full-stack builds engineered by Muhammad Hamza Ahmad.",
    mainEntity: {
      "@type": "ItemList",
      numberOfItems: CASE_STUDIES.length,
      itemListElement: CASE_STUDIES.map((study, index) => ({
        "@type": "ListItem",
        position: index + 1,
        url: `${SITE_URL}/projects/${study.slug}`,
        name: study.title,
        description: study.tagline,
      })),
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionJsonLd) }}
      />
      <CuratedProjectGallery />
    </>
  );
}
