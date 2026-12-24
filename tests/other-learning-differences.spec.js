// @ts-check
// The "Other learning differences" hub and its three topic pages.
const { test, expect } = require('@playwright/test');
const pages = require('./pages');

const topics = [
  ['dysgraphia.html', 'Dysgraphia'],
  ['speech-language.html', 'Speech and language disorders'],
  ['processing-speed.html', 'Slow processing speed'],
];

test('every page with the main nav links to Other Differences', async ({ page }) => {
  for (const file of pages) {
    await page.goto(`/${file}`);
    const nav = page.locator('nav.topnav');
    if (!(await nav.count())) continue; // the simulations themselves have no nav
    await expect(nav.getByRole('link', { name: 'Other Differences' }), file)
      .toHaveAttribute('href', 'other-learning-differences.html');
  }
});

test('the hub links to each topic page with descriptive link text', async ({ page }) => {
  await page.goto('/other-learning-differences.html');
  await expect(page.locator('nav.topnav a[aria-current="page"]')).toHaveText('Other differences');
  // Each topic tile is one link, named after its topic, as on the home page.
  await expect(page.locator('main .tile a')).toHaveCount(topics.length);
  for (const [file, name] of topics) {
    const link = page.locator('main .tile').getByRole('link', { name, exact: true });
    await expect(link).toHaveAttribute('href', file);
    const res = await page.request.get(`/${file}`);
    expect(res.status(), file).toBe(200);
  }
  await expect(page.getByText(/click here/i)).toHaveCount(0);
});

for (const [file] of topics) {
  test(`${file}: every Myth/Fact card is answered from cited facts, with both myths and facts in the deck`, async ({ page }) => {
    await page.goto(`/${file}`);
    const cards = page.locator('.deck .flip');
    expect(await cards.count()).toBeGreaterThan(0);
    const answers = await cards.evaluateAll((els) => els.map((e) => e.getAttribute('data-answer')));
    expect(new Set(answers)).toEqual(new Set(['myth', 'fact']));
    for (const card of await cards.all()) {
      expect(await card.locator('.face.back > p').textContent(), 'explanation cites a source').toMatch(/\[\d+[a-z]?\]/);
    }
  });
}

test('the DLD pictures match the ASHA figures and have text alternatives', async ({ page }) => {
  await page.goto('/speech-language.html');
  const young = page.getByRole('img', { name: /aged 4 to 6/ });
  const ten = page.getByRole('img', { name: /aged 10/ });
  await expect(young.locator('.sq.on')).toHaveCount(8);
  await expect(ten.locator('.sq.on')).toHaveCount(6);
  await expect(young.locator('.sq')).toHaveCount(100);
  await expect(page.locator('figure.hundreds')).toContainText('7.58% to 8.5%');
  await expect(page.locator('figure.hundreds')).toContainText('6.4%');
});

test('the home page links to every topic with descriptive link text', async ({ page }) => {
  await page.goto('/index.html');
  const main = page.locator('main');
  // Each topic tile is one link, named after its topic.
  const tiles = [
    ['adhd.html', 'ADHD'],
    ['dyslexia.html', 'Dyslexia'],
    ['dyscalculia.html', 'Dyscalculia'],
    ['dysgraphia.html', 'Dysgraphia'],
    ['speech-language.html', 'Speech and language disorders'],
    ['processing-speed.html', 'Slow processing speed'],
  ];
  await expect(main.locator('.tile h3 a')).toHaveCount(tiles.length);
  // Every tile states a fact, so every tile cites a source.
  await expect(main.locator('.tile:has(a.cite)')).toHaveCount(tiles.length);
  for (const [file, name] of tiles) {
    await expect(main.locator('.tile').getByRole('link', { name, exact: true })).toHaveAttribute('href', file);
  }
  // The simulations have their own page, so the home page only links to it.
  await expect(main.locator('.sim-feature')).toHaveCount(0);
  await expect(main.getByRole('link', { name: 'Try the simulation', exact: true })).toHaveAttribute('href', 'sim-dyslexia.html');
  await expect(main.getByRole('link', { name: 'Choose a learning difference', exact: true })).toHaveAttribute('href', '#topics');
  await expect(page.locator('nav.topnav').getByRole('link', { name: 'Simulations', exact: true })).toHaveAttribute('href', 'simulations.html');
  await expect(page.getByText(/click here/i)).toHaveCount(0);
});

for (const file of ['other-learning-differences.html', ...topics.map(([f]) => f)]) {
  test(`${file}: no sideways scroll on a 360px phone at 200% text size`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/${file}`);
    await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
    expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
  });
}

// Replaces "the logo never covers a nav link": no page has the old logo now, and
// the reflection card used to cover the menu on phones.
test('nothing covers the menu', async ({ page }) => {
  for (const file of ['simulations.html', 'real-voices.html', 'sim-adhd.html#reflection', 'sim-dyslexia.html#reflection', 'sim-dyscalculia.html#reflection']) {
    for (const width of [1440, 1024, 768, 390]) {
      await page.setViewportSize({ width, height: 800 });
      await page.goto(`/${file}`);
      await expect(page.locator('.site-logo')).toHaveCount(0);
      if (width === 390) await page.getByRole('button', { name: 'Menu' }).click();
      const { count, covered } = await page.evaluate(() => {
        const links = [...document.querySelectorAll('.topnav a')].filter((a) => a.checkVisibility());
        return {
          count: links.length,
          covered: links.filter((a) => {
            const r = a.getBoundingClientRect();
            return !a.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
          }).map((a) => a.textContent),
        };
      });
      expect(count, `${file} at ${width}px`).toBe(8);
      expect(covered, `${file} at ${width}px`).toEqual([]);
    }
  }
});
