// @ts-check
// Safety checks for the simulations (sim-*.html). See CLAUDE.md:
// the simulations are intentionally difficult; these tests check the safety
// layer around them (warning, Esc pause/exit, flashing cap, calmer version,
// screen-reader description) and run axe once each simulation is running.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;

const AXE_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

async function expectNoAxeViolations(page) {
  // Check the settled screen the student reads, not a frame mid fade-in.
  await page.waitForFunction(() => document.getAnimations().every((a) => a.playState !== 'running'));
  const results = await new AxeBuilder({ page }).withTags(AXE_TAGS).analyze();
  const summary = results.violations.map(
    (v) => `${v.id} (${v.impact}): ${v.help}\n  ${v.nodes.map((n) => n.target.join(' ')).join('\n  ')}`
  );
  expect(summary, summary.join('\n')).toEqual([]);
}

// Each simulation: its page, what proves it has (not) started, and how to read its paused state.
const SIMS = [
  {
    name: 'ADHD',
    file: 'sim-adhd.html',
    started: (page) => expect(page.locator('#question-text')).not.toBeEmpty(),
    notStarted: async (page) => {
      await expect(page.locator('#question-text')).toBeEmpty();
      expect(await page.locator('#adhdAmbientAudio').evaluate((a) => /** @type {HTMLAudioElement} */ (a).paused)).toBe(true);
    },
  },
  {
    name: 'Dyslexia',
    file: 'sim-dyslexia.html',
    startButton: 'Start the Full version',
    calmButton: 'Start the Shorter version',
    started: (page) => expect(page.locator('#plainStory')).toContainText('Nina planted beans'),
    notStarted: async (page) => {
      await expect(page.locator('#plainStory')).toBeEmpty();
      await expect(page.locator('#codedStory')).toBeEmpty();
      await expect(page.locator('.screen:visible')).toHaveCount(0);
    },
  },
  {
    name: 'Dyscalculia',
    file: 'sim-dyscalculia.html',
    started: (page) => expect(page.locator('#operatorEl')).toBeVisible(),
    notStarted: (page) => expect(page.locator('#simTaskArea')).toBeEmpty(),
  },
];

// The sim scripts keep their state in top-level `let` variables (e.g. `paused`),
// which aren't properties of window. Tests read them with eval() inside the test
// browser only, on fixed strings, never on the site itself.
const isPaused = (page) => page.evaluate(() => /* global from the sim script */ eval('paused'));

async function start(page, sim, mode = 'standard') {
  await page.goto(`/${sim.file}`);
  await page.locator(`#simWarning [data-start="${mode}"]`).click();
  await sim.started(page);
}

for (const sim of SIMS) {
  const startButton = sim.startButton || 'Start';
  const calmButton = sim.calmButton || 'Start calmer version';
  test.describe(`${sim.name} simulation`, () => {
    test('shows a warning first, and nothing runs until Start', async ({ page }) => {
      await page.goto(`/${sim.file}`);
      const warning = page.getByRole('dialog', { name: new RegExp(`Before you start: ${sim.name}`) });
      await expect(warning).toBeVisible();
      await expect(warning.getByRole('button', { name: startButton, exact: true })).toBeFocused();
      await expect(warning.getByRole('button', { name: calmButton })).toBeVisible();
      await expect(warning.getByRole('link', { name: 'Go back' })).toHaveAttribute('href', 'simulations.html');
      await expect(warning).toContainText('Esc');
      // Background can't be reached while the warning is open.
      expect(await page.locator('main').evaluate((m) => /** @type {HTMLElement} */ (m).inert)).toBe(true);
      await page.waitForTimeout(500);
      await sim.notStarted(page);

      await warning.getByRole('button', { name: startButton, exact: true }).click();
      await expect(warning).toHaveCount(0);
      await sim.started(page);
      expect(await page.locator('main').evaluate((m) => /** @type {HTMLElement} */ (m).inert)).toBe(false);
    });

    test('has a screen-reader description of what it shows', async ({ page }) => {
      await page.goto(`/${sim.file}`);
      const desc = page.locator('#simDescription');
      await expect(desc).toHaveClass(/sr-only/);
      expect((await desc.textContent() || '').trim().length).toBeGreaterThan(80);
    });

    test('has no axe violations once running', async ({ page }) => {
      await start(page, sim);
      await page.waitForTimeout(300);
      await expectNoAxeViolations(page);
    });

    test('Esc pauses with a menu; Esc resumes; Exit leaves', async ({ page }) => {
      await start(page, sim);
      expect(await isPaused(page)).toBe(false);

      await page.keyboard.press('Escape');
      const menu = page.getByRole('dialog', { name: 'Simulation paused' });
      await expect(menu).toBeVisible();
      await expect(menu.getByRole('button', { name: 'Resume' })).toBeFocused();
      expect(await isPaused(page)).toBe(true);
      await expectNoAxeViolations(page);

      await page.keyboard.press('Escape');
      await expect(menu).toBeHidden();
      expect(await isPaused(page)).toBe(false);

      await page.keyboard.press('Escape');
      await menu.getByRole('link', { name: 'Exit simulation' }).click();
      await expect(page).toHaveURL(/simulations\.html$/);
    });

    test('Restart in the pause menu goes back to the warning', async ({ page }) => {
      await start(page, sim);
      await page.keyboard.press('Escape');
      await page.getByRole('button', { name: 'Restart from the beginning' }).click();
      await expect(page.getByRole('dialog', { name: /Before you start/ })).toBeVisible();
    });

    test('calmer version is offered and is the default with reduced motion', async ({ browser }) => {
      const normal = await browser.newPage();
      await normal.goto(`/${sim.file}`);
      await expect(normal.locator('#simWarning .sim-safety-btn--primary')).toHaveAttribute('data-start', 'standard');
      await normal.close();

      const ctx = await browser.newContext({ reducedMotion: 'reduce' });
      const page = await ctx.newPage();
      await page.goto(`/${sim.file}`);
      const primary = page.locator('#simWarning .sim-safety-btn--primary');
      await expect(primary).toHaveAttribute('data-start', 'calm');
      await expect(primary).toBeFocused();
      await expect(page.locator('#simWarning')).toContainText('reduce motion');
      await page.keyboard.press('Enter');
      await sim.started(page);
      await expect(page.locator('body')).toHaveClass(/sim-calm/);
      expect(await page.evaluate(() => window.SimSafety.calm)).toBe(true);
      await ctx.close();
    });
  });
}

