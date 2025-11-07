import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const nextConfig: NextConfig = {
  // Use the app folder as the root for Turbopack to avoid parent lockfile confusion
  turbopack: {
    root: __dirname
  },
  // Silence cross-origin warnings in dev preview
  allowedDevOrigins: ["http://localhost:3000", "http://127.0.0.1:3000"]
};

const withNextIntl = createNextIntlPlugin();
export default withNextIntl(nextConfig);
