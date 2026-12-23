import { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";
import { SITE_URL } from "@/lib/site";
import {
  getCaseStudyBySlug,
  getAllCaseStudySlugs,
  getAdjacentCaseStudies,
} from "@/lib/case-studies";
import { CaseStudyHeader } from "@/components/projects/CaseStudyHeader";
import { CaseStudyArchitectureStage } from "@/components/projects/3d-stages/CaseStudyArchitectureStage";
import { CaseStudySection } from "@/components/projects/CaseStudySection";
import { ArchitectureDiagram } from "@/components/projects/ArchitectureDiagram";
import { AdjacentProjectRail } from "@/components/projects/AdjacentProjectRail";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  const slugs = getAllCaseStudySlugs();
  return slugs.map((slug) => ({
    slug,
  }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    return {
      title: "Exhibit Not Found | Muhammad Hamza Ahmad",
    };
  }

  const ogImage = `/api/og?title=${encodeURIComponent(
    study.title
  )}&track=${encodeURIComponent(`${study.category.toUpperCase()} · ${study.year}`)}`;

  return {
    title: `${study.title} — Architectural Case Study`,
    description: study.tagline,
    alternates: {
      canonical: `/projects/${study.slug}`,
    },
    openGraph: {
      title: `${study.title} — Architectural Case Study | Hamza Ahmad`,
      description: study.tagline,
      url: `${SITE_URL}/projects/${study.slug}`,
      type: "article",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${study.title} — Architectural Case Study`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: [ogImage],
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const adjacent = getAdjacentCaseStudies(study.slug);

  const caseStudyJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${SITE_URL}/projects/${study.slug}#app`,
        name: study.title,
        description: study.tagline,
        applicationCategory: study.category,
        operatingSystem: "Web",
        url: study.evidence.liveUrl ?? `${SITE_URL}/projects/${study.slug}`,
        codeRepository: study.evidence.sourceUrl,
        author: { "@id": `${SITE_URL}/#person` },
        keywords: study.techStack.join(", "),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: SITE_URL,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Projects",
            item: `${SITE_URL}/projects`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: study.title,
            item: `${SITE_URL}/projects/${study.slug}`,
          },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#FFFFFF] pb-20 rounded-none">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(caseStudyJsonLd) }}
      />
      {/* Full-Bleed Dual-Fume Exhibit Header */}
      <CaseStudyHeader study={study} />

      <Container className="max-w-5xl">
        {/* 3D System Architecture Stage */}
        <CaseStudyArchitectureStage study={study} />

        {/* 01 — The Brief */}
        <CaseStudySection
          id="brief"
          index="01"
          title={study.brief.title}
          latinSubtitle="Problem & Context"
          summary={study.brief.summary}
        >
          <ul className="space-y-3">
            {study.brief.details.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-[15px] leading-[1.55] text-[#FFFFFF]"
              >
                <span className="font-mono text-[11px] text-[#E63216] select-none mt-1">
                  —
                </span>
                <span className="text-[#FFFFFF]">{d}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* 02 — The Objective */}
        <CaseStudySection
          id="objective"
          index="02"
          title={study.objective.title}
          latinSubtitle="Goals & Requirements"
          summary={study.objective.summary}
        >
          <ul className="space-y-3">
            {study.objective.details.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-[15px] leading-[1.55] text-[#FFFFFF]"
              >
                <span className="font-mono text-[11px] text-[#E63216] select-none mt-1">
                  —
                </span>
                <span className="text-[#FFFFFF]">{d}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* 03 — The Architecture */}
        <CaseStudySection
          id="architecture"
          index="03"
          title={study.architecture.title}
          latinSubtitle="System Architecture"
          summary={study.architecture.summary}
        >
          <ArchitectureDiagram
            nodes={study.architecture.diagramNodes}
            dataFlowDescription={study.architecture.dataFlowDescription}
          />

          <div className="mt-8">
            <ul className="space-y-3">
              {study.architecture.details.map((d, i) => (
                <li
                  key={i}
                  className="flex items-start gap-3 font-sans text-[15px] leading-[1.55] text-[#FFFFFF]"
                >
                  <span className="font-mono text-[11px] text-[#E63216] select-none mt-1">
                    —
                  </span>
                  <span className="text-[#FFFFFF]">{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </CaseStudySection>

        {/* 04 — The Craft */}
        <CaseStudySection
          id="craft"
          index="04"
          title={study.craft.title}
          latinSubtitle="Stack & Implementation"
          summary={study.craft.summary}
        >
          {/* Plain Inline Tech Stack (Rule 4: Zero Pill Clouds) */}
          <div className="mb-6 border-b border-[rgba(244,243,239,0.14)] pb-4">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] block mb-2">
              VERIFIED STACK
            </span>
            <p className="font-mono text-[12px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
              {study.techStack.join(" · ")}
            </p>
          </div>

          <ul className="space-y-3">
            {study.craft.details.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-[15px] leading-[1.55] text-[#FFFFFF]"
              >
                <span className="font-mono text-[11px] text-[#E63216] select-none mt-1">
                  —
                </span>
                <span className="text-[#FFFFFF]">{d}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* 05 — The Challenge */}
        <CaseStudySection
          id="challenge"
          index="05"
          title={study.challenge.title}
          latinSubtitle="Engineering Trade-offs"
          summary={study.challenge.summary}
        >
          <div className="border border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] p-5 sm:p-6 rounded-none">
            <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              ENGINEERING HURDLE
            </p>
            <p className="mt-2 font-[family-name:var(--font-space-grotesk)] text-lg font-bold uppercase tracking-[-0.02em] text-[#FFFFFF]">
              {study.challenge.hurdle}
            </p>

            <div className="mt-5 border-t border-[rgba(244,243,239,0.14)] pt-4">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] mb-2">
                ALTERNATIVES EVALUATED
              </p>
              <ul className="space-y-1.5">
                {study.challenge.alternativesConsidered.map((alt, i) => (
                  <li
                    key={i}
                    className="font-sans text-[14px] leading-[1.5] text-[#FFFFFF]"
                  >
                    · {alt}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 border border-[rgba(244,243,239,0.14)] bg-[#121316] p-4 sm:p-5 rounded-none">
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                ADOPTED RESOLUTION
              </p>
              <p className="mt-1 font-sans text-[15px] leading-[1.55] text-[#FFFFFF]">
                {study.challenge.adoptedSolution}
              </p>
            </div>
          </div>
        </CaseStudySection>

        {/* 06 — The Result */}
        <CaseStudySection
          id="result"
          index="06"
          title={study.result.title}
          latinSubtitle="Production Outcomes"
          summary={study.result.summary}
        >
          <ul className="space-y-3">
            {study.result.details.map((d, i) => (
              <li
                key={i}
                className="flex items-start gap-3 font-sans text-[15px] leading-[1.55] text-[#FFFFFF]"
              >
                <span className="font-mono text-[11px] text-[#E63216] select-none mt-1">
                  —
                </span>
                <span className="text-[#FFFFFF]">{d}</span>
              </li>
            ))}
          </ul>
        </CaseStudySection>

        {/* 07 — The Evidence */}
        <CaseStudySection
          id="evidence"
          index="07"
          title="The Evidence"
          latinSubtitle="Deployment & Source Code"
        >
          <div className="flex flex-col gap-6">
            {study.evidence.previewImage && (
              <div className="relative aspect-[16/10] w-full overflow-hidden border border-[rgba(244,243,239,0.14)] rounded-none">
                <Image
                  src={study.evidence.previewImage}
                  alt={`${study.title} preview screenshot`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-cover object-top"
                />
              </div>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              {study.evidence.liveUrl && (
                <a
                  href={study.evidence.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
                >
                  <span>LAUNCH LIVE DEPLOYMENT</span>
                  <DirectionalArrow direction="up-right" />
                </a>
              )}

              <a
                href={study.evidence.sourceUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-6 py-3 border border-[rgba(244,243,239,0.22)] hover:border-[#E63216] hover:bg-[#E63216] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
              >
                <span>INSPECT SOURCE GITHUB</span>
                <DirectionalArrow direction="up-right" />
              </a>
            </div>

            {study.evidence.verificationNotes && (
              <p className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
                VERIFICATION · {study.evidence.verificationNotes}
              </p>
            )}
          </div>
        </CaseStudySection>

        {/* Adjacent Project Traversal Rail */}
        <AdjacentProjectRail
          previousStudy={adjacent.previous}
          nextStudy={adjacent.next}
          currentSlug={study.slug}
        />
      </Container>
    </div>
  );
}