test.describe('ADHD simulation details', () => {
  const sim = SIMS[0];

  test('warning mentions the classroom sound', async ({ page }) => {
    await page.goto('/sim-adhd.html');
    await expect(page.locator('#simWarning')).toContainText(/classroom background sound/i);
    await expect(page.locator('#simWarning')).toContainText(/Mute/);
  });

  test('Mute turns the sound off without pausing', async ({ page }) => {
    await start(page, sim);
    const mute = page.locator('#muteBtn');
    const audio = page.locator('#adhdAmbientAudio');
    await expect(mute).toHaveText('Mute');
    await mute.click();
    await expect(mute).toHaveText('Unmute');
    expect(await audio.evaluate((a) => /** @type {HTMLAudioElement} */ (a).muted)).toBe(true);
    expect(await isPaused(page)).toBe(false);
    await mute.click();
    await expect(mute).toHaveText('Mute');
    expect(await audio.evaluate((a) => /** @type {HTMLAudioElement} */ (a).muted)).toBe(false);
  });

  test('pausing stops new distractions; resuming brings them back', async ({ page }) => {
    await start(page, sim);
    await page.keyboard.press('Escape');
    await page.evaluate(() => eval('nextToastTime = 0'));
    await page.waitForTimeout(500);
    await expect(page.locator('#toastLayer .toast')).toHaveCount(0);
    await page.keyboard.press('Escape');
    await expect(page.locator('#toastLayer .toast')).toHaveCount(1);
  });

  test('Reset starts again from the beginning, like a fresh start', async ({ page }) => {
    await start(page, sim);
    const firstQuestion = await page.locator('#question-text').textContent();
    await page.locator('#answer-buttons button').first().click();
    await expect(page.locator('#question-text')).not.toHaveText(firstQuestion || '');
    await page.locator('#intensitySelect').selectOption('strong');
    await page.locator('#pauseBtn').click();

    await page.locator('#resetBtn').click();
    await expect(page.locator('#question-text')).toHaveText(firstQuestion || '');
    await expect(page.locator('#answer-buttons button')).toHaveCount(4);
    await expect(page.locator('#intensitySelect')).toHaveValue('mild');
    await expect(page.locator('#pauseBtn')).toHaveText('Pause');
    expect(await isPaused(page)).toBe(false);
    // Distractions are running again.
    await page.evaluate(() => eval('nextToastTime = 0'));
    await expect(page.locator('#toastLayer .toast')).toHaveCount(1);
  });

  test('Reset right after an answer starts at question 1, from the first question and the last', async ({ page }) => {
    await start(page, sim);
    const question = page.locator('#question-text');
    const firstQuestion = (await question.textContent()) || '';
    for (const index of [0, 3]) {
      // Answer and reset at once, inside the 0.2 seconds before the next question.
      await page.evaluate((i) => {
        eval(`currentQuestionIndex = ${i}; showQuestion()`);
        /** @type {HTMLElement} */ (document.querySelector('#answer-buttons button')).click();
        /** @type {HTMLElement} */ (document.querySelector('#resetBtn')).click();
      }, index);
      await page.waitForTimeout(400);
      await expect(question).toHaveText(firstQuestion);
      expect(await page.evaluate(() => eval('currentQuestionIndex'))).toBe(0);
    }
    // Answering still moves on, by one question.
    await page.locator('#answer-buttons button').first().click();
    await expect(question).not.toHaveText(firstQuestion);
    expect(await page.evaluate(() => eval('currentQuestionIndex'))).toBe(1);
  });

  test('"Question 1 of 4" is above each problem, and screen readers get it with the problem', async ({ page }) => {
    await start(page, sim);
    const question = page.locator('#question-text');
    for (let n = 1; n <= 4; n++) {
      const count = question.locator('.question-count');
      await expect(count).toBeVisible();
      await expect(count).toHaveText(`Question ${n} of 4`);
      // Above the problem, on a line of its own.
      const [countBox, textTop] = await question.evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(/** @type {Node} */ (el.lastChild));
        return [/** @type {Element} */ (el.querySelector('.question-count')).getBoundingClientRect().bottom, range.getBoundingClientRect().top];
      });
      expect(countBox).toBeLessThanOrEqual(textTop);
      // It is real text at the start of the element that gets focus with each new question.
      await expect(question).toHaveText(new RegExp(`^\\s*Question ${n} of 4 \\S`));
      await expect(question.locator('[aria-hidden]')).toHaveCount(0);
      if (n > 1) await expect(question).toBeFocused();
      const answer = page.locator('#answer-buttons button').first();
      await answer.focus();
      await page.keyboard.press('Enter');
      if (n < 4) await expect(question).toContainText(`Question ${n + 1} of 4`);
    }
    await expect(page.locator('#results-h')).toBeFocused();
  });

  test('the problem text shows no focus box after a keyboard answer, but keeps the highlight after an interruption', async ({ page }) => {
    await start(page, sim);
    const question = page.locator('#question-text');
    const answer = page.locator('#answer-buttons button').first();
    const outline = () => question.evaluate((el) => {
      const s = getComputedStyle(el);
      return `${el.matches(':focus-visible')} ${s.outlineStyle} ${s.outlineWidth}`;
    });
    await page.keyboard.press('Tab');
    await answer.focus();
    expect(await answer.evaluate((el) => getComputedStyle(el).outlineStyle)).toBe('solid');
    await page.keyboard.press('Enter');
    await expect(question).toContainText('Question 2 of 4');
    await expect(question).toBeFocused();
    expect(await outline()).toMatch(/^true none/);
    // The brief highlight is part of the task, and shows even while the text has focus.
    await question.evaluate((el) => el.classList.add('question-highlight'));
    await expect.poll(outline).toBe('true solid 2px');
  });

  test('pause menu does not undo a pause made with the Pause button', async ({ page }) => {
    await start(page, sim);
    await page.locator('#pauseBtn').click();
    await page.keyboard.press('Escape');
    await page.keyboard.press('Escape');
    expect(await isPaused(page)).toBe(true);
  });

  test('interruption is a real dialog: focus moves in, Esc closes it, focus returns', async ({ page }) => {
    await start(page, sim);
    const firstAnswer = page.locator('#answer-buttons button').first();
    await firstAnswer.focus();
    await page.evaluate(() => eval('showInterrupt()'));

    const dialog = page.getByRole('dialog', { name: 'Quick interruption' });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole('button', { name: 'Dismiss' })).toBeFocused();
    // Tab never reaches the page behind (it may move on to the browser's own UI, like a native dialog).
    for (let i = 0; i < 3; i++) {
      await page.keyboard.press('Tab');
      const outside = await page.evaluate(() => {
        const a = document.activeElement;
        return !!a && a !== document.body && !a.closest('#interruptOverlay');
      });
      expect(outside).toBe(false);
    }
    await dialog.getByRole('button', { name: 'Dismiss' }).focus();
    await expectNoAxeViolations(page);

    await page.keyboard.press('Escape');
    await expect(dialog).toBeHidden();
    await expect(page.getByRole('dialog', { name: 'Simulation paused' })).toBeHidden();
    await expect(firstAnswer).toBeFocused();
  });

  test('screen shake never happens more than 3 times per second (Strong)', async ({ page }) => {
    await start(page, sim);
    await page.evaluate(() => {
      Math.random = () => 0; // shortest possible gaps
      // @ts-ignore
      window.__shakes = [];
      new MutationObserver(() => {
        // @ts-ignore
        if (document.body.classList.contains('sim-shake')) window.__shakes.push(performance.now());
      }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
    });
    await page.locator('#intensitySelect').selectOption('strong');
    await page.waitForTimeout(4000);
    // @ts-ignore
    const times = await page.evaluate(() => window.__shakes);
    expectAtMostPerSecond(times, 3);
  });

  test('calmer version keeps the toasts but drops the shake and slide-in', async ({ page }) => {
    await start(page, sim, 'calm');
    await page.evaluate(() => eval('spawnToast()'));
    const toast = page.locator('#toastLayer .toast').first();
    await expect(toast).toBeVisible();
    expect(await toast.evaluate((t) => getComputedStyle(t).animationName)).toBe('none');
    // The shake moves the parts of the page, so check every part, with the shake switched on.
    const moving = () => page.evaluate(() => {
      document.body.classList.add('sim-shake');
      return [document.body, ...document.body.children].map((e) => getComputedStyle(e).animationName).filter((n) => n.includes('simShake')).length;
    });
    expect(await moving()).toBe(0);
    // The standard version does shake, so this check means something.
    await start(page, sim);
    expect(await moving()).toBeGreaterThan(0);
  });

  const answer = (page) => page.locator('#answer-buttons button').first().click();
  async function finish(page) {
    for (let i = 0; i < 4; i++) {
      const before = await page.locator('#question-text').textContent();
      await answer(page);
      if (i < 3) await expect(page.locator('#question-text')).not.toHaveText(before || '');
    }
    await expect(page.locator('#reflection')).toBeVisible();
  }
  const soundIsOff = (page) => page.locator('#adhdAmbientAudio').evaluate((a) => /** @type {HTMLAudioElement} */ (a).paused);

  test('every problem has exactly one right answer among its choices', async ({ page }) => {
    await page.goto(`/${sim.file}`);
    /** @type {{ question: string, answers: string[] }[]} */
    const [birk, jordan, pets, reading] = await page.evaluate(() => eval('questions'));
    // Fruit: 2 apples on each Monday-menu day, 3 bananas on each Tuesday-menu day.
    expect(birk.question).toContain('on Monday is the same food he eats on Wednesday and Friday, and the food Birk eats on Tuesday is the same food he eats on Thursday');
    expect(birk.answers).toContain(String(3 * 2 + 2 * 3));
    expect(jordan.answers).toContain('Playing video games');
    // Pets: count the night feedings the problem describes. Saturday repeats Monday.
    const nights = [...pets.question.matchAll(/the (dog|cat|fish) at night/g)].map((m) => m[1]);
    expect(nights).toHaveLength(5);
    nights.push(nights[0]);
    const counts = ['dog', 'cat', 'fish'].map((x) => nights.filter((n) => n === x).length);
    expect(counts.filter((c) => c === Math.max(...counts)), 'one pet is fed at night most').toHaveLength(1);
    expect(reading.answers).toContain('4');
  });

  test('the end shows the full reflection on the same page', async ({ page }) => {
    await start(page, sim);
    expect(await soundIsOff(page)).toBe(false);
    await page.evaluate(() => eval('spawnToast()'));
    await finish(page);
    await expect(page).toHaveURL(/sim-adhd\.html$/);
    await expect(page.locator('#results-h')).toBeFocused();
    await expect(page.locator('#reflection')).toContainText('This simulation is an approximation');
    await expect(page.locator('#reflection')).toContainText("What the simulation can't show");
    await expect(page.getByRole('link', { name: /full.*reflection/i })).toHaveCount(0);
    await expect(page.locator('#screens')).toBeHidden();
    await expect(page.locator('.toast')).toHaveCount(0);
    expect(await soundIsOff(page)).toBe(true);
    await expectNoAxeViolations(page);
  });

  // Chooses these answers, checking that no screen says right or wrong along the way.
  /** @param {import('@playwright/test').Page} page @param {string[]} picks */
  async function answerAll(page, picks) {
    for (const [i, pick] of picks.entries()) {
      await expect(page.locator('#question-text')).toContainText(`Question ${i + 1} of 4`);
      await page.evaluate((text) => {
        const b = [...document.querySelectorAll('#answer-buttons button')].find((x) => x.textContent === text);
        /** @type {HTMLElement} */ (b).click();
      }, pick);
      expect(await page.locator('#screens').innerText()).not.toMatch(/\b(correct|incorrect|right answer|that is right|wrong)\b/i);
    }
    await expect(page.locator('#results')).toBeVisible();
  }
  const RIGHT = ['12', 'Playing video games', 'Cat', '4'];

  test('the end shows the score, what was chosen and the right answers, above the reflection', async ({ page }) => {
    await start(page, sim);
    await expect(page.locator('#results')).toBeHidden();
    await answerAll(page, ['12', 'Studying', 'Cat', '6']);
    await expect(page.locator('#results-score')).toHaveText('You got 2 of 4 right.');
    const rows = page.locator('#resultCols .result-col');
    await expect(rows).toHaveCount(4);
    await expect(rows.nth(0)).toContainText('You chose: 12. That is right.');
    await expect(rows.nth(1)).toContainText('You chose: Studying. The right answer is: Playing video games.');
    await expect(rows.nth(2)).toContainText('You chose: Cat. That is right.');
    await expect(rows.nth(3)).toContainText('You chose: 6. The right answer is: 4.');
    for (const row of await rows.all()) await expect(row.locator('p')).toHaveCount(2); // the answer, then why
    await expect(page.locator('#results')).toContainText("doesn't measure attention, and it isn't a test for ADHD");
    const order = await page.locator('#reflection h2').evaluateAll((els) => els.map((e) => e.id));
    expect(order.slice(0, 2)).toEqual(['results-h', 'reflection-h']);
    expect(await page.evaluate(() => [localStorage.length, sessionStorage.length, document.cookie])).toEqual([0, 0, '']);
    await expectNoAxeViolations(page);
  });

  test('all four right answers score 4 of 4', async ({ page }) => {
    await start(page, sim);
    await answerAll(page, RIGHT);
    await expect(page.locator('#results-score')).toHaveText('You got 4 of 4 right.');
    await expect(page.locator('#resultCols')).not.toContainText('The right answer is');
  });

  test('Reset clears the answers, and the reflection on its own shows no results', async ({ page }) => {
    await start(page, sim);
    await page.evaluate(() => /** @type {HTMLElement} */ (document.querySelector('#answer-buttons button')).click());
    await expect(page.locator('#question-text')).toContainText('Question 2 of 4');
    await page.locator('#resetBtn').click();
    expect(await page.evaluate(() => eval('chosen.length'))).toBe(0);
    await answerAll(page, RIGHT);
    await expect(page.locator('#results-score')).toHaveText('You got 4 of 4 right.');
    await page.goto('/simulations.html');
    await page.goto(`/${sim.file}#reflection`);
    await expect(page.locator('#reflection-h')).toBeFocused();
    await expect(page.locator('#results')).toBeHidden();
  });

  for (const size of ['100%', '200%']) {
    test(`the results fit a 360px phone at ${size} text`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await start(page, sim);
      await answerAll(page, RIGHT);
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth)).toBeLessThanOrEqual(0);
    });
  }

  test('nothing starts again after the end, even after Esc and Resume', async ({ page }) => {
    await page.clock.install();
    await start(page, sim);
    await page.locator('#intensitySelect').selectOption('strong');
    for (let i = 0; i < 4; i++) {
      await page.evaluate(() => /** @type {HTMLElement} */ (document.querySelector('#answer-buttons button')).click());
      await page.clock.runFor(300);
    }
    await expect(page.locator('#reflection')).toBeVisible();
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Resume' }).click();
    await page.clock.runFor(60000);
    expect(await soundIsOff(page)).toBe(true);
    await expect(page.locator('.toast')).toHaveCount(0);
    await expect(page.locator('#interruptOverlay')).toBeHidden();
  });

  test('an interruption that opens as the simulation ends is closed, and the page still works', async ({ page }) => {
    await start(page, sim);
    for (let i = 0; i < 3; i++) {
      const before = await page.locator('#question-text').textContent();
      await answer(page);
      await expect(page.locator('#question-text')).not.toHaveText(before || '');
    }
    await page.evaluate(() => {
      /** @type {HTMLElement} */ (document.querySelector('#answer-buttons button')).click();
      eval('showInterrupt()');
    });
    await expect(page.locator('#reflection')).toBeVisible();
    await expect(page.locator('#interruptOverlay')).toBeHidden();
    await expect(page.locator('#results-h')).toBeFocused();
    expect(await page.locator('main').evaluate((m) => /** @type {HTMLElement} */ (m).inert)).toBe(false);
  });

  test('keyboard focus moves to the next question after an answer', async ({ page }) => {
    await start(page, sim);
    await page.locator('#answer-buttons button').first().focus();
    await page.keyboard.press('Enter');
    await expect(page.locator('#question-text')).toContainText('Every day after school');
    await expect(page.locator('#question-text')).toBeFocused();
  });

  test('no real people or brands in the pop-ups and questions, and the same number of each', async ({ page }) => {
    await page.goto(`/${sim.file}`);
    const { toasts, all } = await page.evaluate(() => ({
      toasts: eval('toastMessages').length,
      all: JSON.stringify([eval('toastMessages'), eval('interruptMessages'), eval('questions')]),
    }));
    expect(toasts).toBe(16);
    expect(all).not.toMatch(/snapchat|messi|quizlet|youtube|instagram|tiktok|google/i);
  });

  test('every notification color has readable text contrast', async ({ page }) => {
    await start(page, sim);
    const count = await page.evaluate(() => eval('getRandomBrightColor').toString().match(/'#[0-9A-Fa-f]{6}'/g).length);
    expect(count).toBe(8);
    for (let i = 0; i < count; i++) {
      // Pick color i, then check the settled toast.
      await page.evaluate((i) => {
        eval('clearAllToasts()');
        const real = Math.random;
        Math.random = () => (i + 0.5) / 8;
        eval('spawnToast()');
        Math.random = real;
      }, i);
      await expectNoAxeViolations(page);
    }
  });
});

