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
  tagline: 'Good friends. Good fellowship.',
  description:
    'Ottawa Oasis is a Grand Haven, Michigan pond of the Ancient and Honorable Order of Turtles, built on friendship, fellowship, a raised glass, and a clean mind.',
  locale: 'en_US',
  language: 'en-US',
  locality: 'Grand Haven',
  region: 'MI',
  ogImageAlt:
    'Ottawa Oasis: a line-art turtle in a seal beside the words "Good friends. Good fellowship."',
  cloudflareAnalyticsScript:
    'https://static.cloudflareinsights.com/beacon.min.js',
  colors: {
    paper: '#faf7ee',
    ink: '#244b3b',
  },
} as const;

export const links = {
  facebook: 'https://www.facebook.com/ottawa.oasis.pond/',
  inauguralMeeting:
    'https://www.facebook.com/ghmasons/posts/pfbid02cCNH8f2vdRAgGTU1YAtqmisAADhHWHduDuNMjGox9Z5HrZR8hu94Ls947RuoPPfUl',
  wildlifeCenter: 'https://www.westmichiganwildlife.org/',
  order: 'https://turtleclub.us/',
  pondListing: 'https://turtleclub.us/ponds/entry/22841',
  masonicCenter: 'https://ghmasons.com/',
  author: 'https://skate.dev/',
  lodge: 'https://ghmasons.com/',
  lodgeFacebook: 'https://www.facebook.com/ghmasons',
} as const;

export const authorName = 'Christopher Hernandez';
