import { CuratedProjectGallery } from "@/components/projects/CuratedProjectGallery";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects & Architectural Case Studies | Hamza Ahmad",
  description:
    "Curated exhibition of 10 verified software applications: autonomous AI agents, distributed systems, full-stack platforms, and academic software builds by Muhammad Hamza Ahmad.",
  openGraph: {
    title: "Projects & Architectural Case Studies | Hamza Ahmad",
    description:
      "Curated exhibition of 10 verified software applications: autonomous AI agents, distributed systems, full-stack platforms, and academic software builds by Muhammad Hamza Ahmad.",
    url: "https://hamzaahmad.dev/projects",
  },
};

export default function ProjectsPage() {
  return <CuratedProjectGallery />;
}