test.describe('Dyslexia simulation details', () => {
  const sim = SIMS[1];
  const ANSWERS = { questions1: ['Rabbits', 'On the windowsill'], questions2: ['At camp', 'A stamp'] };
  const SCREENS = ['story1', 'questions1', 'code', 'story2', 'questions2', 'results'];

  // Only this screen shows, and focus is on its heading.
  async function expectScreen(page, id) {
    await expect(page.locator(`#${id}-h`)).toBeFocused();
    expect(await page.locator('.screen:visible').evaluateAll((s) => s.map((e) => e.id))).toEqual(id === 'reflection' ? [] : [id]);
  }
  async function answer(page, id) {
    for (const name of ANSWERS[id]) await page.locator(`#${id}`).getByRole('radio', { name, exact: true }).check();
    await page.locator(`#${id}`).getByRole('button', { name: 'Continue' }).click();
  }
  async function next(page, id) {
    await page.waitForTimeout(400); // the page ignores a second click in the same spot this soon after a change
    if (id in ANSWERS) await answer(page, id);
    else await page.locator(`#${id} > .btn`).click();
  }
  async function goTo(page, target, mode) {
    await start(page, sim, mode);
    for (const id of SCREENS.slice(0, SCREENS.indexOf(target))) await next(page, id);
    await expectScreen(page, target);
  }
  // Tab until the wanted control has focus, like a keyboard user.
  async function tabTo(page, locator) {
    for (let i = 0; i < 40; i++) {
      await page.keyboard.press('Tab');
      if (await locator.evaluate((e) => e === document.activeElement)) return;
    }
    throw new Error('not reachable with Tab');
  }
  const noSidewaysScroll = async (page, where) => expect(
    await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), where).toBeLessThanOrEqual(0);

  for (const [version, button] of [['Full', 'Start the Full version'], ['Shorter', 'Start the Shorter version']]) {
    test(`${version} version: the whole walk works by keyboard, with focus on each new screen`, async ({ page }) => {
      await page.goto(`/${sim.file}`);
      const startBtn = page.getByRole('button', { name: button });
      if (version === 'Shorter') await tabTo(page, startBtn);
      await expect(startBtn).toBeFocused();
      await page.keyboard.press('Enter');
      for (const id of SCREENS.slice(0, -1)) {
        await expectScreen(page, id);
        const screen = page.locator(`#${id}`);
        if (id in ANSWERS) {
          for (const [i, name] of ANSWERS[id].entries()) {
            await tabTo(page, screen.getByRole('radio').nth(i * 3));
            await page.keyboard.press('Space');
            const radio = screen.getByRole('radio', { name, exact: true });
            for (let n = 0; n < 3 && !(await radio.isChecked()); n++) await page.keyboard.press('ArrowDown');
            await expect(radio).toBeChecked();
          }
        }
        if (id === 'code') {
          for (const [i, word] of ['mat', 'tip', 'shop'].entries()) {
            await expect(screen).not.toContainText(`The word is ${word}.`);
            await tabTo(page, screen.getByRole('button', { name: `Show answer ${i + 1}` }));
            await page.keyboard.press('Enter');
            await expect(screen.getByRole('status').nth(i)).toHaveText(`The word is ${word}.`);
          }
        }
        await tabTo(page, id in ANSWERS ? screen.getByRole('button', { name: 'Continue' }) : page.locator(`#${id} > .btn`));
        await page.keyboard.press('Enter');
      }
      await expectScreen(page, 'results');
      const cols = page.locator('.result-col');
      await expect(cols).toHaveCount(2);
      for (const [i, id] of ['questions1', 'questions2'].entries()) {
        await expect(cols.nth(i)).toContainText(/Reading time: (\d+ minutes? ?)?(\d+ seconds?)?/);
        for (const a of ANSWERS[id]) await expect(cols.nth(i)).toContainText(`You chose: ${a}`);
      }
      await expect(page.locator('#results')).toContainText("isn't a fair test");
      await expect(page.locator('#reflection')).toBeVisible();
    });
  }

  test('the Shorter version has less to read than the Full version', async ({ page }) => {
    const words = async (mode) => {
      await start(page, sim, mode);
      return (await page.locator('#plainStory').innerText()).split(/\s+/).length;
    };
    expect(await words('calm')).toBeLessThan((await words('standard')) * 0.6);
  });

  test("questions can't be skipped by accident, and the results use words", async ({ page }) => {
    await goTo(page, 'questions1');
    const q = page.locator('#questions1');
    const error = 'Choose an answer to this question to continue.';
    await q.getByRole('button', { name: 'Continue' }).click();
    await expect(q.getByText(error)).toHaveCount(2);
    await expect(q.getByRole('radio').first()).toBeFocused();
    await expect(q).toBeVisible();
    await q.getByRole('radio', { name: 'Birds' }).check();
    await expect(q.getByText(error)).toHaveCount(1);
    await q.getByRole('button', { name: 'Continue' }).click();
    await expect(q.getByRole('group', { name: 'Where did Nina put the last plant?' })).toHaveAccessibleDescription(error);
    await q.getByRole('radio', { name: 'By the fence' }).check();
    await q.getByRole('button', { name: 'Continue' }).click();
    await expectScreen(page, 'code');
    for (const id of ['code', 'story2', 'questions2']) await next(page, id);
    await expect(page.locator('.result-col').first()).toContainText('You chose: Birds');
    await expect(page.locator('.result-col').first()).toContainText('Answer: Rabbits');
    await expect(page.locator('#results')).not.toContainText(/%|score|points|out of/i);
  });

  test('the story is hidden during the questions and covered while paused', async ({ page }) => {
    for (const [story, questions, text] of [['story1', 'questions1', '#plainStory'], ['story2', 'questions2', '#codedStory']]) {
      await goTo(page, story);
      await expect(page.locator(text)).toBeVisible();
      await page.getByRole('button', { name: 'Pause or leave' }).click();
      const overlay = page.locator('#simPauseMenu');
      await expect(overlay).toBeVisible();
      const cover = await overlay.evaluate((o) => {
        const box = o.getBoundingClientRect();
        const s = getComputedStyle(o);
        return { background: s.backgroundColor, opacity: s.opacity, full: box.left <= 0 && box.top <= 0 && box.right >= innerWidth && box.bottom >= innerHeight };
      });
      expect(cover).toEqual({ background: 'rgb(42, 59, 87)', opacity: '1', full: true });
      expect(await page.locator('main').evaluate((m) => /** @type {HTMLElement} */ (m).inert)).toBe(true);
      await page.keyboard.press('Escape');
      await expect(page.getByRole('button', { name: 'Pause or leave' })).toBeFocused();
      await next(page, story);
      await expectScreen(page, questions);
      await expect(page.locator(text)).toBeHidden();
      if (questions === 'questions2') await expect(page.locator('.key:visible')).toHaveCount(0);
    }
  });

  test("time spent paused isn't counted, and no time shows while reading", async ({ page }) => {
    await page.clock.install();
    await start(page, sim);
    await page.clock.runFor(10000);
    await expect(page.locator('#story1')).not.toContainText(/second|minute|\d:\d/);
    await page.keyboard.press('Escape');
    await page.clock.runFor(300000);
    await page.keyboard.press('Escape');
    await page.clock.runFor(5000);
    for (const id of ['story1', 'questions1', 'code']) await next(page, id);
    await page.clock.runFor(65000);
    for (const id of ['story2', 'questions2']) await next(page, id);
    const seconds = await page.locator('.result-col').evaluateAll((cols) => cols.map((c) => {
      const text = c.textContent || '';
      return Number((text.match(/(\d+) minute/) || [0, 0])[1]) * 60 + Number((text.match(/(\d+) second/) || [0, 0])[1]);
    }));
    // The test clock also ticks in real time, so allow a few seconds.
    expect(seconds[0]).toBeGreaterThanOrEqual(15);
    expect(seconds[0]).toBeLessThan(25);
    expect(seconds[1]).toBeGreaterThanOrEqual(65);
    expect(seconds[1]).toBeLessThan(75);
  });

  test('coded words give their sounds and never the word', async ({ page }) => {
    for (const mode of ['standard', 'calm']) {
      await goTo(page, 'code', mode);
      const practice = page.locator('#practice');
      await expect(practice.getByRole('img', { name: 'sounds: m, a, t' })).toHaveCount(1);
      await expect(practice.getByRole('img', { name: 'sounds: sh, o, p' })).toHaveCount(1);
      expect(await practice.innerHTML()).not.toMatch(/\b(mat|tip|shop)\b/i);
      await next(page, 'code');
      const story = page.locator('#codedStory');
      const labels = await story.locator('.coded').evaluateAll((els) => els.map((e) => e.getAttribute('aria-label')));
      expect(labels).toHaveLength(mode === 'calm' ? 6 : 11);
      for (const l of labels) expect(l).toMatch(/^sounds: (sh|[samptiok])(, (sh|[samptiok]))+$/);
      expect(labels[1]).toBe('sounds: k, a, m, p');
      expect(await story.innerHTML()).not.toMatch(/\[|\b(sam|camp|ship|mist|top|stop|map|stamp)\b/i);
    }
  });

  test('every coded word can be spelled with the key, and s then k only means sh', async ({ page }) => {
    await goTo(page, 'story2');
    const result = await page.evaluate(() => {
      const key = {};
      document.querySelectorAll('#story2 .key li').forEach((li) => {
        key[li.querySelector('b').textContent] = Array.from(li.querySelectorAll('svg')).map((s) => s.innerHTML);
      });
      const words = Array.from(document.querySelectorAll('#practice .coded, #codedStory .coded')).map((w) => ({
        sounds: w.getAttribute('aria-label').replace('sounds: ', '').split(', '),
        drawn: Array.from(w.querySelectorAll('svg')).map((s) => s.innerHTML),
      }));
      return { key, words };
    });
    expect(Object.keys(result.key)).toEqual(['s', 'a', 'm', 'p', 'i', 't', 'o', 'k', 'sh']);
    expect(result.key.sh).toEqual([result.key.s[0], result.key.k[0]]);
    expect(new Set(Object.values(result.key).flat()).size).toBe(8);
    expect(result.words).toHaveLength(14);
    for (const { sounds, drawn } of result.words) {
      expect(drawn).toEqual(sounds.flatMap((s) => result.key[s]));
      expect(sounds.join(' ')).not.toContain('s k');
    }
  });

  test('Skip to the reflection works from every screen, and is not on the start card', async ({ page }) => {
    await page.goto(`/${sim.file}`);
    await expect(page.locator('#simWarning')).toBeVisible();
    await expect(page.locator('#simWarning').getByRole('button', { name: /skip/i })).toHaveCount(0);
    for (const id of SCREENS.slice(0, -1)) {
      await goTo(page, id);
      await page.locator('#skipBtn').click();
      await expectScreen(page, 'reflection');
    }
  });

  test('has no axe violations on any screen', async ({ page }) => {
    await page.goto(`/${sim.file}`);
    await expectNoAxeViolations(page);
    await start(page, sim);
    for (const id of SCREENS) {
      await expectScreen(page, id);
      if (id in ANSWERS) await page.locator(`#${id}`).getByRole('button', { name: 'Continue' }).click(); // with the errors showing
      if (id === 'code') for (let i = 1; i < 4; i++) await page.getByRole('button', { name: `Show answer ${i}` }).click();
      await expectNoAxeViolations(page);
      if (id !== 'results') await next(page, id);
    }
  });

  for (const size of ['100%', '200%']) {
    test(`fits a 360px phone at ${size} text on every screen`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(`/${sim.file}`);
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      await noSidewaysScroll(page, 'start card');
      await expect.poll(() => page.locator('#simWarning').evaluate((w) => w.scrollWidth - w.clientWidth)).toBeLessThanOrEqual(0);
      await page.locator('[data-start="standard"]').click();
      for (const id of SCREENS) {
        await expectScreen(page, id);
        await noSidewaysScroll(page, id);
        // Each coded word stays whole, on one line and on the screen.
        const cut = await page.locator(`#${id} .coded`).evaluateAll((els) => els.filter((e) => {
          const tops = new Set(Array.from(e.querySelectorAll('svg')).map((s) => Math.round(s.getBoundingClientRect().top)));
          return tops.size > 1 || e.getBoundingClientRect().right > innerWidth;
        }).length);
        expect(cut, id).toBe(0);
        if (id !== 'results') await next(page, id);
      }
    });
  }

  test('nothing on the page moves', async ({ page }) => {
    await page.clock.install();
    await goTo(page, 'story2');
    const snapshot = () => page.evaluate(() => ({
      html: document.querySelector('main').innerHTML,
      boxes: Array.from(document.querySelectorAll('.sym, .story')).map((e) => { const b = e.getBoundingClientRect(); return [b.x, b.y, b.width]; }),
      animations: document.getAnimations().length,
    }));
    const before = await snapshot();
    expect(before.animations).toBe(0);
    await page.clock.runFor(60000);
    expect(await snapshot()).toEqual(before);
  });

  test('citations match Read more', async ({ page }) => {
    await page.goto(`/${sim.file}#reflection`);
    const ids = (sel, attr) => page.locator(sel).evaluateAll((els, a) => [...new Set(els.map((e) => (e.getAttribute(a) || '').replace('#', '')))].sort(), attr);
    const cited = await ids('main a.cite', 'href');
    expect(cited.length).toBeGreaterThan(0);
    expect(cited).toEqual(await ids('.sources-list li', 'id'));
    const cite = page.locator('main a.cite').first();
    const target = String(await cite.getAttribute('href'));
    await cite.click();
    await expect(page.locator(target)).toBeFocused();
  });

  test('a double-tap moves on one screen, not two', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 800 });
    await page.goto(`/${sim.file}`);
    await page.getByRole('button', { name: 'Start the Full version' }).dblclick();
    await expectScreen(page, 'story1');
    await page.locator('#story1 > .btn').dblclick();
    await expectScreen(page, 'questions1');
  });

  test('Esc closes the phone menu before it pauses', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await start(page, sim);
    const menu = page.getByRole('button', { name: 'Menu' });
    await menu.click();
    await page.keyboard.press('Escape');
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await expect(page.locator('#simPauseMenu')).toBeHidden();
    await page.keyboard.press('Escape');
    await expect(page.locator('#simPauseMenu')).toBeVisible();
  });
});

