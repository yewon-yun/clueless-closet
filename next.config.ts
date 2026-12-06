import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;