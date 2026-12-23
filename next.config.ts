import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    return [
      {
        source: "/skills",
        destination: "/#capabilities",
        permanent: true,
      },
      {
        source: "/process",
        destination: "/#journey",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/credentials",
        destination: "/#credentials",
        permanent: true,
      },
      {
        source: "/education",
        destination: "/#journey",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/",
        permanent: true,
      },
      {
        source: "/writing",
        destination: "/projects",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
