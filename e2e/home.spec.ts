import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

test('introduces the pond and links to public resources without listing contact details', async ({
  page,
}) => {
  const response = await page.goto('/');
  expect(response?.ok()).toBe(true);

  await expect(page).toHaveTitle(/Ottawa Oasis/);
  const main = page.getByRole('main');
  await expect(main.getByRole('heading', { level: 1 })).toBeVisible();
  await expect(
    main.getByRole('img', { name: /cheerful turtle/ })
  ).toBeVisible();
  await expect(main.getByText(/unofficial home base/)).toContainText(
    'Grand Haven Masonic Center'
  );
  await expect(
    main.getByRole('link', { name: 'Grand Haven Masonic Center' })
  ).toHaveAttribute('href', 'https://ghmasons.com/');
  await expect(
    main.getByRole('link', { name: "What's a Turtle?" })
  ).toHaveAttribute('href', 'https://turtleclub.us/');
  await expect(
    main.getByRole('link', { name: 'Follow the ripples' })
  ).toHaveAttribute('href', 'https://www.facebook.com/ottawa.oasis.pond/');
  await expect(
    page.getByRole('contentinfo').getByRole('link', {
      name: /Christopher Hernandez/,
    })
  ).toHaveAttribute('href', 'https://skate.dev/');
  await expect(
    page.locator('form, a[href^="mailto:"], a[href^="tel:"]')
  ).toHaveCount(0);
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
    page.getByRole('link', { name: 'Come out of your shell' })
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#the-pond$/);
  await expect(
    page.getByRole('heading', { name: 'Fellowship with a playful streak.' })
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
    /^https?:\/\/[^/]+\/?$/
  );
  expect(await meta('meta[property="og:type"]')).toBe('website');
  expect(await meta('meta[property="og:site_name"]')).toBe('Ottawa Oasis');
  expect(await meta('meta[property="og:url"]')).toMatch(/^https?:\/\//);
  expect(await meta('meta[property="og:image"]')).toMatch(
    /^https?:\/\/.+\/opengraph-image/
  );
  expect(await meta('meta[property="og:image:width"]')).toBe('1200');
  expect(await meta('meta[property="og:image:height"]')).toBe('630');
  expect(await meta('meta[property="og:image:alt"]')).toBeTruthy();
  expect(await meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  expect(await meta('meta[name="twitter:image"]')).toMatch(/\/opengraph-image/);
  // The default build has no real domain, so it must not be indexed.
  expect(await meta('meta[name="robots"]')).toContain('noindex');

  const jsonLd = JSON.parse(
    (await page.locator('script[type="application/ld+json"]').textContent()) ??
      ''
  );
  const types = jsonLd['@graph'].map(
    (node: { '@type': string }) => node['@type']
  );
  expect(types).toEqual(['Organization', 'WebSite', 'WebPage']);
  const [organization] = jsonLd['@graph'];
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
  expect(robotsText).toContain('Disallow: /');
  expect(robotsText).toMatch(/Sitemap: https?:\/\/.+\/sitemap\.xml/);

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBe(true);
  expect(await sitemap.text()).toMatch(/<loc>https?:\/\/[^<]+\/<\/loc>/);

  const manifest = await request.get('/manifest.webmanifest');
  expect(manifest.ok()).toBe(true);
  expect((await manifest.json()).name).toBe('Ottawa Oasis');

  for (const path of ['/opengraph-image', '/apple-icon']) {
    const image = await request.get(path);
    expect(image.ok(), path).toBe(true);
    expect(image.headers()['content-type']).toBe('image/png');
  }
});
