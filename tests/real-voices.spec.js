// @ts-check
// Real Voices page: consent filtering, condition filters, "Read more" toggles,
// and the links into the page from the end of each simulation.
const { test, expect } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const pages = require('./pages');

// Test stories, served in place of js/voices-data.js.
const TEST_STORIES = [
  { id: 'shown-adhd', name: 'Sam Example', showName: 'first', ageOrRole: 'parent', conditions: ['adhd'],
    quote: 'Quote A', fullStory: 'Para one.\n\nPara two.', whatHelps: ['Help A1', 'Help A2'], strength: 'Strength A',
    consent: true, consentDate: '2026-01-02' },
  { id: 'shown-dyslexia', name: 'Alex Full Name', showName: 'full', ageOrRole: 'teacher', conditions: ['dyslexia', 'adhd'],
    quote: 'Quote B', whatHelps: 'Help B', strength: 'Strength B', consent: true, consentDate: '2026-01-03' },
  { id: 'shown-anon', name: 'Hidden Name', ageOrRole: 'student', conditions: ['dyscalculia'],
    quote: 'Quote C', strength: 'Strength C', consent: true, consentDate: '2026-01-04' },
  { id: 'no-consent', name: '', ageOrRole: 'student', conditions: ['adhd'], quote: 'NO CONSENT QUOTE',
    consent: false, consentDate: '2026-01-05' },
  { id: 'consent-no-date', name: '', ageOrRole: 'student', conditions: ['adhd'], quote: 'NO DATE QUOTE', consent: true },
  { id: 'consent-string', name: '', ageOrRole: 'student', conditions: ['adhd'], quote: 'STRING CONSENT QUOTE',
    consent: 'true', consentDate: '2026-01-06' },
  { id: 'html-text', name: '', ageOrRole: 'student', conditions: ['other'], quote: '<img src=x onerror="window.__xss=1">',
    consent: true, consentDate: '2026-01-07' },
];

async function openWithTestStories(page, query = '') {
  await page.route('**/js/voices-data.js', (route) =>
    route.fulfill({ contentType: 'application/javascript', body: `window.REAL_VOICES = ${JSON.stringify(TEST_STORIES)};` }));
  await page.goto(`/real-voices.html${query}`);
}

const cards = (page) => page.locator('.voices-grid-item:not([hidden]) .voice-card');

test('only stories with consent and a consent date are shown, as text', async ({ page }) => {
  await openWithTestStories(page);
  await expect(cards(page)).toHaveCount(4);
  await expect(page.getByText('NO CONSENT QUOTE')).toHaveCount(0);
  await expect(page.getByText('NO DATE QUOTE')).toHaveCount(0);
  await expect(page.getByText('STRING CONSENT QUOTE')).toHaveCount(0);
  // Story text is never run as HTML.
  await expect(page.getByText('<img src=x onerror="window.__xss=1">')).toBeVisible();
  // @ts-ignore
  expect(await page.evaluate(() => window.__xss)).toBeUndefined();
});

test('names: first name only, full name, or Anonymous by default', async ({ page }) => {
  await openWithTestStories(page);
  await expect(page.getByRole('heading', { name: 'Sam, parent' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Alex Full Name, teacher' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Anonymous, student' }).first()).toBeVisible();
  await expect(page.getByText('Example')).toHaveCount(0);
  await expect(page.getByText('Hidden Name')).toHaveCount(0);
});

test('a visitor filters stories by condition with the keyboard', async ({ page }) => {
  await openWithTestStories(page);
  const all = page.getByRole('button', { name: 'All' });
  const adhd = page.getByRole('button', { name: 'ADHD' });
  const dyscalculia = page.getByRole('button', { name: 'Dyscalculia' });
  await expect(all).toHaveAttribute('aria-pressed', 'true');
  await expect(page.locator('#voices-status')).toHaveText('Showing 4 stories.');

  // Tab from All to ADHD and press Enter.
  await all.focus();
  await page.keyboard.press('Tab');
  await expect(adhd).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(adhd).toHaveAttribute('aria-pressed', 'true');
  await expect(all).toHaveAttribute('aria-pressed', 'false');
  // A story tagged with two conditions shows under both.
  await expect(cards(page)).toHaveCount(2);
  await expect(page.locator('#voices-status')).toHaveText('Showing 2 stories about ADHD.');
  await expect(page).toHaveURL(/\?condition=adhd$/);

  // Space works too.
  await dyscalculia.focus();
  await page.keyboard.press('Space');
  await expect(cards(page)).toHaveCount(1);
  await expect(page.locator('#voices-status')).toHaveText('Showing 1 story about Dyscalculia.');

  // "Other" shows stories tagged with any other learning difference.
  await page.getByRole('button', { name: 'Other' }).click();
  await expect(cards(page)).toHaveCount(1);
  await expect(page.locator('#voices-status')).toHaveText('Showing 1 story about other learning differences.');
  await expect(page).toHaveURL(/\?condition=other$/);

  await all.click();
  await expect(cards(page)).toHaveCount(4);
  await expect(page).toHaveURL(/real-voices\.html$/);
});

