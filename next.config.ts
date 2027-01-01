import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";

const withNextIntl = createNextIntlPlugin("./i18n/request.ts");

/**
 * Configuración de Next.js — portafolio de Wilbert Cárdenas.
 * Rediseño 2026-12: fuera Spline (dead code), fuera optimizeCss (critters no instalado).
 */
const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
  },

  // Security headers
  headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-XSS-Protection", value: "1; mode=block" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "geolocation=(), microphone=(), camera=()" },
        ],
      },
      // Cache bust for static assets - force fresh chunks on WhatsApp handle update
      {
        source: "/_next/static/:path*",
        headers: [
          { key: "Cache-Control", value: "public, max-age=0, must-revalidate" },
        ],
      },
    ];
  },

  redirects() {
    return [
      { source: "/index.html", destination: "/", permanent: true },
    ];
  },

  reactStrictMode: true,
  productionBrowserSourceMaps: false,
  // Force new build ID for cache bust
  generateBuildId: () => `build-${Date.now()}`,
};

export default withNextIntl(nextConfig);
