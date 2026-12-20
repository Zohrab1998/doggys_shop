import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // 95 is used for the homepage photo, so the animals' fur stays sharp.
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
      },
    ],
  },
};

export default nextConfig;
