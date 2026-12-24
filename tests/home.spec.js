// @ts-check
// The menu's link to the home page.
const { test, expect } = require('@playwright/test');

test('the first menu link on every page says Home', async ({ page }) => {
  for (const file of require('fs').readdirSync('.').filter((/** @type {string} */ f) => /^(?!reflection-).*\.html$/.test(f))) {
    await page.goto(`/${file}`);
    await expect(page.locator('.topnav a:not(.brand)').first(), file).toHaveText('Home');
  }
});
