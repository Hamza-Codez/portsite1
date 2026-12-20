"use client";

import { usePathname } from "next/navigation";
import { profile, socials } from "@/lib/profile";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

const PRIMARY_LINKS = socials.filter(
  (item) => item.icon === "github" || item.icon === "linkedin" || item.icon === "mail"
);

export function Footer() {
  const pathname = usePathname();

  // On the Home page, Scene VII (Connect.tsx) serves as the closing colophon
  if (pathname === "/") {
    return null;
  }

  return (
    <footer className="mt-auto relative z-10 bg-[#0A0A0B] border-t border-[rgba(244,243,239,0.14)] text-[#FFFFFF]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em]">
          {profile.fullName} · {new Date().getFullYear()}
        </p>

        <div className="flex flex-wrap items-center gap-6">
          {PRIMARY_LINKS.map((item) => (
            <a
              key={item.name}
              href={item.href}
              target={item.icon === "mail" ? undefined : "_blank"}
              rel={item.icon === "mail" ? undefined : "noreferrer"}
              className="inline-flex items-center gap-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#FFFFFF] hover:text-[#E63216] transition-colors"
            >
              <span>{item.name}</span>
              <DirectionalArrow direction="up-right" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
