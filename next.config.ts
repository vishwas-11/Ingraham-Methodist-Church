import type { NextConfig } from "next";

const STATIC_ASSET_CACHE = [
  {
    key: "Cache-Control",
    value: "public, max-age=2592000, stale-while-revalidate=86400",
  },
];

const nextConfig: NextConfig = {
  // Keep unoptimized: true so Vercel Hobby free-tier Image Optimization quota is never consumed;
  // static assets are pre-compressed to visually lossless WebP in public/ and served from Edge CDN.
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/images/:path*",
        headers: STATIC_ASSET_CACHE,
      },
      {
        source: "/events/:path*",
        headers: STATIC_ASSET_CACHE,
      },
      {
        source: "/new-hero/:path*",
        headers: STATIC_ASSET_CACHE,
      },
      {
        source: "/:asset(paper_background\\.webp|ingraham_logo_5\\.webp|Methodist_logo.*\\.png)",
        headers: STATIC_ASSET_CACHE,
      },
    ];
  },
};

export default nextConfig;
