// next.config.ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Output: standalone is ideal for Docker/custom deployments
  // For Vercel, the default works perfectly — no extra config needed.

  // Strict mode for catching React issues early
  reactStrictMode: true,

  // Enable TypeScript and ESLint checks during builds
  typescript: {
    ignoreBuildErrors: false,
  },

  eslint: {
    ignoreDuringBuilds: false,
  },
};

export default nextConfig;
