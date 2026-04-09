import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/Matvei",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
