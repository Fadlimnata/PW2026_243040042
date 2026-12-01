
import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  cacheComponents: false,
  turbopack: {
    root: path.resolve(__dirname),
  },
};

export default nextConfig;
