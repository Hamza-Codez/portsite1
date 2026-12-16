import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/Container";
import {
  articles,
  getArticleBySlug,
  getAdjacentArticles,
} from "@/lib/articles";
import { ArticleReadingProgress } from "@/components/writing/ArticleReadingProgress";
import { CodeBlock } from "@/components/writing/CodeBlock";
import { AdjacentArticleRail } from "@/components/writing/AdjacentArticleRail";
import type { Metadata } from "next";

export async function generateStaticParams() {
  return articles.map((article) => ({
    slug: article.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | Hamza Ahmad",
    };
  }

  return {
    title: `${article.title} | Hamza Ahmad`,
    description: article.summary,
    openGraph: {
      title: `${article.title} | Hamza Ahmad`,
      description: article.summary,
      type: "article",
      publishedTime: article.publishedAt,
      authors: ["Hamza Ahmad"],
      tags: article.tags,
      images: [
        {
          url: `/api/og?title=${encodeURIComponent(
            article.title
          )}&track=${encodeURIComponent(article.track)}`,
          width: 1200,
          height: 630,
          alt: article.title,
        },
      ],
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const { prev, next } = getAdjacentArticles(slug);

  return (
    <>
      <ArticleReadingProgress />

      <article className="pb-20 min-h-screen bg-[#0A0A0B] text-[#FFFFFF] rounded-none">
        {/* Full-Bleed Dual-Fume Article Header */}
        <header className="relative border-b border-[rgba(244,243,239,0.14)] pt-20 sm:pt-24 lg:pt-28 pb-10 mb-10 overflow-hidden">
          {/* Top-Right Vermilion Corner Fume */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 right-0 w-[340px] sm:w-[540px] h-[240px] sm:h-[360px] select-none z-0"
            style={{
              background:
                "radial-gradient(ellipse at top right, rgba(230, 50, 22, 0.38) 0%, rgba(230, 50, 22, 0.14) 40%, transparent 72%)",
            }}
          />

          {/* Bottom-Left Vermilion Corner Fume */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 w-[300px] sm:w-[460px] h-[180px] sm:h-[260px] select-none z-0"
            style={{
              background:
                "radial-gradient(ellipse at bottom left, rgba(230, 50, 22, 0.28) 0%, rgba(230, 50, 22, 0.09) 42%, transparent 72%)",
            }}
          />

          <Container className="max-w-3xl relative z-10">
            {/* Back Navigation Bar */}
            <div className="mb-8 flex flex-wrap items-center justify-between gap-2 border-b border-[rgba(244,243,239,0.14)] pb-3">
              <Link
                href="/writing"
                className="min-h-[36px] inline-flex items-center font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors"
              >
                ← ARCHIVE // WRITING
              </Link>
              <div className="flex items-center gap-2">
                <span
                  aria-hidden="true"
                  className="inline-flex items-center justify-center w-3.5 h-3.5 rounded-full border border-[rgba(244,243,239,0.24)] shrink-0"
                >
                  <span className="w-1 h-1 bg-[#E63216]" />
                </span>
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
                  {article.track}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] mb-4">
              <span>{article.publishedAt}</span>
              <span>·</span>
              <span>{article.readingTime}</span>
            </div>

            <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl md:text-4xl font-extrabold uppercase tracking-[-0.035em] leading-[1.02] text-[#FFFFFF] mb-4 break-words">
              {article.title}
            </h1>

            <p className="font-sans text-[16px] sm:text-[18px] text-[#FFFFFF] leading-[1.55] italic max-w-[58ch]">
              &ldquo;{article.subtitle}&rdquo;
            </p>

            {/* Tags (Plain Inline Middle-Dot String) */}
            <div className="mt-6 pt-4 border-t border-[rgba(244,243,239,0.14)]">
              <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] block mb-1">
                TOPIC DOMAINS
              </span>
              <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF]">
                {article.tags.join(" · ")}
              </p>
            </div>
          </Container>
        </header>

        <Container className="max-w-3xl">
          {/* Key Architectural Takeaways (Carbon Obsidian Plate + Grounded Fume) */}
          {article.takeaways && article.takeaways.length > 0 && (
            <div className="relative my-8 p-6 border border-[rgba(244,243,239,0.14)] bg-[#0A0A0B] rounded-none overflow-hidden">
              {/* Grounded Bottom-Right Vermilion Corner Fume */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 select-none z-0"
                style={{
                  background:
                    "radial-gradient(ellipse 260px 110px at 100% 100%, rgba(230, 50, 22, 0.45) 0%, rgba(230, 50, 22, 0.16) 40%, transparent 78%)",
                }}
              />

              {/* Pure-CSS Top-Right Registration Crosshair */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-3 right-3 w-3 h-3 select-none z-10 opacity-35"
              >
                <span className="absolute top-1/2 left-0 w-full h-px bg-[#FFFFFF] -translate-y-1/2" />
                <span className="absolute left-1/2 top-0 h-full w-px bg-[#FFFFFF] -translate-x-1/2" />
              </div>

              <div className="relative z-10">
                <div className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216] mb-3 pb-2 border-b border-[rgba(244,243,239,0.14)]">
                  KEY ARCHITECTURAL TAKEAWAYS
                </div>
                <ul className="space-y-2.5">
                  {article.takeaways.map((takeaway, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 font-sans text-[14px] sm:text-[15px] leading-[1.55] text-[#FFFFFF]"
                    >
                      <span className="text-[#E63216] font-mono text-[11px] select-none mt-1">
                        —
                      </span>
                      <span>{takeaway}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Article Callout Banner */}
          {article.callout && (
            <div className="my-8 p-5 border-l-2 border-l-[#E63216] border-y border-r border-[rgba(244,243,239,0.14)] bg-[#121316] rounded-none">
              <h4 className="font-mono text-[11px] text-[#E63216] font-bold uppercase tracking-[0.08em] mb-1.5">
                {article.callout.title}
              </h4>
              <p className="font-sans text-[14px] sm:text-[15px] text-[#FFFFFF] leading-[1.55]">
                {article.callout.text}
              </p>
            </div>
          )}

          {/* Code Snippet */}
          {article.codeSnippet && (
            <CodeBlock
              language={article.codeSnippet.language}
              filename={article.codeSnippet.filename}
              code={article.codeSnippet.code}
            />
          )}

          {/* Longform Technical Prose (Strict 58ch measure) */}
          <div className="space-y-6 font-sans text-[15px] sm:text-[16px] leading-[1.65] text-[#FFFFFF] max-w-[58ch] break-words my-8">
            {article.content.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>

          {/* GSAP Adjacent Essay Traversal Rail & Grounded-Fume Author Colophon */}
          <AdjacentArticleRail prev={prev} next={next} />
        </Container>
      </article>
    </>
  );
}
