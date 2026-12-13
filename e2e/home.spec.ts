import AxeBuilder from '@axe-core/playwright';
import { expect, test, type Page } from '@playwright/test';

const expectedOrigin = new URL(
  process.env.NEXT_PUBLIC_SITE_URL?.trim() || 'https://example.com'
).origin;
const expectIndexable = expectedOrigin !== 'https://example.com';
const beaconUrl = 'https://static.cloudflareinsights.com/beacon.min.js';

function stubCloudflareBeacon(page: Page) {
  return page.route(beaconUrl, (route) =>
    route.fulfill({
      contentType: 'text/javascript',
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: '',
    })
  );
}

test('introduces the pond and links to public resources without listing contact details', async ({
  page,
}) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);

  await expect(page).toHaveTitle(/Ottawa Oasis/);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    main.getByRole('img', { name: /gather around a wooden table/ })
  ).toBeVisible();
  await expect(main.getByText(/unofficial home base/)).toContainText(
    'Grand Haven Masonic Center'
  );
  await expect(
    main.getByRole('link', { name: 'Grand Haven Masonic Center' })
  ).toHaveAttribute('href', 'https://ghmasons.com/');
  const pond = main.getByRole('region', { name: /Fellowship first/ });
  await expect(
    pond.getByRole('link', { name: 'Official pond listing' })
  ).toHaveAttribute('href', 'https://turtleclub.us/ponds/entry/22841');
  await expect(pond.getByText('(Turtle Club sign-in required).')).toBeVisible();
  await expect(
    main.getByRole('link', { name: 'About the Order', exact: true })
  ).toHaveAttribute('href', 'https://turtleclub.us/');
  await expect(
    main.getByRole('link', { name: 'Visit us on Facebook' })
  ).toHaveAttribute('href', 'https://www.facebook.com/ottawa.oasis.pond/');
  await expect(
    page.getByRole('contentinfo').getByRole('link', {
      name: /Christopher Hernandez/,
    })
  ).toHaveAttribute('href', 'https://skate.dev/');
  await expect(page.getByRole('contentinfo')).toContainText(
    `© ${new Date().getFullYear()} Christopher Hernandez`
  );
  await expect(
    page
      .getByRole('contentinfo')
      .getByRole('link', { name: /^Grand Haven #139 \(/ })
  ).toHaveAttribute('href', 'https://ghmasons.com/');
  await expect(
    page.getByRole('contentinfo').getByRole('link', {
      name: /Grand Haven #139 on Facebook/,
    })
  ).toHaveAttribute('href', 'https://www.facebook.com/ghmasons');
  await expect(
    page.locator('form, a[href^="mailto:"], a[href^="tel:"]')
  ).toHaveCount(0);
});

test('shows the local inaugural meeting images and fundraiser recap', async ({
  page,
}) => {
  await page.goto('/');
  const hero = page.getByRole('region', { name: /Good friends/ });
  const news = page.getByRole('region', { name: 'Keep up with the pond.' });
  const photo = hero.getByRole('img', { name: /gather around a wooden table/ });
  await photo.scrollIntoViewIfNeeded();
  await expect(photo).toHaveAttribute('src', '/inaugural-meeting.jpg');
  await expect(photo).toHaveJSProperty('naturalWidth', 1095);
  await expect(photo).toHaveAttribute('loading', 'eager');
  const photoBounds = await photo.boundingBox();
  const heroBounds = await hero.boundingBox();
  expect(photoBounds).not.toBeNull();
  expect(heroBounds).not.toBeNull();
  expect(photoBounds!.width).toBeGreaterThan(heroBounds!.width / 2);
  const flyer = news.getByRole('img', { name: /thank-you flyer/i });
  await flyer.scrollIntoViewIfNeeded();
  await expect(flyer).toHaveAttribute('src', '/inaugural-meeting-flyer.jpg');
  await expect(flyer).toHaveJSProperty('naturalWidth', 768);
  await expect(news).toContainText(
    'raised $150 for the West Michigan Wildlife Center'
  );
  await expect(
    hero.getByRole('link', { name: 'Read the recap on Facebook' })
  ).toHaveAttribute(
    'href',
    'https://www.facebook.com/ghmasons/posts/pfbid02cCNH8f2vdRAgGTU1YAtqmisAADhHWHduDuNMjGox9Z5HrZR8hu94Ls947RuoPPfUl'
  );
  await expect(
    news.getByRole('link', { name: 'West Michigan Wildlife Center' })
  ).toHaveAttribute('href', 'https://www.westmichiganwildlife.org/');
});

