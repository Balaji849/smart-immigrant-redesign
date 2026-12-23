import type { NextConfig } from "next";

const isDev = process.env.NODE_ENV === "development";

const nextConfig: NextConfig = {
  // Keep the live preview's assets intact when a static export runs.
  distDir: isDev ? ".next-dev" : ".next",
  output: isDev ? undefined : "export",
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
