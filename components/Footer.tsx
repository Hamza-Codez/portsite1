"use client";

import { usePathname } from "next/navigation";
import { profile, socials } from "@/lib/profile";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const PRIMARY_LINKS = socials.filter(
  (item) => item.icon === "github" || item.icon === "linkedin" || item.icon === "mail"
);

function FooterSocialIcon({ type }: { type: string }) {
  if (type === "github") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="w-3.5 h-3.5 shrink-0"
      >
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    );
  }
  if (type === "linkedin") {
    return (
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="square"
        strokeLinejoin="miter"
        className="w-3.5 h-3.5 shrink-0"
      >
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="square"
      strokeLinejoin="miter"
      className="w-3.5 h-3.5 shrink-0"
    >
      <rect x="2" y="4" width="20" height="16" />
      <path d="M2 6l10 7 10-7" />
    </svg>
  );
}

export function Footer() {
  const pathname = usePathname();

  // On the Home page, Scene VII (Connect.tsx) serves as the closing colophon
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="mt-auto relative z-10 bg-[#0A0A0B] border-t border-[rgba(244,243,239,0.14)] text-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3.5 sm:gap-4">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
          {profile.fullName} · {new Date().getFullYear()}
        </p>

        <div className="flex flex-wrap items-center gap-5 sm:gap-6">
          {PRIMARY_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.icon === "mail" ? undefined : "_blank"}
              rel={item.icon === "mail" ? undefined : "noreferrer"}
              className="group min-h-[36px] inline-flex items-center gap-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors"
            >
              <FooterSocialIcon type={item.icon} />
              <span>{item.name}</span>
              <DirectionalArrow
                direction="up-right"
                className="w-3.5 h-3.5 text-[#E63216] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