test('lets keyboard users skip to the main content and navigate to the pond', async ({
  page,
}) => {
  await page.goto('/');
  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Skip to content' })
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main-content$/);
  await expect(page.getByRole('main')).toBeFocused();

  await page.keyboard.press('Tab');
  await expect(
    page.getByRole('link', { name: 'Read the recap on Facebook' })
  ).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Meet the pond' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#the-pond$/);
  await expect(
    page.getByRole('heading', {
      name: 'Fellowship first. A round close behind.',
    })
  ).toBeInViewport();
});

test('fits the viewport without horizontal scrolling', async ({
  page,
  viewport,
}) => {
  await page.goto('/');
  const { scrollWidth, clientWidth } = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth,
    clientWidth: document.documentElement.clientWidth,
  }));
  expect(scrollWidth).toBe(clientWidth);
  expect(clientWidth).toBeLessThanOrEqual(viewport?.width ?? 0);
});

test('gives the turtle logo a small nod on keyboard focus unless reduced motion is requested', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'no-preference' });
  await page.goto('/');
  await page.keyboard.press('Tab');
  await page.keyboard.press('Tab');
  const brand = page.getByRole('banner').getByRole('link', {
    name: /Ottawa Oasis/,
  });
  const mark = brand.locator('svg');
  await expect(brand).toBeFocused();
  await expect(mark).not.toHaveCSS('transform', 'none');

  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect(brand).toBeFocused();
  await expect(mark).toHaveCSS('transform', 'none');
});

test('keeps decorative motion disabled when reduced motion is requested', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const photo = page.getByRole('img', {
    name: /gather around a wooden table/,
  });
  await expect(photo).toHaveCSS('animation-name', 'none');
  await expect(photo).toHaveCSS('transition-duration', '0s');
  const button = page.getByRole('link', { name: 'Meet the pond' });
  await button.hover();
  await expect(button).toHaveCSS('transform', 'none');
  await expect(button).toHaveCSS('transition-duration', '0s');
  await expect(page.locator('html')).toHaveCSS('scroll-behavior', 'auto');
});

test('passes automated accessibility checks', async ({ page }) => {
  await page.goto('/');
  const { violations } = await new AxeBuilder({ page }).analyze();
  expect(
    violations.map(({ id, help, nodes }) => ({
      id,
      help,
      targets: nodes.map(({ target }) => target),
    }))
  ).toEqual([]);
});

test('loads Cloudflare Web Analytics only in analytics-enabled builds', async ({
  page,
}) => {
  await stubCloudflareBeacon(page);
  await page.goto('/');

  const beacon = page.locator(
    `script[src="${beaconUrl}"], script[data-cf-beacon]`
  );
  const siteToken = process.env.CLOUDFLARE_WEB_ANALYTICS_SITE_TOKEN;
  await expect(beacon).toHaveCount(siteToken ? 1 : 0);
  if (siteToken) {
    await expect(beacon).toHaveAttribute('type', 'module');
    await expect(beacon).toHaveAttribute('src', beaconUrl);
    await expect(beacon).toHaveAttribute(
      'data-cf-beacon',
      JSON.stringify({ token: siteToken })
    );
  }
});