test.describe('Dyscalculia simulation details', () => {
  const sim = SIMS[2];

  // Force a swap chance on every tick and record each time the operator changes.
  async function recordSwaps(page, ms) {
    return page.evaluate(async (ms) => {
      Math.random = () => 0.01;
      const op = document.getElementById('operatorEl');
      const original = op.dataset.original;
      const times = [];
      let swapped = false;
      const obs = new MutationObserver(() => {
        const isSwapped = op.textContent !== original;
        if (isSwapped && !swapped) times.push(performance.now());
        swapped = isSwapped;
      });
      obs.observe(op, { childList: true, characterData: true, subtree: true });
      await new Promise((r) => setTimeout(r, ms));
      obs.disconnect();
      return times;
    }, ms);
  }

  for (const level of ['mild', 'medium', 'high']) {
    test(`symbol swaps never exceed 3 per second (${level})`, async ({ page }) => {
      await start(page, sim);
      await page.locator('#intensitySelect').selectOption(level);
      const times = await recordSwaps(page, 3000);
      expect(times.length).toBeGreaterThan(2); // the effect is still there
      expectAtMostPerSecond(times, 3);
    });
  }

  test('calmer version: at most 2 symbol swaps per second', async ({ page }) => {
    await start(page, sim, 'calm');
    await page.locator('#intensitySelect').selectOption('high');
    const times = await recordSwaps(page, 3000);
    expect(times.length).toBeGreaterThan(0);
    expectAtMostPerSecond(times, 2);
  });

  test('all six rounds work by keyboard, Next waits for the right answer, and nothing restarts after the end', async ({ page }) => {
    await start(page, sim);
    const nextButton = page.locator('#nextTaskBtn');
    for (let round = 0; round < 6; round++) {
      await expect(page.locator('#simTaskArea h2')).toBeFocused();
      await expect(nextButton).toHaveAttribute('aria-disabled', 'true');
      const marker = await page.locator('#simTaskArea').innerHTML();
      await nextButton.focus();
      await page.keyboard.press('Enter');
      await expect(page.locator('#simTaskArea h2')).toBeVisible(); // still in the same round
      expect((await page.locator('#simTaskArea p strong').first().textContent()) || '').toBe((marker.match(/Round \d of 3/) || [])[0]);
      const options = page.locator('#simTaskArea .option');
      // Try each answer until Next is available.
      for (let i = 0; i < 3 && (await nextButton.getAttribute('aria-disabled')); i++) {
        await options.nth(i).focus();
        await page.keyboard.press('Enter');
        await expect(options.nth(i)).toHaveAttribute('aria-pressed', 'true');
      }
      await expect(page.locator('#taskFeedback')).toContainText('Correct');
      await nextButton.focus();
      await page.keyboard.press('Enter');
    }
    await expect(page.locator('#reflection-h')).toBeFocused();
    await expect(page.locator('#reflection')).toContainText('This simulation is an approximation');
    await expect(page.locator('#screens')).toBeHidden();
    await expectNoAxeViolations(page);
    await page.keyboard.press('Escape');
    await page.getByRole('button', { name: 'Resume' }).click();
    expect(await page.evaluate(() => eval('animationTimerId'))).toBeNull();
  });

  test('Esc pause stops the symbol swapping', async ({ page }) => {
    await start(page, sim);
    await page.locator('#intensitySelect').selectOption('high');
    await page.keyboard.press('Escape');
    const times = await recordSwaps(page, 1000);
    expect(times).toEqual([]);
  });

  test('each group of dots has a screen-reader label that matches its dots and Roman numeral', async ({ page }) => {
    await start(page, sim);
    // The options are random, so draw the task several times.
    for (let draw = 0; draw < 10; draw++) {
      await page.evaluate(() => eval('renderQuantityMatchingTask()'));
      const groups = page.locator('.dot-group');
      await expect(groups).toHaveCount(3);
      for (let i = 0; i < 3; i++) {
        const dots = await groups.nth(i).locator('.dot').count();
        const sign = (await groups.nth(i).locator('.modifier-sign').textContent()) === '+' ? 'plus' : 'minus';
        const roman = await groups.nth(i).locator('.modifier-roman').textContent();
        await expect(groups.nth(i)).toHaveAccessibleName(`${dots} ${dots === 1 ? 'dot' : 'dots'}, ${sign} ${roman}`);
      }
    }
    await expectNoAxeViolations(page);
  });
});

