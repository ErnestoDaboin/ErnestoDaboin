import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  basePath: "/ErnestoDaboin",
  assetPrefix: "/ErnestoDaboin/",
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
