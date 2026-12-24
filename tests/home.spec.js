// @ts-check
// The home page hero: a sentence in the dyslexia simulation's symbols, and a button that says what it says.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const ANSWER = 'It says “Stop at the top.”';

test('Show me reveals the sentence by keyboard, and hides it again', async ({ page }) => {
  await page.goto('/index.html');
  await expect(page.locator('h1')).toHaveText('Can you read this?');
  await expect(page.getByText(ANSWER)).toBeHidden();
  await page.locator('.topnav a').last().focus();
  await page.keyboard.press('Tab');
  const show = page.locator('.reveal summary');
  await expect(show).toBeFocused();
  await expect(show).toHaveText('Show me');
  expect(await show.evaluate((e) => getComputedStyle(e).outlineStyle)).toBe('solid');
  await page.keyboard.press('Enter');
  await expect(page.getByText(ANSWER)).toBeVisible();
  await expect(show).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Try the simulation' })).toBeFocused();
  await show.press('Space');
  await expect(page.getByText(ANSWER)).toBeHidden();
});

test('the hero works without JavaScript', async ({ browser }) => {
  const ctx = await browser.newContext({ javaScriptEnabled: false });
  const page = await ctx.newPage();
  await page.goto('/index.html');
  await expect(page.locator('.hero-code .sym')).toHaveCount(9);
  await page.locator('.reveal summary').click();
  await expect(page.getByText(ANSWER)).toBeVisible();
  await ctx.close();
});

test('a screen reader gets the sounds, not the words, and the page says the symbols are made up', async ({ page }) => {
  await page.goto('/index.html');
  const line = page.locator('.hero-code');
  for (const name of ['sounds: s, t, o, p', 'sounds: a, t', 'sounds: t, o, p']) {
    await expect(line.getByRole('img', { name, exact: true })).toBeVisible();
  }
  expect((await line.innerText()).trim()).toBe('the');
  await expect(page.locator('.hero--home')).toContainText("The symbols are made up. They don't show what people with dyslexia see.");
});

test("the hero uses the simulation's own symbols", async ({ page }) => {
  await page.goto('/sim-dyslexia.html');
  const expected = await page.evaluate(() => {
    const box = document.createElement('div');
    box.innerHTML = eval('symbolsFor')([...'stopattop']);
    return [...box.querySelectorAll('svg')].map((s) => s.innerHTML);
  });
  await page.goto('/index.html');
  expect(await page.locator('.hero-code .sym').evaluateAll((els) => els.map((e) => e.innerHTML))).toEqual(expected);
});

for (const width of [360, 1280]) {
  for (const size of ['100%', '200%']) {
    test(`home at ${width}px and ${size} text: no sideways scroll, symbols in view, axe passes with the answer open`, async ({ page }) => {
      await page.setViewportSize({ width, height: 740 });
      await page.goto('/index.html');
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      await page.locator('.reveal summary').click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
      const right = await page.locator('.hero-code .sym').evaluateAll((els) => Math.max(...els.map((e) => e.getBoundingClientRect().right)));
      expect(right).toBeLessThanOrEqual(width);
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => v.id)).toEqual([]);
    });
  }
}

test('the first menu link on every page says Home', async ({ page }) => {
  for (const file of require('fs').readdirSync('.').filter((/** @type {string} */ f) => /^(?!reflection-).*\.html$/.test(f))) {
    await page.goto(`/${file}`);
    await expect(page.locator('.topnav a:not(.brand)').first(), file).toHaveText('Home');
  }
});
