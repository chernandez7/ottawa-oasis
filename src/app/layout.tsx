import type { Metadata, Viewport } from 'next';
import {
  authorName,
  isIndexable,
  links,
  siteConfig,
  siteUrl,
} from '@/lib/site';
import { serializeJsonLd, siteStructuredData } from '@/lib/structured-data';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  applicationName: siteConfig.name,
  authors: [{ name: authorName, url: links.author }],
  creator: authorName,
  keywords: [
    'Ottawa Oasis',
    'Turtle Club',
    'Ancient and Honorable Order of Turtles',
    'Turtle pond',
    'Grand Haven',
    'Grand Haven Michigan',
    'West Michigan fellowship',
  ],
  category: 'community',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: '/',
    siteName: siteConfig.name,
    title: siteConfig.title,
    description: siteConfig.description,
    locale: siteConfig.locale,
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.title,
    description: siteConfig.description,
  },
  robots: isIndexable
    ? {
        index: true,
        follow: true,
        googleBot: {
          index: true,
          follow: true,
          'max-image-preview': 'large',
          'max-snippet': -1,
          'max-video-preview': -1,
        },
      }
    : { index: false, follow: false },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: siteConfig.colors.ink,
  colorScheme: 'light',
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const analyticsSiteToken = process.env.CLOUDFLARE_WEB_ANALYTICS_SITE_TOKEN;

  return (
    <html lang="en" dir="ltr">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: serializeJsonLd(siteStructuredData),
          }}
        />
        {children}
        {analyticsSiteToken && (
          <script
            type="module"
            defer
            src={siteConfig.cloudflareAnalyticsScript}
            data-cf-beacon={JSON.stringify({ token: analyticsSiteToken })}
          />
        )}
      </body>
    </html>
  );
}
