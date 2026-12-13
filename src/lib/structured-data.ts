import { authorName, links, siteConfig, siteUrl } from '@/lib/site';

const homeUrl = `${siteUrl}/`;
const organizationId = `${siteUrl}/#organization`;
const websiteId = `${siteUrl}/#website`;
const webpageId = `${siteUrl}/#webpage`;
const ogImageUrl = `${siteUrl}/opengraph-image`;

export const siteStructuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': organizationId,
      name: siteConfig.name,
      alternateName: ['Ottawa Oasis Pond', 'Ottawa Oasis Turtle Club'],
      description: siteConfig.description,
      url: homeUrl,
      logo: {
        '@type': 'ImageObject',
        url: `${siteUrl}/apple-icon`,
        width: 180,
        height: 180,
      },
      image: ogImageUrl,
      sameAs: [links.facebook],
      areaServed: {
        '@type': 'City',
        name: 'Grand Haven, Michigan',
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'Ancient and Honorable Order of Turtles',
        alternateName: 'International Association of Turtles',
        url: links.order,
      },
    },
    {
      '@type': 'WebSite',
      '@id': websiteId,
      name: siteConfig.name,
      url: homeUrl,
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      publisher: { '@id': organizationId },
    },
    {
      '@type': 'WebPage',
      '@id': webpageId,
      name: siteConfig.title,
      url: homeUrl,
      description: siteConfig.description,
      inLanguage: siteConfig.language,
      isPartOf: { '@id': websiteId },
      about: { '@id': organizationId },
      primaryImageOfPage: ogImageUrl,
      creator: { '@type': 'Person', name: authorName, url: links.author },
    },
  ],
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, '\\u003c');
}
