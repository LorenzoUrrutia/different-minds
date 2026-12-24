// @ts-check
// The one-card-at-a-time Myth or fact deck (js/deck.js). Add each page here when
// it is rebuilt.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const rebuilt = ['adhd.html', 'dyslexia.html', 'dyscalculia.html', 'dysgraphia.html', 'speech-language.html', 'processing-speed.html'];

// The right answer to every card, in order. Change one only with Lorenzo's approval.
const ANSWERS = {
  'adhd.html': ['fact', 'myth', 'complicated', 'myth', 'fact'],
  'dyslexia.html': ['myth', 'fact', 'fact', 'myth', 'myth'],
  'dyscalculia.html': ['fact', 'myth', 'fact', 'myth', 'myth'],
  'dysgraphia.html': ['myth', 'myth', 'fact', 'myth', 'fact'],
  'speech-language.html': ['fact', 'fact', 'myth'],
  'processing-speed.html': ['myth', 'fact', 'myth'],
};

test('myths and facts are about even in every deck, so always guessing Myth does not work', () => {
  for (const [file, answers] of Object.entries(ANSWERS)) {
    const count = (/** @type {string} */ a) => answers.filter((x) => x === a).length;
    expect(Math.abs(count('myth') - count('fact')), file).toBeLessThanOrEqual(1);
  }
});

/** @param {import('@playwright/test').Page} page */
const shownCard = (page) => page.locator('.deck .flip:not([hidden])');

/** @param {import('@playwright/test').Page} page */
async function cardCount(page) {
  const count = await page.locator('.deck .flip').count();
  expect(count).toBeGreaterThan(0);
  return count;
}

// Does nothing on the last card, where Next is aria-disabled and click() would wait.
/** @param {import('@playwright/test').Page} page */
async function nextCard(page) {
  const next = page.locator('[data-step="1"]');
  if ((await next.getAttribute('aria-disabled')) !== 'true') await next.click();
}

