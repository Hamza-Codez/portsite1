import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    optimizePackageImports: [
      "framer-motion",
      "gsap",
      "three",
      "@react-three/drei",
    ],
  },
  async headers() {
    return [
      {
        source: "/assets/:path*",
        headers: [
          {
            key: "Cache-Control",
            value: "public, max-age=31536000, immutable",
          },
        ],
      },
    ];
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
