// @ts-check
// The answers on particular myth cards. The behavior every deck shares is in
// deck.spec.js.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

test.describe('Myth/Fact cards with a third answer and citations', () => {
  test('a visitor answers "It\'s complicated" on the ADHD overdiagnosis card with the keyboard', async ({ page }) => {
    await page.goto('/adhd.html');
    // It is the third card.
    for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Next card' }).click();
    const card = page.locator('.deck .flip:not([hidden])');
    await expect(card.locator('.statement')).toHaveText('ADHD is overdiagnosed');
    await expect(card.getByRole('group', { name: 'ADHD is overdiagnosed' })).toBeVisible();

    // Tab from Myth through Fact to the third answer, then press Enter.
    await card.getByRole('button', { name: 'Myth' }).focus();
    await page.keyboard.press('Tab');
    await page.keyboard.press('Tab');
    await expect(card.getByRole('button', { name: "It's complicated" })).toBeFocused();
    await page.keyboard.press('Enter');

    // Feedback is in words (not just color), and focus lands on the verdict.
    const verdict = card.locator('.verdict');
    await expect(verdict).toBeFocused();
    await expect(verdict).toHaveText('Correct!');
    await expect(card.locator('.picked p:not(.sizer)')).toHaveText("You chose: It's complicated.");
    await expect(verdict).toHaveAccessibleDescription(/^You chose: It's complicated\. A review of 334 studies/);

    // Citations in the explanation are real links to this page's Read more list.
    await expect(card.locator('.face.back a.cite')).toHaveCount(2);
    const best = card.getByRole('link', { name: 'Source 11b' });
    await expect(best).toHaveAttribute('href', '#source-11b');
    await expect(page.locator('#source-11b')).toContainText('newsGP');

    // Tab from the verdict reaches both citations.
    await page.keyboard.press('Tab');
    await expect(card.getByRole('link', { name: 'Source 11', exact: true })).toBeFocused();
    await page.keyboard.press('Tab');
    await expect(best).toBeFocused();

    const results = await new AxeBuilder({ page })
      .include('.deck')
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
      .analyze();
    expect(results.violations.map((v) => v.id)).toEqual([]);

    // Following a citation with Enter moves focus to that entry.
    await page.keyboard.press('Enter');
    await expect(page.locator('#source-11b')).toBeFocused();
  });

  test('a wrong answer on the overdiagnosis card names "It\'s complicated" as correct', async ({ page }) => {
    await page.goto('/adhd.html');
    // It is the third card.
    for (let i = 0; i < 2; i++) await page.getByRole('button', { name: 'Next card' }).click();
    const card = page.locator('.deck .flip:not([hidden])');
    await card.getByRole('button', { name: 'Myth' }).click();
    await expect(card.locator('.verdict')).toHaveText('Incorrect.');
    await expect(card.locator('.picked p:not(.sizer)')).toHaveText("You chose: Myth. The correct answer is: It's complicated.");
  });

  test('every card has all three buttons', async ({ page }) => {
    await page.goto('/adhd.html');
    const cards = page.locator('.deck .flip');
    const count = await cards.count();
    expect(count).toBeGreaterThan(0);
    for (let i = 0; i < count; i++) {
      await expect(cards.nth(i).locator('[data-choice]')).toHaveText(['Myth', 'Fact', "It's complicated"]);
    }
  });

  test('the card about dyslexia in Spanish is a Fact', async ({ page }) => {
    await page.goto('/dyslexia.html');
    const card = page.locator('.deck .flip', { hasText: 'In Spanish, dyslexia affects reading speed more often than accuracy' });
    await expect(card).toHaveCount(1);

    // Walk to the card with Next, then answer Fact.
    for (let i = await page.locator('.deck .flip').count(); i > 1 && (await card.getAttribute('hidden')) !== null; i--) {
      await page.getByRole('button', { name: 'Next card' }).click();
    }
    await card.getByRole('button', { name: 'Fact' }).click();
    await expect(card.locator('.verdict')).toHaveText('Correct!');
    await expect(card.locator('.picked p:not(.sizer)')).toHaveText('You chose: Fact.');
    await expect(card.getByRole('link', { name: 'Source 1b' })).toBeVisible();
  });
});
