import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Space_Grotesk } from "next/font/google";
import { Providers } from "./providers";
import { CustomCursor } from "@/components/CustomCursor";
import { SmoothScroll } from "@/components/SmoothScroll";
import { Navigation } from "@/components/Navigation";
import { KeyboardSectionNavigation } from "@/components/KeyboardSectionNavigation";
import { Footer } from "@/components/Footer";
import { profile, socials } from "@/lib/profile";
import { DEFAULT_OG_IMAGE, SITE_URL } from "@/lib/site";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: "/",
  },
  title: {
    default: "Hamza Ahmad | Full-Stack Engineer & AI Systems Architect",
    template: "%s | Hamza Ahmad",
  },
  description:
    "Engineering leader, full-stack craftsman, and AI systems architect building resilient distributed web applications and intelligent agentic workflows.",
  keywords: [
    "Hamza Ahmad",
    "Full-Stack Engineer",
    "AI Systems Architect",
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Agentic Workflows",
    "UI/UX Design",
    "Precision Editorial",
  ],
  authors: [{ name: "Hamza Ahmad", url: SITE_URL }],
  creator: "Hamza Ahmad",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: SITE_URL,
    title: "Hamza Ahmad | Full-Stack Engineer & AI Systems Architect",
    description:
      "Engineering leader, full-stack craftsman, and AI systems architect building resilient distributed web applications and intelligent agentic workflows.",
    siteName: "Hamza Ahmad Portfolio",
    images: [
      {
        url: DEFAULT_OG_IMAGE,
        width: 1200,
        height: 630,
        alt: "Hamza Ahmad — Full-Stack Engineer & AI Systems Architect",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Hamza Ahmad | Full-Stack Engineer & AI Systems Architect",
    description:
      "Engineering leader, full-stack craftsman, and AI systems architect building resilient distributed web applications and intelligent agentic workflows.",
    creator: "@hamzaahmad",
    images: [DEFAULT_OG_IMAGE],
  },
  robots: {
    index: true,
    follow: true,
  },
};

/* Matches mobile browser chrome to the active theme. Zoom is intentionally left
   unrestricted — no maximumScale/userScalable. */
export const viewport: Viewport = {
  themeColor: "#09090b",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: profile.fullName,
        alternateName: profile.name,
        jobTitle: profile.title,
        url: SITE_URL,
        email: `mailto:${profile.email}`,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Faisalabad",
          addressCountry: "PK",
        },
        sameAs: socials
          .filter((s) => s.href.startsWith("https://"))
          .map((s) => s.href),
        knowsAbout: [
          "Next.js",
          "TypeScript",
          "React",
          "Distributed Systems",
          "Agentic AI Workflows",
          "PostgreSQL",
          "FastAPI",
        ],
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        name: "Hamza Ahmad Portfolio",
        url: SITE_URL,
        author: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };

  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} ${spaceGrotesk.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-zinc-950 text-zinc-100 transition-colors duration-300 flex flex-col font-sans selection:bg-zinc-800 selection:text-zinc-100 relative">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* Hardware-accelerated fixed ambient backdrop layer (Zero-repaint composite) */}
        <div
          aria-hidden="true"
          className="fixed inset-0 pointer-events-none -z-50 bg-[radial-gradient(circle_at_50%_0%,var(--surface-hover)_0%,transparent_50%)]"
        />
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] px-4 py-2 rounded-none bg-[#0A0A0B] text-[#FFFFFF] border border-[#E63216] font-mono text-[11px] font-medium uppercase tracking-[0.08em] focus:outline-none transition-colors"
        >
          Skip to main content &darr;
        </a>
        <Providers>
          <CustomCursor />
          <Navigation />
          <KeyboardSectionNavigation />
          <SmoothScroll>
            <main id="main-content" tabIndex={-1} className="flex-grow focus:outline-none">
              {children}
            </main>
          </SmoothScroll>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
