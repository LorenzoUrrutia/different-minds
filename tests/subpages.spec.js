// @ts-check
// The smaller pages that belong to a parent page. axe, citations and smoke tests
// cover them too, through tests/pages.js.
const { test, expect } = require('@playwright/test');

/** page, the parent section its back link goes to, and that link's text */
const subpages = [
  ['adhd-inattentive.html', 'adhd.html#types', 'Back to the ADHD page'],
  ['adhd-hyperactive-impulsive.html', 'adhd.html#types', 'Back to the ADHD page'],
  ['adhd-combined.html', 'adhd.html#types', 'Back to the ADHD page'],
  ['adhd-eval.html', 'adhd.html#diagnosis', 'Back to the ADHD page'],
  ['executive-function.html', 'adhd.html#what-is', 'Back to the ADHD page'],
  ['dyslexia-spectrum.html', 'dyslexia.html#types', 'Back to the dyslexia page'],
  ['dyslexia-eval.html', 'dyslexia.html#diagnosis', 'Back to the dyslexia page'],
  ['dyscalculia-symptoms.html', 'dyscalculia.html#symptoms', 'Back to the dyscalculia page'],
  ['dyscalculia-eval.html', 'dyscalculia.html#diagnosis', 'Back to the dyscalculia page'],
  ['other-learning-differences.html', 'index.html', 'Back to the home page'],
];

for (const [file, parent, name] of subpages) {
  test(`${file} and its parent page link to each other`, async ({ page }) => {
    const [parentFile, section] = parent.split('#');
    await page.goto(`/${file}`);
    await page.locator('main').getByRole('link', { name, exact: true }).click();
    await expect(page).toHaveURL(new RegExp(`/${parentFile}${section ? `#${section}` : ''}$`));
    if (section) await expect(page.locator(`#${section}`)).toBeInViewport();
    // The home page links to the hub from its menu; topic pages link from the section itself.
    const back = page.locator(section ? `#${section} a[href="${file}"]` : `nav.topnav a[href="${file}"]`);
    await back.first().click();
    await expect(page).toHaveURL(new RegExp(`/${file}$`));
  });

  test(`${file}: no sideways scroll on a 360px phone, at normal and 200% text size`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/${file}`);
    for (const size of ['100%', '200%']) {
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), size).toBeLessThanOrEqual(0);
    }
  });
}

test('the three ADHD type pages link to each other', async ({ page }) => {
  const types = subpages.slice(0, 3).map(([file]) => file);
  for (const file of types) {
    await page.goto(`/${file}`);
    for (const other of types.filter((f) => f !== file)) {
      await expect(page.locator(`main .types a[href="${other}"]`), `${file} to ${other}`).toBeVisible();
    }
  }
});
