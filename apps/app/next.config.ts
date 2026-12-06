import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@tzolkin/ui"],
  /* The dev badge sits on top of the phone tab bar. */
  devIndicators: false,
};

export default nextConfig;
