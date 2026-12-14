import type { Metadata } from "next";
import { WritingHub } from "@/components/WritingHub";

export const metadata: Metadata = {
  title: "Editorial & Technical Perspectives",
  description:
    "Architectural notes, agentic AI post-mortems, and engineering essays on building resilient, scalable software systems by Hamza Ahmad.",
  openGraph: {
    title: "Editorial & Technical Perspectives | Hamza Ahmad",
    description:
      "Architectural notes, agentic AI post-mortems, and engineering essays on building resilient, scalable software systems by Hamza Ahmad.",
    url: "https://hamzaahmad.dev/writing",
  },
};

export default function WritingPage() {
  return <WritingHub />;
}
