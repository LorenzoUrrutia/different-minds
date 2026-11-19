// @ts-check
// The "Other learning differences" hub and its three topic pages.
const { test, expect } = require('@playwright/test');
const pages = require('./pages');

const topics = [
  ['dysgraphia.html', 'Learn about dysgraphia'],
  ['speech-language.html', 'Learn about speech and language disorders'],
  ['processing-speed.html', 'Learn about slow processing speed'],
];

test('every page with the main nav links to Other Learning Differences', async ({ page }) => {
  for (const file of pages) {
    await page.goto(`/${file}`);
    const nav = page.locator('nav.topnav');
    if (!(await nav.count())) continue; // the simulations themselves have no nav
    await expect(nav.getByRole('link', { name: 'Other Learning Differences' }), file)
      .toHaveAttribute('href', 'other-learning-differences.html');
  }
});

test('the hub links to each topic page with descriptive link text', async ({ page }) => {
  await page.goto('/other-learning-differences.html');
  await expect(page.locator('nav.topnav a[aria-current="page"]')).toHaveText('Other Learning Differences');
  for (const [file, name] of topics) {
    const link = page.getByRole('link', { name: new RegExp(name) });
    await expect(link).toHaveAttribute('href', file);
    const res = await page.request.get(`/${file}`);
    expect(res.status(), file).toBe(200);
  }
  await expect(page.getByText(/click here/i)).toHaveCount(0);
});

for (const [file] of topics) {
  test(`${file}: every Myth/Fact card is a myth answered from cited facts`, async ({ page }) => {
    await page.goto(`/${file}`);
    const cards = page.locator('.myth-fact-card');
    expect(await cards.count()).toBeGreaterThan(0);
    for (const expl of await cards.evaluateAll((cs) => cs.map((c) => c.getAttribute('data-explanation') || ''))) {
      expect(expl, 'explanation cites a source').toMatch(/\[\d+[a-z]?\]/);
    }
  });
}

test('the DLD picture has a text alternative and a key in words', async ({ page }) => {
  await page.goto('/speech-language.html');
  const grid = page.getByRole('img', { name: /100 squares/ });
  await expect(grid).toBeVisible();
  await expect(grid.locator('.dld-cell--typical')).toHaveCount(7);
  await expect(grid.locator('.dld-cell--upper')).toHaveCount(9);
  await expect(page.locator('.dld-figure figcaption')).toContainText('About 7 in every 100 students');
});

for (const file of ['other-learning-differences.html', ...topics.map(([f]) => f)]) {
  test(`${file}: no sideways scroll on a 360px phone at 200% text size`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/${file}`);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

test('the logo never covers a nav link', async ({ page }) => {
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 800 });
    await page.goto('/dysgraphia.html');
    const covered = await page.evaluate(() => {
      const logo = document.querySelector('.site-logo');
      if (!logo) return [];
      const L = logo.getBoundingClientRect();
      return [...document.querySelectorAll('.topnav a')].filter((a) => {
        const r = a.getBoundingClientRect();
        return r.left < L.right && r.right > L.left && r.top < L.bottom && r.bottom > L.top;
      }).map((a) => a.textContent);
    });
    expect(covered, `at ${width}px`).toEqual([]);
  }
});
