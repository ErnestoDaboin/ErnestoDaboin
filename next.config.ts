import type { NextConfig } from "next";

const isProd = process.env.NODE_ENV === "production";

const nextConfig: NextConfig = {
  output: "export",
  allowedDevOrigins: [""],
  basePath: isProd ? "/ErnestoDaboin" : "",
  assetPrefix: isProd ? "/ErnestoDaboin/" : undefined,
  images: {
    unoptimized: true,
  },
  trailingSlash: true,
};

export default nextConfig;
