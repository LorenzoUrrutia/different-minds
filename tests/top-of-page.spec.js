// @ts-check
// Every new screen in a simulation opens at the very top of the page, with the menu and
// the title in view and focus on the new heading. Closing a dialog never moves the page.
const { test, expect } = require('@playwright/test');

const SIZES = [{ width: 1440, height: 900 }, { width: 390, height: 844 }];
const toBottom = (page) => page.evaluate(() => { window.scrollTo(0, document.documentElement.scrollHeight); });

async function expectTop(page, focused, where) {
  await expect(page.locator(focused), where).toBeFocused();
  expect(await page.evaluate(() => window.scrollY), where).toBe(0);
  await expect(page.locator('.site-head'), where).toBeInViewport({ ratio: 1 });
  await expect(page.locator('h1'), where).toBeInViewport({ ratio: 1 });
}
// While a task runs, it starts in the top third of the window and the controls stay in view.
async function expectTask(page, focused, where) {
  await expectTop(page, focused, where);
  const top = await page.locator(focused).evaluate((e) => e.getBoundingClientRect().top / innerHeight);
  expect(top, where).toBeLessThan(0.34);
  await expect(page.locator('#pauseBtn'), where).toBeInViewport({ ratio: 1 });
}
// Presses a control the way a visitor who has scrolled down would.
async function press(page, control) {
  await toBottom(page);
  await control.focus();
  await page.keyboard.press('Enter');
}

for (const size of SIZES) {
  test.describe(`${size.width}px`, () => {
    test.use({ viewport: size });

    test('ADHD: Start, every question, Reset and the reflection', async ({ page }) => {
      await page.goto('/sim-adhd.html');
      await page.locator('[data-start="standard"]').click();
      await expectTask(page, '#task-h', 'Start');
      const answer = page.locator('#answer-buttons button').last();
      await press(page, answer);
      await expect(page.locator('#question-text')).toContainText('Question 2 of 4');
      await expectTask(page, '#question-text', 'question 2');
      await press(page, page.locator('#resetBtn'));
      await expect(page.locator('#question-text')).toContainText('Question 1 of 4');
      await expectTask(page, '#task-h', 'Reset');
      for (let n = 2; n <= 4; n++) {
        await press(page, answer);
        await expect(page.locator('#question-text')).toContainText(`Question ${n} of 4`);
        await expectTask(page, '#question-text', `question ${n}`);
      }
      await press(page, answer);
      await expectTop(page, '#results-h', 'results, above the reflection');
    });

    test('dyslexia: Start, every screen, and Skip to the reflection', async ({ page }) => {
      await page.goto('/sim-dyslexia.html');
      await page.locator('[data-start="standard"]').click();
      await expectTask(page, '#story1-h', 'Start');
      const order = ['story1', 'questions1', 'code', 'story2', 'questions2', 'results'];
      for (const [i, id] of order.slice(0, -1).entries()) {
        for (const set of await page.locator(`#${id} fieldset`).all()) await set.getByRole('radio').first().check();
        await press(page, page.locator(`#${id} > .btn, #${id} form > .btn`));
        const next = order[i + 1];
        if (next === 'results') await expectTop(page, '#results-h', next);
        else await expectTask(page, `#${next}-h`, next);
      }
      await page.goto('/sim-dyslexia.html');
      await page.locator('[data-start="calm"]').click();
      await expectTask(page, '#story1-h', 'Start the Shorter version');
      await press(page, page.locator('#skipBtn'));
      await expectTop(page, '#reflection-h', 'Skip');
    });

    test('dyscalculia: Start, every round, Reset and the reflection', async ({ page }) => {
      await page.goto('/sim-dyscalculia.html');
      await page.locator('[data-start="standard"]').click();
      await expectTask(page, '#simTaskArea h2', 'Start');
      const next = page.locator('#nextTaskBtn');
      const solve = async () => {
        const options = page.locator('#simTaskArea .option');
        for (let i = 0; i < 3 && (await next.getAttribute('aria-disabled')); i++) {
          await options.nth(i).focus();
          await page.keyboard.press('Enter');
        }
        await press(page, next);
      };
      await solve();
      await expectTask(page, '#simTaskArea h2', 'round 2');
      await press(page, page.locator('#resetBtn'));
      await expect(page.locator('#simTaskArea')).toContainText('Round 1 of 3');
      await expectTask(page, '#simTaskArea h2', 'Reset');
      for (let n = 2; n <= 6; n++) {
        await solve();
        await expectTask(page, '#simTaskArea h2', `round ${n} of 6`);
      }
      await solve();
      await expectTop(page, '#reflection-h', 'reflection');
    });

    test('opening or closing an interruption or the pause menu does not move the page', async ({ page }) => {
      for (const topic of ['adhd', 'dyslexia', 'dyscalculia']) {
        await page.goto(`/sim-${topic}.html`);
        await page.locator('[data-start="standard"]').click();
        // Focus is on something at the top that ends up out of view: returning to it must not scroll.
        await page.locator('.hero--sub .back a').focus();
        await toBottom(page);
        const before = await page.evaluate(() => window.scrollY);
        expect(before).toBeGreaterThan(200);
        await page.keyboard.press('Escape');
        await expect(page.locator('#simPauseMenu')).toBeVisible();
        expect(await page.evaluate(() => window.scrollY), `${topic}, menu open`).toBe(before);
        await page.locator('#simPauseMenu [data-action="resume"]').click();
        await expect(page.locator('#simPauseMenu')).toBeHidden();
        await expect(page.locator('.hero--sub .back a')).toBeFocused();
        expect(await page.evaluate(() => window.scrollY), topic).toBe(before);
        if (topic !== 'adhd') continue;
        await page.evaluate(() => eval('showInterrupt()'));
        await page.locator('#dismissInterruptBtn').click();
        await expect(page.locator('#interruptOverlay')).toBeHidden();
        await expect(page.locator('.hero--sub .back a')).toBeFocused();
        expect(await page.evaluate(() => window.scrollY), 'interruption').toBe(before);
      }
    });
  });
}

test('a double-click on an answer or on Next never presses the menu above', async ({ page }) => {
  await page.goto('/sim-dyscalculia.html');
  await page.locator('[data-start="standard"]').click();
  const next = page.locator('#nextTaskBtn');
  for (let i = 0; i < 3 && (await next.getAttribute('aria-disabled')); i++) await page.locator('.option').nth(i).click();
  await next.dblclick();
  await expect(page).toHaveURL(/sim-dyscalculia\.html$/);
  await expect(page.locator('#simTaskArea')).toContainText('Round 2 of 3');
  await expect(page.locator('#simTaskArea .option.selected')).toHaveCount(0);
  await expect(page.locator('#simTaskArea h2')).toBeFocused();
});

test('both simulations with a choice of intensity name the levels Mild, Medium and Strong', async ({ page }) => {
  for (const topic of ['adhd', 'dyscalculia']) {
    await page.goto(`/sim-${topic}.html`);
    await expect(page.locator('#intensitySelect option')).toHaveText(['Mild', 'Medium', 'Strong']);
  }
});

test('the simulation pages use navy and light blue, not a topic color', async ({ page }) => {
  for (const topic of ['adhd', 'dyslexia', 'dyscalculia']) {
    await page.goto(`/sim-${topic}.html#reflection`);
    const color = (sel) => page.locator(sel).first().evaluate((e) => getComputedStyle(e).backgroundColor);
    expect(await color('.hero--sub'), topic).toBe('rgb(42, 59, 87)');
    expect(await color('#reflection .band--topic'), topic).toBe('rgb(225, 235, 248)');
  }
});
