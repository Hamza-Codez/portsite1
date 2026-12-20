import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

export default function NotFound() {
  return (
    <div className="min-h-[75vh] flex items-center justify-center py-20 bg-[#0A0A0B] text-[#FFFFFF] rounded-none">
      <Container className="max-w-xl">
        <div className="border border-[rgba(244,243,239,0.14)] bg-[#121316] p-8 sm:p-12 text-[#FFFFFF] rounded-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-4 mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
              STATUS 404 · NOT FOUND
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
              UNRESOLVED ROUTE
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.035em] text-[#FFFFFF] mb-4">
            Page Not Found.
          </h1>

          <p className="font-sans text-[15px] leading-[1.55] text-[#FFFFFF] mb-8">
            The requested page address does not exist in the verified engineering
            archive. It may have been relocated, restructured, or retired.
          </p>

          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              href="/"
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
            >
              <span>RETURN HOME</span>
              <DirectionalArrow direction="right" />
            </Link>
            <Link
              href="/projects"
              className="px-6 py-3 border border-[rgba(244,243,239,0.22)] hover:border-[#E63216] hover:bg-[#E63216] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
            >
              PROJECTS ARCHIVE
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
