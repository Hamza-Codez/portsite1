import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Muhammad Hamza Ahmad — Full-Stack Engineer & AI Systems Architect",
    short_name: "Hamza Ahmad",
    description:
      "Production-grade AI agentic workflows, scalable full-stack platforms, and architectural case studies by Muhammad Hamza Ahmad.",
    start_url: "/",
    display: "standalone",
    background_color: "#0A0A0B",
    theme_color: "#0A0A0B",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/apple-icon",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
