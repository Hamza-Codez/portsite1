import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

export default function ProjectNotFound() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center pt-20 sm:pt-24 lg:pt-28 pb-20 bg-[#0A0A0B] text-[#FFFFFF]">
      <Container>
        <div className="mx-auto max-w-xl text-center border border-[rgba(244,243,239,0.14)] bg-[#121316] p-8 sm:p-12 rounded-none">
          <p className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216] mb-3">
            PROJECT REGISTRY · 404
          </p>

          <h1 className="font-[family-name:var(--font-space-grotesk)] text-3xl sm:text-4xl font-extrabold uppercase tracking-[-0.035em] text-[#FFFFFF] mb-4">
            Project Not Found
          </h1>

          <p className="font-sans text-[15px] leading-[1.55] text-[#FFFFFF] max-w-[42ch] mx-auto mb-8">
            The requested project does not exist in the verified engineering
            archive. It may have been relocated, renamed, or retired.
          </p>

          <div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E63216] hover:bg-[#FFFFFF] hover:text-[#0A0A0B] text-[#FFFFFF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors"
            >
              <DirectionalArrow direction="left" />
              <span>RETURN TO PROJECTS ARCHIVE</span>
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