test('blocks the Netlify badge script without blocking site scripts on the production domain', async ({
  page,
  request,
}) => {
  const preview = await request.get('/');
  expect(preview.headers()['content-security-policy']).toBeUndefined();
  if (!expectIndexable) return;

  const homepage = await request.get('/', {
    headers: { host: new URL(expectedOrigin).hostname },
  });
  const badgePath = '/.netlify/scripts/hud?variant=public';
  await page.route(`${expectedOrigin}/**`, async (route) => {
    const { pathname } = new URL(route.request().url());
    if (pathname === '/') {
      await route.fulfill({
        response: homepage,
        body: `${await homepage.text()}<script src="${badgePath}"></script>`,
      });
    } else {
      await route.fulfill({ response: await request.get(pathname) });
    }
  });

  await stubCloudflareBeacon(page);

  await Promise.all([
    page.waitForEvent(
      'console',
      (message) =>
        message.type() === 'error' &&
        message.text().includes(badgePath) &&
        message.text().includes('Content Security Policy')
    ),
    page.waitForResponse(
      (response) =>
        response.url().startsWith(`${expectedOrigin}/_next/static/`) &&
        response.request().resourceType() === 'script' &&
        response.ok()
    ),
    process.env.CLOUDFLARE_WEB_ANALYTICS_SITE_TOKEN
      ? page.waitForResponse(beaconUrl)
      : undefined,
    page.goto(`${expectedOrigin}/`),
  ]);
});

test('publishes complete SEO, Open Graph, and JSON-LD metadata', async ({
  page,
}) => {
  await page.goto('/');
  const head = page.locator('head');
  const meta = (selector: string) =>
    head.locator(selector).first().getAttribute('content');

  await expect(page).toHaveTitle(
    'Ottawa Oasis | Turtle Club Pond in Grand Haven, Michigan'
  );
  expect(await meta('meta[name="description"]')).toMatch(
    /Grand Haven, Michigan pond of the Ancient and Honorable Order of Turtles/
  );
  await expect(head.locator('link[rel="canonical"]')).toHaveAttribute(
    'href',
    expectedOrigin
  );
  expect(await meta('meta[property="og:type"]')).toBe('website');
  expect(await meta('meta[property="og:site_name"]')).toBe('Ottawa Oasis');
  expect(await meta('meta[property="og:url"]')).toBe(expectedOrigin);
  expect(await meta('meta[property="og:image"]')).toContain(
    `${expectedOrigin}/opengraph-image`
  );
  expect(await meta('meta[property="og:image:width"]')).toBe('1200');
  expect(await meta('meta[property="og:image:height"]')).toBe('630');
  expect(await meta('meta[property="og:image:alt"]')).toBeTruthy();
  expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  expect(await meta('meta[name="twitter:image"]')).toContain(
    `${expectedOrigin}/opengraph-image`
  );
  expect(await meta('meta[name="robots"]')).toBe(
    expectIndexable ? 'index, follow' : 'noindex, nofollow'
  );

  const jsonLd = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      ''
  );
  const types = jsonLd['@graph'].map(
    (node: { '@type': string }) => node['@type']
  );
  expect(types).toEqual(['Organization', 'WebSite', 'WebPage']);
  const [organization] = jsonLd['@graph'];
  expect(organization.url).toBe(`${expectedOrigin}/`);
  expect(organization.sameAs).toContain(
    'https://www.facebook.com/ottawa.oasis.pond/'
  );
  expect(organization.parentOrganization.url).toBe('https://turtleclub.us/');
  expect(JSON.stringify(jsonLd)).not.toMatch(/telephone|email|streetAddress/);
});

test('serves crawler and social assets', async ({ request }) => {
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBe(true);
  const robotsText = await robots.text();
  expect(robotsText).toContain(expectIndexable ? 'Allow: /' : 'Disallow: /');
  expect(robotsText).not.toContain(
    expectIndexable ? 'Disallow: /' : 'Allow: /'
  );
  expect(robotsText).toContain(`Sitemap: ${expectedOrigin}/sitemap.xml`);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toContain(`<loc>${expectedOrigin}/</loc>`);

  const manifest = await request.get('/manifest.webmanifest');
  expect(manifest.ok()).toBe(true);
  expect((await manifest.json()).name).toBe('Ottawa Oasis');

  for (const path of ['/opengraph-image', '/apple-icon']) {
    const image = await request.get(path);
    expect(image.ok(), path).toBe(true);
    expect(image.headers()['content-type']).toBe('image/png');
  }
});
