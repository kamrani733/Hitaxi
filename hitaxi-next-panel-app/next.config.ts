import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: [
      "localhost:3000",
      "hitaxistorageaccount.blob.core.windows.net",
      "lh3.googleusercontent.com",
    ],
  },
};

export default nextConfig;
