import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/skills",
        destination: "/#skills",
        permanent: true,
      },
      {
        source: "/process",
        destination: "/#process",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/#contact",
        permanent: true,
      },
      {
        source: "/credentials",
        destination: "/about#credentials",
        permanent: true,
      },
      {
        source: "/education",
        destination: "/about#education",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
