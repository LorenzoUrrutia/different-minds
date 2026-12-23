// @ts-check
// The reflection at the end of each simulation: its own address, its wording and its
// links, and the old reflection addresses.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const TOPICS = [
  { topic: 'adhd', name: 'ADHD', notStarted: '#question-text' },
  { topic: 'dyslexia', name: 'dyslexia', notStarted: '#plainStory' },
  { topic: 'dyscalculia', name: 'dyscalculia', notStarted: '#simTaskArea' },
];
const main = (page) => page.locator('#reflection');

for (const { topic, name, notStarted } of TOPICS) {
  const file = `sim-${topic}.html`;

  for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
    test(`${file}#reflection opens the reflection at the top, without starting anything (${size.width}px)`, async ({ page }) => {
      await page.setViewportSize(size);
      await page.goto(`/${file}#reflection`);
      await expect(page.locator('#reflection-h')).toBeVisible();
      await expect(page.locator('#reflection-h')).toBeFocused();
      expect(await page.evaluate(() => scrollY)).toBe(0);
      await expect(page.locator('h1')).toBeInViewport({ ratio: 1 });
      await expect(page.locator('#simWarning')).toHaveCount(0);
      await expect(page.locator('#screens')).toBeHidden();
      await expect(page.locator(notStarted)).toBeEmpty();
      if (topic === 'adhd') expect(await page.locator('#adhdAmbientAudio').evaluate((a) => /** @type {HTMLAudioElement} */ (a).paused)).toBe(true);
      // Esc has nothing to pause.
      await page.keyboard.press('Escape');
      await expect(page.locator('#simPauseMenu')).toBeHidden();
      const results = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
      expect(results.violations.map((v) => v.id)).toEqual([]);
    });
  }

  test(`${file}: the reflection says what it is, what it isn't, and where to go next`, async ({ page }) => {
    await page.goto(`/${file}#reflection`);
    await expect(main(page)).toContainText('is an approximation');
    for (const heading of [/^Reflection: what the simulation did$/, /^What it points to/, /^Something to imagine/, /^What the simulation can't show$/]) {
      await expect(main(page).getByRole('heading', { name: heading })).toBeVisible();
    }
    // One "imagine" paragraph, and it says what it isn't.
    const imagine = main(page).locator('p', { hasText: /\bimagine\b/i });
    await expect(imagine).toHaveCount(1);
    await expect(imagine).toContainText(new RegExp(`(isn't what|not) everyone with ${name} goes through`));
    await expect(main(page).getByRole('link', { name: 'Back to all simulations' })).toHaveAttribute('href', 'simulations.html');
    await expect(main(page).getByRole('link', { name: 'Go to the Real Voices page' })).toBeVisible();
    // Start again opens the start card, not the reflection.
    await main(page).getByRole('button', { name: 'Start the simulation again' }).click();
    await expect(page.locator('#simWarning')).toBeVisible();
    await expect(page).toHaveURL(new RegExp(`/${file.replace('.', '\\.')}$`));
  });

  test(`${file}: the footer link opens the reflection while the simulation is running, and Back returns to the start`, async ({ page }) => {
    await page.goto(`/${file}`);
    await page.locator('[data-start="standard"]').click();
    await expect(page.locator('main')).toHaveClass(/is-running/);
    await page.locator('.site-foot').getByRole('link', { name: `${name} reflection` }).click();
    await expect(page.locator('#reflection-h')).toBeFocused();
    await expect(page.locator('#screens')).toBeHidden();
    expect(await page.evaluate(() => scrollY)).toBe(0);
    await page.goBack();
    await expect(page.locator('#simWarning')).toBeVisible();
  });

  test(`${file}: the reflection can be read without JavaScript`, async ({ browser }) => {
    const ctx = await browser.newContext({ javaScriptEnabled: false });
    const page = await ctx.newPage();
    await page.goto(`/${file}`);
    await expect(page.locator('#reflection-h')).toBeVisible();
    await expect(page.locator('#sources-h')).toBeVisible();
    await expect(page.locator('#screens')).toBeHidden();
    await ctx.close();
  });

  for (const width of [360, 1280]) {
    test(`${file}#reflection at 200% text and ${width}px wide doesn't scroll sideways`, async ({ page }) => {
      await page.setViewportSize({ width, height: 740 });
      await page.goto(`/${file}#reflection`);
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    });
  }
}

// The wording Lorenzo decided on December 16, 2026.
test('ADHD reflection: decided wording and limits', async ({ page }) => {
  await page.goto('/sim-adhd.html#reflection');
  for (const text of ['often lasts into adulthood', 'often easily distracted', 'often forgetful in daily activities']) {
    await expect(main(page)).toContainText(text);
  }
  await expect(main(page)).not.toContainText(/whole li(fe|ves)|constantly|every day|newer tests|everyone with ADHD (has|does|struggles)/i);
  // "Lasts into adulthood" is credited to both sources.
  const adulthood = main(page).locator('li', { hasText: 'often lasts into adulthood' });
  for (const n of ['50', '55']) await expect(adulthood.locator(`a.cite[href="#source-${n}"]`).first()).toBeVisible();
});

test('dyscalculia reflection keeps dyscalculia and math anxiety apart', async ({ page }) => {
  await page.goto('/sim-dyscalculia.html#reflection');
  await expect(main(page)).toContainText('dyscalculia and math anxiety are two different things');
});

for (const { topic, name } of TOPICS.slice(0, 2)) {
  test(`the old address reflection-${topic}.html leads to the reflection`, async ({ page, browser }) => {
    await page.goto(`/reflection-${topic}.html`);
    await expect(page).toHaveURL(new RegExp(`/sim-${topic}\\.html#reflection$`));
    await expect(page.locator('#reflection-h')).toBeFocused();
    // The page itself, for a browser that doesn't follow it.
    const html = await (await page.request.get(`/reflection-${topic}.html`)).text();
    const still = await (await browser.newContext()).newPage();
    await still.setContent(html.replace(/<meta http-equiv="refresh"[^>]*>/, ''));
    await expect(still.getByRole('link', { name: `Go to the ${name} reflection` })).toHaveAttribute('href', `sim-${topic}.html#reflection`);
    await expect(still).toHaveTitle(/Different Minds/);
  });
}
