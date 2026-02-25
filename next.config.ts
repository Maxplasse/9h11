import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/my-saas",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
