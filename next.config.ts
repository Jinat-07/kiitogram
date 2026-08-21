import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
    serverActions: {
      bodySizeLimit: "10mb", // ফাইল আপলোডের লিমিট বাড়িয়ে 10MB করা হলো
    },
  },
};

export default nextConfig;