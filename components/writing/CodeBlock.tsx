"use client";

import * as React from "react";

interface CodeBlockProps {
  language: string;
  filename: string;
  code: string;
}

export function CodeBlock({ language, filename, code }: CodeBlockProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard fallback
    }
  };

  return (
    <div className="my-8 max-w-full overflow-hidden border border-[rgba(244,243,239,0.14)] bg-[#121316] text-[#F4F3EF] rounded-none">
      {/* Code Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-[rgba(244,243,239,0.14)] bg-[#0A0A0B]">
        <div className="flex flex-wrap items-center gap-2 sm:gap-3 min-w-0">
          <span className="font-mono text-[11px] font-medium text-[#F4F3EF] break-all">
            {filename}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.08em] text-[#FFFFFF]">
            // {language}
          </span>
        </div>

        <button
          type="button"
          onClick={handleCopy}
          aria-label="Copy code snippet"
          className="min-h-[36px] px-3 py-1.5 bg-[#121316] hover:bg-[#E63216] text-[#F4F3EF] border border-[rgba(244,243,239,0.14)] font-mono text-[11px] font-medium uppercase tracking-[0.08em] rounded-none transition-colors cursor-pointer shrink-0"
        >
          {copied ? "COPIED" : "COPY"}
        </button>
      </div>

      {/* Code Body */}
      <pre className="max-w-full p-4 sm:p-5 overflow-x-auto font-mono text-[12px] sm:text-[13px] leading-[1.6] text-[#F4F3EF] bg-[#121316]">
        <code>{code}</code>
      </pre>
    </div>
  );
}
