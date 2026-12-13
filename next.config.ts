import type { NextConfig } from 'next';
import { isIndexable, siteConfig, siteUrl } from './src/lib/site';

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  headers() {
    if (!isIndexable) return [];

    return [
      {
        source: '/:path*',
        has: [
          {
            type: 'host',
            value: new URL(siteUrl).hostname.replaceAll('.', '\\.'),
          },
        ],
        headers: [
          {
            key: 'Content-Security-Policy',
            // Keep Next.js inline bootstrapping and block host-injected scripts outside its asset path.
            value: `script-src 'unsafe-inline' ${siteUrl}/_next/static/ ${siteConfig.cloudflareAnalyticsScript}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
