import type { NextConfig } from 'next';

// Static export: Netlify serves out/ as plain files and runs no functions.
// Response headers (the production script policy) are generated into
// out/_headers by src/app/%5Fheaders/route.ts.
const nextConfig: NextConfig = {
  output: 'export',
  images: { unoptimized: true },
};

export default nextConfig;
