"use client";

import * as React from "react";
import Link from "next/link";
import { Container } from "@/components/Container";
import { DirectionalArrow } from "@/components/ui/DirectionalArrow";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  React.useEffect(() => {
    console.error("Runtime pipeline error:", error);
  }, [error]);

  return (
    <div className="min-h-[75vh] flex items-center justify-center py-20 bg-[#0A0A0B] text-[#F4F3EF] rounded-none">
      <Container className="max-w-xl">
        <div className="border border-[rgba(244,243,239,0.14)] bg-[#121316] p-8 sm:p-12 text-[#F4F3EF] rounded-none">
          {/* Header Bar */}
          <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-4 mb-6">
            <span className="font-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[#E63216]">
              EXCEPTION · STATUS 500
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
              RUNTIME FAULT
            </span>
          </div>

          <h1 className="font-[family-name:var(--font-space-grotesk)] text-2xl sm:text-3xl font-extrabold uppercase tracking-[-0.035em] text-[#F4F3EF] mb-4">
            Application Exception Encountered.
          </h1>

          <p className="font-sans text-[15px] leading-[1.55] text-[#FFFFFF] mb-6">
            An unhandled runtime exception occurred while processing this route.
            The error has been captured for telemetry evaluation.
          </p>

          {error.digest && (
            <div className="mb-6 p-3 bg-[#0A0A0B] border border-[rgba(244,243,239,0.14)] font-mono text-[11px] text-[#FFFFFF] rounded-none">
              DIGEST · {error.digest}
            </div>
          )}

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={() => reset()}
              className="inline-flex items-center justify-center gap-1.5 px-6 py-3 bg-[#E63216] hover:bg-[#F4F3EF] hover:text-[#0A0A0B] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer"
            >
              <span>RELOAD RUNTIME</span>
              <DirectionalArrow direction="right" />
            </button>
            <Link
              href="/"
              className="px-6 py-3 border border-[rgba(244,243,239,0.22)] hover:border-[#E63216] hover:bg-[#E63216] text-[#F4F3EF] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors text-center"
            >
              RETURN HOME
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
