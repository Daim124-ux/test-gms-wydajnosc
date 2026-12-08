import type { NextConfig } from "next";
import createNextIntlPlugin from 'next-intl/plugin';

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts');

const nextConfig: NextConfig = {
  allowedDevOrigins: ['172.26.144.1'],
  experimental: {
    turbopackFileSystemCacheForDev: false,
    turbopackFileSystemCacheForBuild: false,
  },
  images: {
    formats: ['image/avif', 'image/webp'],
    qualities: [75, 95],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'placehold.co',
      },
      {
        protocol: 'https',
        hostname: 'gms-system.com',
      },
      {
        protocol: 'https',
        hostname: 'd1moyf5ccth9x8.cloudfront.net',
      },
    ],
  },
  async headers() {
    return [
      {
        // Pasuje do wszystkich plików w folderach z modelami
        source: '/assets/makieta_3d/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, OPTIONS' },
        ],
      },
      {
        source: '/apps/verge-model/:path*',
        headers: [
          { key: 'Access-Control-Allow-Origin', value: '*' },
          { key: 'Access-Control-Allow-Methods', value: 'GET, OPTIONS' },
        ],
      }
    ];
  },
  async rewrites() {
    return [
      {
        source: '/cdn-assets/:path*',
        destination: 'https://d1moyf5ccth9x8.cloudfront.net/:path*',
      },
    ];
  },
};

export default withNextIntl(nextConfig);
