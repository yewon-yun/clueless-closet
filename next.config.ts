import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    serverActions: {
      bodySizeLimit: "5mb",  /* fixed an error that would reject bigger pic sizes */
    },
  },
  compiler: {
    styledComponents: true,
  },
};

export default nextConfig;
