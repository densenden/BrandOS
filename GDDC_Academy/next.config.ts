import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  typedRoutes: true,
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "qiovdfmqkvosccohrsxa.supabase.co" },
      { protocol: "https", hostname: "*.b-cdn.net" },
      { protocol: "https", hostname: "academy.gddc-sh.de" },
      { protocol: "https", hostname: "bw-portal.gddc-sh.de" },
    ],
  },
  async rewrites() {
    return [
      { source: "/healthz", destination: "/api/health" },
    ];
  },
};

export default nextConfig;
