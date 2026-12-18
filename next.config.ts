import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // "latest" always points at the current version - temporary (307),
      // never permanent, because which version is "latest" changes over time.
      { source: "/privacy/latest", destination: "/privacy/v2", permanent: false },
      { source: "/terms/latest", destination: "/terms/v1", permanent: false },
      { source: "/kvkk/latest", destination: "/kvkk/v1", permanent: false },
      // Short, stable link for the QR code on the landing page. The QR points here, so the
      // destination (e.g. a store picker once Android is live) can change without a new QR.
      { source: "/get", destination: "https://apps.apple.com/app/id6824304444", permanent: false },
    ];
  },
};

export default nextConfig;
