// @ts-check
// The Myth/Fact flip-card quiz on topic pages not rebuilt yet, and the card
// answers on rebuilt pages (their shared deck behavior is in deck.spec.js).
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

for (const file of ['dyslexia.html', 'dyscalculia.html', 'dysgraphia.html', 'speech-language.html', 'processing-speed.html']) {
  test.describe(`Myth/Fact quiz on ${file}`, () => {
    test('works with the keyboard and a screen reader', async ({ page }) => {
      await page.goto(`/${file}`);
      const card = page.locator('.myth-fact-card.is-active');
      const myth = card.getByRole('button', { name: 'Myth' });
      const next = card.locator('.myth-fact-next');

      // Before answering only the front is reachable, and choices are described by the statement.
      // (The back face is hidden with backface-visibility, which Playwright can't see,
      // so check reachability: it is inert and Tab skips it.)
      expect(await next.evaluate((b) => !!b.closest('[inert]'))).toBe(true);
      await card.getByRole('button', { name: 'Fact' }).focus();
      await page.keyboard.press('Tab');
      await expect(next).not.toBeFocused();
      const statement = (await card.locator('.myth-fact-statement').textContent() || '').trim();
      await expect(myth).toHaveAccessibleDescription(statement);

      // Answer with the keyboard: focus moves to Next, which reads out the feedback in words.
      await myth.focus();
      await page.keyboard.press('Enter');
      await expect(next).toBeFocused();
      await expect(next).toHaveAccessibleDescription(/^(✓ )?(Correct|Incorrect)\b.+/);
      expect(await myth.evaluate((b) => !!b.closest('[inert]'))).toBe(true);

      const results = await new AxeBuilder({ page })
        .include('.myth-fact-grid')
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      expect(results.violations.map((v) => v.id)).toEqual([]);

      // Next: focus moves to the next card's first choice.
      await page.keyboard.press('Enter');
      const nextCard = page.locator('.myth-fact-card.is-active');
      await expect(nextCard.getByRole('button', { name: 'Myth' })).toBeFocused();
      await expect(nextCard.getByRole('button', { name: 'Myth' })).toBeVisible();
    });

    test('text is not clipped at 200% text size', async ({ page }) => {
      await page.goto(`/${file}`);
      await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
      const cards = page.locator('.myth-fact-card');
      const count = await cards.count();
      expect(count).toBeGreaterThan(0);
      for (let i = 0; i < count; i++) {
        // Show each card's front and back in turn and check nothing overflows.
        const overflow = await cards.nth(i).evaluate((card) => {
          card.classList.add('is-active');
          const faces = Array.from(card.querySelectorAll('.myth-fact-face'));
          const back = card.querySelector('.myth-fact-explanation');
          if (back) back.textContent = card.getAttribute('data-explanation');
          return faces.map((f) => f.scrollHeight - f.clientHeight);
        });
        for (const o of overflow) expect(o).toBeLessThanOrEqual(1);
      }
    });
  });
}

test.describe('Myth/Fact cards with a third answer and citations', () => {
  test('a visitor answers "It\'s complicated" on the ADHD overdiagnosis card with the keyboard', async ({ page }) => {
    await page.goto('/adhd.html');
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
    await expect(verdict).toHaveText("It's complicated.");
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
    const card = page.locator('.deck .flip:not([hidden])');
    await card.getByRole('button', { name: 'Myth' }).click();
    await expect(card.locator('.verdict')).toHaveText("It's complicated.");
    await expect(card.locator('.picked p:not(.sizer)')).toHaveText('You chose: Myth.');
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

  test('"Dyslexia only occurs in the English language" is a Myth', async ({ page }) => {
    await page.goto('/dyslexia.html');
    const card = page.locator('.myth-fact-card', { hasText: 'Dyslexia only occurs in the English language' });
    await expect(card).toHaveAttribute('data-correct', 'myth');

    // Walk to the card with Next, then answer Myth.
    while (!(await card.evaluate((c) => c.classList.contains('is-active')))) {
      const active = page.locator('.myth-fact-card.is-active');
      await active.getByRole('button', { name: 'Myth' }).click();
      await active.locator('.myth-fact-next').click();
    }
    await card.getByRole('button', { name: 'Myth' }).click();
    await expect(card.locator('.myth-fact-result')).toHaveText('✓ Correct: Myth.');
    await expect(card.getByRole('link', { name: 'Source 14' })).toBeVisible();
  });
});
