import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Required so the Docker build can copy a self-contained server
  // (see Dockerfile) instead of the full node_modules tree.
  output: "standalone",
  images: {
    // Behind NGINX Ingress + Cloudflare Tunnel, Next's default image
    // optimizer works fine since it re-fetches source images itself.
    remotePatterns: [],
    // Placeholder gallery/portfolio/team images ship as local SVGs; the
    // optimizer blocks SVG by default. Safe here since these are
    // trusted, generator-owned files, not user uploads.
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