// The ADHD and dyscalculia simulations used to be locked to one screen, which cut them off on phones.
for (const sim of [SIMS[0], SIMS[2]]) {
  for (const size of ['100%', '200%']) {
    test(`${sim.name} simulation fits a 360px phone at ${size} text, and every control can be reached`, async ({ page }) => {
      await page.setViewportSize({ width: 360, height: 740 });
      await page.goto(`/${sim.file}`);
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      await page.locator('[data-start="standard"]').click();
      await sim.started(page);
      if (sim.name === 'Dyscalculia') await page.evaluate(() => { document.querySelectorAll('.symbol-expression span').forEach((s, i) => { if (i !== 1) s.textContent = 'XXVIII'; }); });
      const over = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      expect(over).toBeLessThanOrEqual(0);
      for (const control of await page.locator('#screens').locator('button, select').all()) {
        await control.focus();
        await expect(control).toBeInViewport({ ratio: 0.9 });
        // Not hidden behind the control bar either.
        expect(await control.evaluate((e) => {
          const r = e.getBoundingClientRect();
          return e.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2));
        }), (await control.textContent()) || '').toBe(true);
      }
    });
  }
}

test('each simulation says it can stop: the controls stay in view while the task runs', async ({ page }) => {
  for (const sim of SIMS) {
    for (const size of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
      await page.setViewportSize(size);
      await start(page, sim);
      await expect(page.locator('#pauseBtn')).toBeInViewport({ ratio: 1 });
      if (sim.name === 'ADHD') await expect(page.locator('#muteBtn')).toBeInViewport({ ratio: 1 });
    }
  }
});

