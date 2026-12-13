const placeholderSiteUrl = 'https://example.com';

function resolveSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!configured) return placeholderSiteUrl;
  return new URL(configured).origin;
}

export const siteUrl = resolveSiteUrl();

// Keep placeholder builds out of search indexes until a real domain is set.
export const isIndexable = siteUrl !== placeholderSiteUrl;

export const siteConfig = {
  name: 'Ottawa Oasis',
  title: 'Ottawa Oasis | Turtle Club Pond in Grand Haven, Michigan',
  tagline: 'A little pond. A lot of personality.',
  description:
    'Ottawa Oasis is a lighthearted Grand Haven, Michigan pond of the Ancient and Honorable Order of Turtles. Good company, clean minds, and a little shell-raising.',
  locale: 'en_US',
  language: 'en-US',
  locality: 'Grand Haven',
  region: 'MI',
  ogImageAlt:
    'Ottawa Oasis: a cheerful line-art turtle beside the words "A little pond. A lot of personality."',
  colors: {
    paper: '#faf7ee',
    ink: '#244b3b',
  },
} as const;

export const links = {
  facebook: 'https://www.facebook.com/ottawa.oasis.pond/',
  order: 'https://turtleclub.us/',
  masonicCenter: 'https://ghmasons.com/',
  author: 'https://skate.dev/',
} as const;

export const authorName = 'Christopher Hernandez';
