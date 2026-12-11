import type { NextConfig } from "next";
import { oldLinks } from "./src/data/old-links";

const nextConfig: NextConfig = {
  redirects: async () => oldLinks,
  // Keeps test addresses (vercel.app, karalliyaddaone.tech) and the CMS out of Google.
  headers: async () => [
    // Basic browser protections on every page. No Content Security Policy yet: forms (EmailJS), maps, videos and
    // R2 images would each need allowing, so it waits until it can be tested page by page.
    {
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
      ],
    },
    {
      source: "/:path*",
      missing: [{ type: "host", value: "(www\\.)?letsfly\\.lk" }],
      headers: [{ key: "X-Robots-Tag", value: "noindex" }],
    },
  ],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "**.r2.dev",
        pathname: "/**",
      },
      {
        protocol: "https",
        hostname: "**.r2.cloudflarestorage.com",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
