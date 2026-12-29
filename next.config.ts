import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.186.178", "192.168.*.*", "10.*.*.*"],
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
