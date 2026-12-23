// @ts-check
// Firefox and WebKit (Safari's engine), for the full ship-check only:
// npm run test:firefox, then npm run test:webkit (see tools/test-webkit).
// The normal npm test uses playwright.config.js and stays Chromium only.
const { defineConfig, devices } = require('@playwright/test');
const base = require('./playwright.config.js');

module.exports = defineConfig({
  ...base,
  testMatch: ['smoke.spec.js', 'accessibility.spec.js', 'deck.spec.js', 'simulations.spec.js', 'real-voices.spec.js', 'reflections.spec.js', 'top-of-page.spec.js'],
  projects: [
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