for (const file of rebuilt) {
  test.describe(`Myth or fact deck on ${file}`, () => {
    test.beforeEach(async ({ page }) => { await page.goto(`/${file}`); });

    test('every card has all three buttons, and every explanation cites a source', async ({ page }) => {
      const cards = page.locator('.deck .flip');
      for (let i = 0, count = await cardCount(page); i < count; i++) {
        await expect(cards.nth(i).locator('[data-choice]')).toHaveText(['Myth', 'Fact', "It's complicated"]);
        expect(await cards.nth(i).locator('.face.back a.cite').count()).toBeGreaterThan(0);
      }
    });

    test('each choice group is named by its statement', async ({ page }) => {
      for (let i = 0, count = await cardCount(page); i < count; i++) {
        const statement = String(await shownCard(page).locator('.statement').textContent());
        await expect(shownCard(page).getByRole('group', { name: statement, exact: true })).toBeVisible();
        await nextCard(page);
      }
    });

    test('only the front of the shown card is reachable by keyboard', async ({ page }) => {
      await cardCount(page);
      const card = shownCard(page);
      await card.getByRole('button', { name: 'Myth' }).focus();
      for (const next of [
        card.getByRole('button', { name: 'Fact' }),
        card.getByRole('button', { name: "It's complicated" }),
        page.getByRole('button', { name: 'Previous card' }),
        page.getByRole('button', { name: 'Next card' }),
      ]) {
        await page.keyboard.press('Tab');
        await expect(next).toBeFocused();
      }
      await page.keyboard.press('Tab');
      expect(await page.evaluate(() => !!document.activeElement?.closest('.deck'))).toBe(false);
    });

    test('answering by keyboard moves focus to the verdict, described by the choice and the explanation', async ({ page }) => {
      for (let i = 0, count = await cardCount(page); i < count; i++) {
        const card = shownCard(page);
        const firstSentence = String(await card.locator('.face.back > p').textContent()).split('. ')[0];
        await card.getByRole('button', { name: 'Fact' }).focus();
        await page.keyboard.press('Enter');
        const verdict = card.locator('.verdict');
        await expect(verdict).toBeFocused();
        // The answered card's front can't be reached any more.
        await expect(card.locator('[data-choice]').first()).toBeHidden();
        const right = (await card.getAttribute('data-answer')) === 'fact';
        await expect(verdict).toHaveText(right ? 'Correct!' : 'Incorrect.');
        await expect(verdict).toHaveAccessibleDescription(right ? /^You chose: Fact\. (?!The correct answer)/ : /^You chose: Fact\. The correct answer is: (Myth|It's complicated)\. /);
        const description = await verdict.evaluate((v) =>
          (v.getAttribute('aria-describedby') || '').split(' ').map((id) => document.getElementById(id)?.textContent).join(' '));
        expect(description).toContain(firstSentence);
        await nextCard(page);
      }
    });

    test('every answer on every card says whether it was right, and Previous and Next announce it again', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.reload();
      const count = await cardCount(page);
      const names = { myth: 'Myth', fact: 'Fact', complicated: "It's complicated" };
      const status = page.locator('.deck [role="status"]');
      for (let i = 0; i < count; i++) {
        const card = shownCard(page);
        const statement = String(await card.locator('.statement').textContent());
        const answer = ANSWERS[file][i];
        for (const choice of Object.keys(names)) {
          await card.locator(`[data-choice="${choice}"]`).click();
          const verdict = choice === answer ? 'Correct!' : 'Incorrect.';
          const picked = `You chose: ${names[choice]}.${choice === answer ? '' : ` The correct answer is: ${names[answer]}.`}`;
          await expect(card.locator('.verdict'), `${statement}: ${choice}`).toHaveText(verdict);
          await expect(card.locator('.verdict')).toBeFocused();
          await expect(card.locator('.picked p:not(.sizer)')).toHaveText(picked);
          await expect(card.locator('.picked p:not(.sizer)')).toBeVisible();
          // Leave the answered card and come back to it.
          const away = i < count - 1 ? ['1', '-1'] : ['-1', '1'];
          await page.locator(`[data-step="${away[0]}"]`).click();
          await page.locator(`[data-step="${away[1]}"]`).click();
          await expect(status).toHaveText(`Card ${i + 1} of ${count}. ${statement}. ${verdict} ${picked}`);
          await card.locator('.again').click();
        }
        await nextCard(page);
      }
    });

    test('"Try this card again" returns to the front and focuses the first choice', async ({ page }) => {
      await cardCount(page);
      const card = shownCard(page);
      await card.getByRole('button', { name: 'Fact' }).click();
      await card.getByRole('button', { name: 'Try this card again' }).focus();
      await page.keyboard.press('Enter');
      await expect(card.getByRole('button', { name: 'Myth' })).toBeFocused();
      await expect(card.locator('.face.back')).toBeHidden();
    });

    test('Previous and Next stop at the ends, keep focus and announce the card', async ({ page }) => {
      const count = await cardCount(page);
      const prev = page.getByRole('button', { name: 'Previous card' });
      const next = page.getByRole('button', { name: 'Next card' });
      const counter = page.locator('.deck-count');
      const status = page.locator('.deck [role="status"]');
      await expect(prev).toHaveAttribute('aria-disabled', 'true');
      await expect(next).not.toHaveAttribute('aria-disabled', 'true');

      /** @param {number} n */
      const onCard = async (n) => {
        const statement = await shownCard(page).locator('.statement').textContent();
        await expect(counter).toHaveText(`Card ${n} of ${count}`);
        await expect(status).toHaveText(`Card ${n} of ${count}. ${statement}`);
      };

      await next.focus();
      for (let n = 2; n <= count; n++) {
        await page.keyboard.press('Enter');
        await expect(next).toBeFocused();
        await onCard(n);
      }
      await expect(next).toHaveAttribute('aria-disabled', 'true');
      await page.keyboard.press('Enter');
      await onCard(count);

      await prev.focus();
      for (let n = count - 1; n >= 1; n--) {
        await page.keyboard.press('Enter');
        await expect(prev).toBeFocused();
        await onCard(n);
      }
      await expect(prev).toHaveAttribute('aria-disabled', 'true');
      await page.keyboard.press('Enter');
      await onCard(1);
    });

    test('the card turns, except when the visitor asks for reduced motion', async ({ page }) => {
      await cardCount(page);
      // Read the card in the same task as the click, before any turn can finish.
      const answer = () => shownCard(page).evaluate((card) => {
        /** @type {HTMLButtonElement} */ (card.querySelector('[data-choice]')).click();
        return {
          turning: card.classList.contains('is-turning'),
          answered: /** @type {HTMLElement} */ (card.querySelector('.front')).hidden,
          transition: getComputedStyle(/** @type {Element} */ (card.querySelector('.flip-inner'))).transitionDuration,
        };
      });
      expect(await answer()).toMatchObject({ turning: true, answered: false });

      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.reload();
      expect(await answer()).toEqual({ turning: false, answered: true, transition: '0s' });
    });

    test('the deck keeps one height when answering and between cards', async ({ page }) => {
      const height = () => page.locator('.deck .stack').evaluate((el) => el.getBoundingClientRect().height);
      const start = await height();
      for (let i = 0, count = await cardCount(page); i < count; i++) {
        await shownCard(page).getByRole('button', { name: "It's complicated" }).click();
        await expect(shownCard(page).locator('.verdict')).toBeFocused();
        expect(await height()).toBeCloseTo(start, 0);
        await nextCard(page);
        expect(await height()).toBeCloseTo(start, 0);
      }
    });

    for (const width of [1280, 360]) {
      test(`at 200% text and ${width}px wide, no card is clipped and nothing scrolls sideways`, async ({ page }) => {
        await page.setViewportSize({ width, height: 740 });
        await page.evaluate(() => { document.documentElement.style.fontSize = '200%'; });
        for (let i = 0, count = await cardCount(page); i < count; i++) {
          // The longest answer, so the line under the verdict is as long as it gets.
          await shownCard(page).getByRole('button', { name: "It's complicated" }).click();
          await expect(shownCard(page).locator('.verdict')).toBeFocused();
          const overflow = await shownCard(page).locator('.face').evaluateAll((faces) =>
            faces.flatMap((f) => [f.scrollHeight - f.clientHeight, f.scrollWidth - f.clientWidth]));
          for (const o of overflow) expect(o).toBeLessThanOrEqual(1);
          expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
          await nextCard(page);
        }
      });
    }

    test('axe passes on the deck after answering', async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' });
      for (let i = 0, count = await cardCount(page); i < count; i++) {
        await shownCard(page).getByRole('button', { name: 'Myth' }).click();
        const results = await new AxeBuilder({ page })
          .include('.deck')
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze();
        expect(results.violations.map((v) => v.id)).toEqual([]);
        await nextCard(page);
      }
    });

    test('a citation in an explanation moves focus to its Read more entry', async ({ page }) => {
      for (let i = 0, count = await cardCount(page); i < count; i++) {
        await shownCard(page).getByRole('button', { name: 'Myth' }).click();
        await expect(shownCard(page).locator('.verdict')).toBeFocused();
        const cite = shownCard(page).locator('.face.back a.cite').first();
        const target = String(await cite.getAttribute('href'));
        await cite.focus();
        await page.keyboard.press('Enter');
        await expect(page.locator(target)).toBeFocused();
        await nextCard(page);
      }
    });
  });
}
