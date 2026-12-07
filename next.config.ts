import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Serve AVIF first (the old site shipped AVIF for the poster), WebP as fallback.
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    // The old static site used *.html URLs. Keep them working (and keep their
    // Google rankings) by permanently redirecting to the new clean routes.
    return [
      { source: "/index.html", destination: "/", permanent: true },
      { source: "/programs.html", destination: "/programs", permanent: true },
      { source: "/team.html", destination: "/team", permanent: true },
      { source: "/contact.html", destination: "/contact", permanent: true },
    ];
  },
};

export default nextConfig;
