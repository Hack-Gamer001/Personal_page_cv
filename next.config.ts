import type { NextConfig } from 'next';

/**
 * Next.js configuration with performance and security optimizations
 */
const nextConfig: NextConfig = {
  // Image optimization
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'prod.spline.design',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'raw.githubusercontent.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: '*.githubusercontent.com',
        pathname: '/**',
      },
    ],
    // Enable lazy loading by default
    formats: ['image/avif', 'image/webp'],
  },

  // External packages that should be bundled
  serverExternalPackages: ['@splinetool/runtime'],

  // Security headers
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          // Prevent clickjacking
          {
            key: 'X-Frame-Options',
            value: 'DENY',
          },
          // XSS Protection
          {
            key: 'X-XSS-Protection',
            value: '1; mode=block',
          },
          // Prevent MIME sniffing
          {
            key: 'X-Content-Type-Options',
            value: 'nosniff',
          },
          // Referrer policy
          {
            key: 'Referrer-Policy',
            value: 'strict-origin-when-cross-origin',
          },
          // Permissions policy
          {
            key: 'Permissions-Policy',
            value: 'geolocation=(), microphone=(), camera=()',
          },
        ],
      },
    ];
  },

  // Redirect from /index to root
  async redirects() {
    return [
      {
        source: '/index.html',
        destination: '/',
        permanent: true,
      },
    ];
  },

  // Power build mode for production
  experimental: {
    // Enable optimizeCss for better CSS handling
    optimizeCss: true,
  },

  // Production source maps disabled for security
  productionBrowserSourceMaps: false,

  // Enable React Strict Mode in development
  reactStrictMode: true,
};

export default nextConfig;
