import { isIndexable, siteConfig, siteUrl } from '@/lib/site';

// Builds Netlify's _headers file into the static export (%5F is a literal
// underscore in the route name).
export const dynamic = 'force-static';

export function GET() {
  const rules = [
    // Metadata images are exported without a file extension.
    ['/opengraph-image', 'Content-Type: image/png'],
    ['/apple-icon', 'Content-Type: image/png'],
    ['/manifest.webmanifest', 'Content-Type: application/manifest+json'],
  ];

  if (isIndexable) {
    rules.push([
      '/*',
      // Keep Next.js inline bootstrapping and block host-injected scripts
      // outside its asset path.
      `Content-Security-Policy: script-src 'unsafe-inline' ${siteUrl}/_next/static/ ${siteConfig.cloudflareAnalyticsScript}`,
    ]);
  }

  const body = rules
    .map(([path, header]) => `${path}\n  ${header}\n`)
    .join('\n');
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
}