// Headings that only a script focuses get focus for screen readers but show no box. Controls keep their outline.
for (const sim of SIMS) {
  test(`${sim.name}: focused headings show no outline, and every kind of control still does`, async ({ page }) => {
    await start(page, sim);
    await page.keyboard.press('Tab'); // keyboard use, so :focus-visible applies
    const outlineOf = (locator) => locator.evaluate((/** @type {HTMLElement} */ el) => {
      el.focus();
      const s = getComputedStyle(el);
      return { focused: document.activeElement === el, visible: el.matches(':focus-visible'), box: s.outlineStyle !== 'none' && parseFloat(s.outlineWidth) > 0 };
    });
    // Show every screen, including the reflection, so all the headings and controls can take focus.
    const controls = {
      ADHD: ['#answer-buttons button', '#pauseBtn', '#intensitySelect', '#reflection .btn', '#reflection a.cite'],
      Dyslexia: ['#story1 .btn', '#simBar .btn', '#questions1 input', '#reflection .btn', '#reflection a.cite'],
      Dyscalculia: ['#simTaskArea .option', '#pauseBtn', '#intensitySelect', '#reflection .btn', '#reflection a.cite'],
    }[sim.name] || [];
    await page.evaluate(() => document.querySelectorAll('main [hidden]').forEach((e) => { /** @type {HTMLElement} */ (e).hidden = false; }));
    const headings = page.locator('main h2[tabindex="-1"]');
    expect(await headings.count()).toBeGreaterThan(1);
    for (let i = 0; i < await headings.count(); i++) {
      expect(await outlineOf(headings.nth(i)), `heading ${i}`).toEqual({ focused: true, visible: true, box: false });
    }
    for (const c of controls) {
      expect(await outlineOf(page.locator(c).first()), c).toEqual({ focused: true, visible: true, box: true });
    }
  });
}

