import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/features",
        destination: "/showcase",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
