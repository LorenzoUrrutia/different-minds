// @ts-check
// The "Other learning differences" hub and its three topic pages.
const { test, expect } = require('@playwright/test');
const pages = require('./pages');

const topics = [
  ['dysgraphia.html', 'Learn about dysgraphia'],
  ['speech-language.html', 'Learn about speech and language disorders'],
  ['processing-speed.html', 'Learn about slow processing speed'],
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
  await expect(page.locator('nav.topnav a[aria-current="page"]')).toHaveText('Other Differences');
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
    const cards = page.locator('.deck .flip');
    expect(await cards.count()).toBeGreaterThan(0);
    for (const card of await cards.all()) {
      await expect(card.locator('.verdict')).toHaveText("It's a myth.");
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
  const cards = [
    ['adhd.html', 'Learn about ADHD'],
    ['dyslexia.html', 'Learn about dyslexia'],
    ['dyscalculia.html', 'Learn about dyscalculia'],
    ...topics,
    ['simulations.html', 'Try the simulations'],
  ];
  for (const [file, name] of cards) {
    await expect(page.locator(`.about-topic-card[href="${file}"]`)).toContainText(name);
  }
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

test('the logo never covers a nav link', async ({ page }) => {
  for (const width of [1440, 1024, 768, 390]) {
    await page.setViewportSize({ width, height: 800 });
    // A page that still has the old logo. Rebuilt pages don't; drop this test when none has it.
    await page.goto('/other-learning-differences.html');
    await expect(page.locator('.site-logo')).toBeVisible();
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
