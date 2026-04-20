import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "properties.waterway-eg.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
