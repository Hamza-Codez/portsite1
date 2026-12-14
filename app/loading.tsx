import { Container } from "@/components/Container";

export default function Loading() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center py-20 bg-[#0A0A0B] text-[#F4F3EF] rounded-none">
      <Container className="max-w-xl">
        <div className="border border-[rgba(244,243,239,0.14)] bg-[#121316] p-8 sm:p-10 rounded-none">
          {/* Telemetry Header */}
          <div className="flex items-center justify-between border-b border-[rgba(244,243,239,0.14)] pb-4 mb-6">
            <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#E63216]">
              BUFFER // INITIALIZING
            </span>
            <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
              LOADING ROUTE
            </span>
          </div>

          {/* Skeleton Slices */}
          <div className="space-y-4">
            <div className="h-6 w-3/4 bg-[rgba(244,243,239,0.08)] animate-pulse rounded-none" />
            <div className="h-4 w-full bg-[rgba(244,243,239,0.04)] animate-pulse rounded-none" />
            <div className="h-4 w-5/6 bg-[rgba(244,243,239,0.04)] animate-pulse rounded-none" />

            <div className="pt-4 grid grid-cols-3 gap-3">
              <div className="h-16 bg-[rgba(244,243,239,0.04)] animate-pulse border border-[rgba(244,243,239,0.14)] rounded-none" />
              <div className="h-16 bg-[rgba(244,243,239,0.04)] animate-pulse border border-[rgba(244,243,239,0.14)] rounded-none" />
              <div className="h-16 bg-[rgba(244,243,239,0.04)] animate-pulse border border-[rgba(244,243,239,0.14)] rounded-none" />
            </div>
          </div>

          {/* Telemetry Footer */}
          <div className="mt-6 pt-4 border-t border-[rgba(244,243,239,0.14)] flex items-center justify-between font-mono text-[11px] text-[#FFFFFF]">
            <span>LOC // UTC+5</span>
            <span className="text-[#F4F3EF]">PIPELINE READY</span>
          </div>
        </div>
      </Container>
    </div>
  );
}