test('dyscalculia simulation: plain instructions and feedback in both tasks', async ({ page }) => {
  const sim = SIMS[2];
  await start(page, sim);
  const task = page.locator('#simTaskArea');
  const feedback = page.locator('#taskFeedback');
  const old = /operator|expression|modifier|resulting quantity/i;
  // Press a wrong answer, then the right one.
  const answerBoth = async (/** @type {string} */ wrong) => {
    const options = task.locator('.option');
    let sawWrong = false;
    for (let i = 0; i < 3 || !sawWrong; i++) {
      await options.nth(i % 3).click();
      const text = (await feedback.textContent()) || '';
      expect(text).not.toMatch(old);
      if (text === wrong) sawWrong = true;
      else expect(text).toMatch(/^Correct\./);
    }
  };
  await expect(task).toContainText('The math symbol may change for a moment, then change back. Use the original symbol, the one you see most of the time.');
  await expect(task).not.toContainText(old);
  await answerBoth('Not quite. Use the original symbol, the one you see most of the time.');
  await page.evaluate(() => eval('renderQuantityMatchingTask()'));
  await expect(task).toContainText('Count the dots in each box. Then add or subtract the Roman numeral. Pick the box with the highest total.');
  await expect(task).not.toContainText(old);
  await answerBoth('Not quite. Count the dots in each box again. Then add or subtract the Roman numeral.');
});

for (const file of ['simulations.html', 'real-voices.html']) {
  test(`${file}: no sideways scroll on a 360px phone, at normal and 200% text size`, async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto(`/${file}`);
    for (const size of ['100%', '200%']) {
      await page.evaluate((s) => { document.documentElement.style.fontSize = s; }, size);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), size).toBeLessThanOrEqual(0);
    }
  });
}

function expectAtMostPerSecond(times, max) {
  for (let i = 0; i < times.length; i++) {
    const inWindow = times.filter((t) => t >= times[i] && t < times[i] + 1000).length;
    expect(inWindow, `events at ${times.map((t) => Math.round(t)).join(', ')}`).toBeLessThanOrEqual(max);
  }
}
