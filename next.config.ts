import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  distDir: ".next-build",
  allowedDevOrigins: ["gorilla.jevandy.duckdns.org"],
};

export default nextConfig;
