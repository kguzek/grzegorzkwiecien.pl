import type { NextConfig } from "next";

import { API_URL } from "@/constants";

const nextConfig: NextConfig = {
  reactCompiler: true,
  images: {
    remotePatterns: [new URL(`${API_URL}/assets/*`)],
  },
};

export default nextConfig;
