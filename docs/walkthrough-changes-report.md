# Changes from Lorenzo's walkthrough

December 23, 2026. All seven groups of changes are made and committed. Nothing is pushed.

## Decisions for Lorenzo

1. **"Public schools" isn't in the sources.** You approved saying that public schools evaluate children for free. The fact-checker found that neither source [70] nor [107] says "public". dyslexia.html now says families can get a free evaluation at school [70], and that for a child in private school they should check whether that applies [107]. **Decided: keep this wording (Lorenzo, December 23, 2026).** Using "public" would need a source that says it.
2. **Is the light blue right?** The simulations use the site's navy with one new color, `#E1EBF8`. Recommend yes, after you see it on your own screen.
3. **Still open from the ship-check report:** the sharing picture and tab icon (2, left for later), whether docs/ stays public (3), saying how long each simulation takes (9), and easier wording on the hardest pages (10).

## What changed

**Simulation cards.** The pictures and the icon are gone from the home page, simulations.html and the ADHD, dyslexia and dyscalculia pages. All nine cards have the same layout: text on the left, button on the right, stacked on a phone. The three picture files are deleted.

**Myth or fact cards.** All 26 cards on six pages say "Correct!" or "Incorrect.", then "You chose: ...", then the correct answer if the choice was wrong. The explanation is the same as before, apart from the two cards under "Ship-check decisions". No correct answer changed. Screen readers get the result when the card turns, and again when someone goes back to an answered card with Previous or Next.

**Blue simulations.** The banner, task area, reflection, links and accents are navy and light blue on all three simulation pages. The ADHD pop-ups keep their colors.

**Always start at the top.** Every new screen opens at the top of the page with the menu and title in view, and focus moves to the new heading without scrolling. While a task runs, the banner is a slim strip. Opening or closing the pause menu or an interruption doesn't move the page.

**One full reflection in each simulation.** The short and full versions are merged. Dyscalculia has its own, written from checked facts. `sim-adhd.html#reflection`, `sim-dyslexia.html#reflection` and `sim-dyscalculia.html#reflection` open the reflection without starting anything, and it can be read without JavaScript. The two old reflection pages send people to the new addresses. Every footer lists all three.

**Dyslexia start screen.** "Skip to the reflection" is gone from the start screen and still in the controls.

**Ship-check decisions**
- 4: the links say "Go to the Real Voices page".
- 5: all four wording changes are made. The second differs from what you approved (see decision 1 above).
- 6: the National Institute of Mental Health fact is A69 in docs/facts.md, and its view is on the ADHD evaluation page. The Gaps note is corrected.
- 7: consent is false on all four placeholder stories.
- 8: both simulations show Mild, Medium and Strong. The strength of each level is the same as before.

## Fact-check

The fact-checker reported only, and changed nothing itself. It found no wrong numbers or citations. It asked for seven small fixes in the reflections, and all are made:
- two sentences too close to the source's own words
- one that said "telling apart" where the source says "identify"
- three inaccurate details about the simulations themselves
- a missing "It isn't a test" line for dyslexia

Its final reread was clean. It used the saved copies of the sources, and source [85] is saved as an abstract only. I also compared the merged text with the old reflection pages, and no important limit was lost.

## Test results

| Check | Result |
| --- | --- |
| `npm test` | Exit code 0, 309 passed |
| WebKit, Safari's engine | 250 passed |
| Firefox | 249 passed, 1 failed. It is the known failure from the ship-check report: the accessibility checker crashes Playwright's Firefox on the ADHD simulation's last screen. The same reflection passes that check in Firefox at its own address |
| Page checks (accessibility, keyboard, 360px, 200% text) on 14 changed pages | All passed |
| Links on the five pages whose sources changed | None broken. 10 block automated checks |
| All three simulations, start to finish, 1440px and 390px | Every screen opened at the top, with focus on the new heading or question |

WebKit found one real problem: opening the pause menu moved the page behind it by 39 pixels on a phone-sized screen. That is fixed and tested.

## Test changes

Changed, because the prompt changed what they expect:
- **deck, myth-fact and other-learning-differences:** the result says "Correct!" or "Incorrect." instead of "It's a myth.", and names the correct answer after a wrong one.
- **simulations:** the end shows the full reflection, not a short one with a link. Skip isn't on the start card. The citations test opens `#reflection`, because it used that button. The dyscalculia reflection has a new ID.
- **simulations:** the two tests of the old reflection pages moved to a new file, reflections. One check went with the old pages: the ADHD page's "Back to the ADHD simulation" link, because the reflection is now in the simulation.
- **real-voices:** the new link text and addresses.
- **pages.js and tools/check-site.js:** leave out the two redirect pages. They have their own test. The footer and sideways-scroll tests check the new reflection addresses instead.

Stricter than before:
- The dyslexia controls must stay in view while a task runs, as in the other two.
- All four placeholder stories must have consent set to false.
- Simulation cards must have no picture.

New:
- **deck:** every choice on every card, right and wrong, and what Previous and Next announce. The list of correct answers is written into the test.
- **top-of-page:** every new screen in all three simulations at 1440px and 390px, plus dialogs that must not move the page, double-clicks, the intensity names and the blue colors.
- **reflections:** the three `#reflection` addresses, reading without JavaScript, the footer links, the Back button, 200% text and the old links.

No test about safety, flash limits, pausing, sound, consent or accessibility was loosened. While editing, I cut eight unrelated tests and a helper used by the flash-limit tests by mistake. The next run failed, and I put them all back before committing.

## My choices

- The dyslexia control bar now stays in view at the bottom of the window, like the other two.
- The banner is full size again for the reflection.
- A second click within 0.4 seconds of a new screen is ignored, so a double-click can't press something on the next screen.
- Reset moves keyboard focus to the task heading.
- "Read about ADHD", "Read about dyslexia" and "Read about dyscalculia" are buttons at the end of each reflection.
- The dyslexia cards keep their extra paragraph saying the symbols don't show what people with dyslexia see, so they are a little taller.
- The old reflection pages redirect without JavaScript.
- I removed styles nothing used any more and updated the design rules in the design-review skill.

## Not checked

- A real screen reader, a real phone, the Safari app, or how the classroom noise sounds.
- On a very short screen, or a phone with enlarged text, the controls sit below the task instead of staying in view. That is how it worked before.

## Screenshots

In screenshots/, which stays on this computer. Each name ends in `-1440.png` or `-390.png`.
- `walkthrough-cards-` index, simulations, adhd, dyslexia, dyscalculia
- `walkthrough-myth-card1-myth`, `walkthrough-myth-card2-myth`, `walkthrough-myth-card3-complicated`
- `walkthrough-adhd-` start-card, 1 to 4, reflection, reflection-full
- `walkthrough-dyslexia-` start-card, 1, after-story1, after-questions1, after-code, after-story2, after-questions2, reflection-full
- `walkthrough-dyscalculia-` start-card, 1 to 6, reflection, reflection-full