test('"Read more" expands the full story and is announced as expanded', async ({ page }) => {
  await openWithTestStories(page);
  const card = page.locator('.voice-card', { hasText: 'Quote A' });
  // Found by class: its name changes from "Read more" to "Show less" when opened.
  const toggle = card.locator('.voice-toggle');
  await expect(toggle).toHaveText('Read more');
  const full = card.locator('.voice-full-story');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(toggle).toHaveAccessibleDescription('Sam, parent');
  await expect(full).toBeHidden();
  expect(await toggle.getAttribute('aria-controls')).toBe(await full.getAttribute('id'));

  await toggle.focus();
  await page.keyboard.press('Enter');
  await expect(toggle).toHaveAttribute('aria-expanded', 'true');
  await expect(toggle).toHaveText('Show less');
  await expect(full).toBeVisible();
  await expect(full.locator('p')).toHaveText(['Para one.', 'Para two.']);

  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  expect(results.violations.map((v) => v.id)).toEqual([]);

  await page.keyboard.press('Space');
  await expect(toggle).toHaveAttribute('aria-expanded', 'false');
  await expect(full).toBeHidden();

  // A story without a full story has no "Read more" button.
  await expect(page.locator('.voice-card', { hasText: 'Quote B' }).getByRole('button')).toHaveCount(0);
});

test('the shipped data file has only obvious placeholders, including one under Other', async ({ page }) => {
  await page.goto('/real-voices.html');
  await expect(cards(page)).toHaveCount(4);
  for (const quote of await page.locator('.voice-quote').allTextContents()) {
    expect(quote.trim()).toMatch(/^\[Placeholder: .+\]$/);
  }
  await page.getByRole('button', { name: 'Other' }).click();
  await expect(cards(page)).toHaveCount(1);
  await expect(cards(page).locator('.voice-quote')).toHaveText('[Placeholder: student quote about dysgraphia]');
});

for (const [file, condition, label] of [
  ['reflection-adhd.html', 'adhd', 'ADHD'],
  ['reflection-dyslexia.html', 'dyslexia', 'dyslexia'],
  ['sim-dyscalculia.html', 'dyscalculia', 'dyscalculia'],
]) {
  test(`the end of the ${condition} simulation links to Real Voices filtered to ${condition}`, async ({ page }) => {
    await page.goto(`/${file}`);
    const link = page.getByRole('link', { name: `Hear from people with ${label}`, includeHidden: true });
    await expect(link).toHaveAttribute('href', `real-voices.html?condition=${condition}`);
    await page.goto(`/${await link.getAttribute('href')}`);
    await expect(page.locator(`.voices-filter[data-condition="${condition}"]`)).toHaveAttribute('aria-pressed', 'true');
    const shown = page.locator('.voices-grid-item:not([hidden])');
    expect(await shown.count()).toBeGreaterThan(0);
    for (const conditions of await shown.evaluateAll((items) => items.map((i) => i.getAttribute('data-conditions')))) {
      expect((conditions || '').split(' ')).toContain(condition);
    }
  });
}

test('the dyscalculia link stays in the reflection after the simulation ends', async ({ page }) => {
  await page.goto('/sim-dyscalculia.html');
  await page.getByRole('button', { name: 'Start', exact: true }).click();
  // Run the page's own end-of-simulation code, which rewrites the reflection text.
  await page.evaluate(() => { /* @ts-ignore */ showReflection(); });
  await expect(page.locator('#reflectionCard')).toBeVisible();
  await expect(page.getByRole('link', { name: 'Hear from people with dyscalculia' })).toBeVisible();
});

test('every page with the main nav links to Real Voices', async ({ page }) => {
  for (const file of pages) {
    await page.goto(`/${file}`);
    const nav = page.locator('nav.topnav');
    if (!(await nav.count())) continue; // the simulations themselves have no nav
    await expect(nav.getByRole('link', { name: 'Real Voices' }), file).toHaveAttribute('href', 'real-voices.html');
  }
});
