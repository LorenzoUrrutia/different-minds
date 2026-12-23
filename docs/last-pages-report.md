# Last six pages: rebuild report

December 23, 2026. Lorenzo reviewed the six pages and approved them with four fixes, which are made. Every page on the site now has the new design.

## The four fixes after the review

1. **reflection-dyslexia.html** is about half as long. It keeps every credit and hedge on what stayed. Sources [1], [1b] and [80] left the page with the text that cited them.
2. **The dyscalculia instructions and feedback** are in plain words. For the changing symbols, the page says to use "the original symbol, the one you see most of the time". That is true at every intensity: a wrong symbol shows for at most 0.2 seconds, then changes back. In 25 seconds at each setting, the original was on screen 82% to 98% of the time.
3. **"Question 1 of 4"** is above each problem in the ADHD simulation. It is part of the text that gets keyboard focus, so screen readers read it with each new question.
4. **Headings that only a script focuses** no longer show a black box, in all three simulations. They still get focus. Buttons, links, answers and menus keep their outline. The ADHD problem text lost its box too (Lorenzo, December 23, 2026). It keeps the brief outline in the ADHD color after an interruption, which is part of the task.

Fact S3 in docs/facts.md has the corrected credit too. The two simulation pictures were retaken, because the old ones showed the old wording.

The fact-checker read the shortened page and S3 once. It found nothing false and asked for three small wording fixes: say that dyslexia is what may affect well-being, tie the reading steps to decoding, and "they cite" in S3. All three are made as it wrote them.

## Checks

| Check | Result |
| --- | --- |
| `npm test` | Exit code 0, 273 passed |
| 18 finished pages, before and after, at 1440px and 390px | 0 pixels different. Measured before the new simulation pictures went on the home, ADHD and dyscalculia pages and before one credit was corrected on the dyscalculia page. Nothing else on them has changed since, except that the dyslexia simulation lost the box around its headings |
| axe on the six pages, 1440px and 390px | No problems. The simulations were also checked while running, paused and at the end |
| Dyscalculia simulation, old and new played side by side | All 12 runs identical, apart from the plainer wording |
| ADHD simulation, old and new played side by side | Same in all 12 runs, apart from the new question count and moments that landed up to 0.1 second earlier or later. Two runs of the old version differ in the same way |
| Links on the six pages | None broken. 19 of 21 source pages opened. The two International Dyslexia Association pages refuse automated requests (error 403), so open those two by hand |
| Fact-checker | No wrong facts. Its wording and citation findings are fixed. See below |

`tools/check-page.js` still prints two kinds of false alarm: it can't follow links such as `real-voices.html?condition=adhd` (three pages), and it expects more than two tab stops on a simulation's start screen (two pages). The finished dyslexia simulation gives the second one too.

Not checked: a real screen reader, a real phone, Safari, Firefox, or how the classroom noise sounds.

## The pages

- **simulations.html**: one card per simulation, in the topic colors, with a link to its topic page. The approximation note stays at the top. It uses new pictures of the ADHD and dyscalculia simulations.
- **real-voices.html**: says stories are coming and that each will be shared only with the person's permission. No cards, filters or bracketed text show while the data has only placeholders. When a real story is added, the cards and filters come back. The disabled Share button is gone; the page says there's no way to send in a story yet.
- **sim-adhd.html**: new design. It ends with a short reflection on the same page and a link to the full one.
- **reflection-adhd.html**: rewritten from checked facts, with the December 16 decisions, one "imagine" paragraph and a section on what the simulation can't show.
- **sim-dyscalculia.html**: new design, with a shorter reflection that keeps every credit and limit. It has numbered citations and Read more.
- **reflection-dyslexia.html**: a fuller version of the reflection in the simulation, in different words, with a direct link to the simulation. Shortened after the review.

The reflections are now part of the page, so they no longer cover the menu on a phone.

## Behavior compared with the live version

Both simulations were played from start to finish at every intensity, in the standard and calmer versions, at 1440px and 390px. The questions, answers, timing, intensity levels, sound volume, pausing, shake and calmer versions match. The differences are below.

### ADHD simulation
Asked for:
- It ends with a reflection on the same page. The live version goes to reflection-adhd.html.
- "Snapchat", "Messi", "Quizlet" and "YouTube" are replaced with generic wording. No answer changed.
- "Question 1 of 4" is above each problem.
- Reset always starts at question 1. In the live version, pressing it within 0.2 seconds of an answer starts you on question 2.

Came with the new design:
- The page scrolls. The live version is locked to one screen and can cut text off.
- Start brings the task to the top. Keyboard focus moves to each new question; it used to get lost.
- The shake moves the parts of the page, including the header and footer, instead of the page as a whole.
- Pop-up text on a phone is 16px, up from 13.6px.
- The brief highlight around a question is an outline with no background color. The interruption card's text is left-aligned.
- On a phone the control bar takes two rows, and Esc closes an open menu first.
- The start card says it is an approximation. The description for screen readers now mentions the short blur after an interruption, which the live version also has.

Left as it was:
- An answer pressed just before pausing still counts. If it was the last answer, the pause menu stays open over the reflection until you resume.

### Dyscalculia simulation
- The instructions and feedback are in plainer words. The task is the same.
- Start scrolls to the task, and Next moves keyboard focus to the new heading.
- A Next button that isn't available yet can be reached with Tab, and screen readers hear that it's unavailable. They also hear which answer is chosen.
- The controls appear after Start, stay in view, and take two rows on a phone.
- Each group of dots has a screen-reader label, such as "9 dots, minus IV". The live version has none, so its dots can't be counted without seeing them.
- The dots and problems are burnt orange.
- A double-click on Finish no longer skips past the reflection. There is a "Start the simulation again" button.
- Esc closes an open phone menu first.

## Fact-checker

It read 201 sentences, image descriptions and source entries against docs/facts.md and the saved sources. It found no wrong numbers, ages, years or source numbers, and no serious problems. It did not open the live source pages.

Fixed after the first read:
- reflection-dyslexia.html had one sentence copied word for word from Understood without quotation marks.
- reflection-adhd.html had "Not every child with ADHD has trouble with these skills" next to the wrong source. It now cites [66].
- reflection-adhd.html left out "many people with ADHD" from the A62 wording.
- Four sentences were looser than their source: effort and hyperfocus on the ADHD reflection, the signs in the "imagine" paragraph and an unexplained "reading fluency" on the dyslexia one.
- Nine cited sentences were too close to the source's wording and were reworded.
- The ADHD simulation said shaking was added even for people who chose the calmer version.

On the second read it asked for two small fixes: "children with ADHD" in place of an unclear "them", and "or they may always keep away from it" to match the source. Both were made exactly as it wrote them. It said it didn't need to read them again.

No page cites a ⚠ source.

## Test changes

Replaced because they looked for the old pages:
- real-voices.spec.js: the test that expected placeholder cards now checks that the data has only the four placeholders and that none of them show.
- real-voices.spec.js: the three "end of the simulation links to Real Voices" tests keep their link checks, and use test stories to check the filter, because the real page has none.
- other-learning-differences.spec.js: "the logo never covers a nav link" looked for the old menu. It is now "nothing covers the menu", on four pages at four widths.

Made stricter:
- simulations.spec.js: the calmer ADHD test checks every part of the page for shaking, and checks that the standard version does shake.

Added:
- Real Voices: the empty page, placeholders staying hidden when a real story is added, and the message shown when stories fail to load.
- ADHD simulation: the new ending, sound off and nothing restarting after it, an interruption that is open at the end, keyboard focus, "Question 1 of 4", Reset right after an answer, and no brand names in the 16 messages.
- ADHD reflection: the decided wording, the limits and the links. Dyslexia reflection: the link to the simulation and what it leaves out.
- Dyscalculia simulation: all six rounds with the keyboard, the screen-reader label on each group of dots, and the plain instructions and feedback.
- All three simulations: focused headings show no box, and each kind of control still does. The ADHD problem text shows none either, and keeps its highlight.
- Both simulations: no sideways scroll and every control reachable at 360px, at normal and 200% text.

No test about safety, flash limits, pausing, sound, consent or accessibility was removed or loosened.

## Shared design

Committed in 4c4045d: the simulation task, control bar, pop-ups, interruption card, dot groups and Real Voices cards in design.css, and their rules in the design-review skill.

Fixed afterwards in design.css:
- The Intensity control, long Roman numeral problems and the interruption heading fit on a phone at 200% text.
- The dot boxes keep the size they have in the live version.
- The Real Voices "what helps" list shows its bullets.

## My choices

- The new pictures have their own files, img/sim-adhd-new.png and img/sim-dyscalculia-new.png. The old files are still there.
- "New Snapchat from Messi" became "New photo message from a friend", and the Quizlet message became "Team chat: Link to the vocab flashcards". "YouTube video" became "video".
- For hyperfocus I used a narrower sentence that docs/facts.md already supports, instead of adding a definition.
- js/voices-data.js is unchanged.

## Files no page uses anymore

Nothing was deleted.
- style.css
- js/myth-fact.js
- What-is-ADHD.jpg.webp
- img/sim-adhd.png and img/sim-dyscalculia.png, the old simulation pictures
- The logo code in js/site.js. The rest of that file is still used on every page.

The design-review and topic-page skills, and CLAUDE.md, still mention style.css. Update them if you delete it.

## Decisions for Lorenzo

1. **Use the new simulation pictures on the home, ADHD and dyscalculia pages?** Decided yes, December 23, 2026. Done on all three pages, with new picture descriptions on the home page.
2. **Add screen-reader text for the dots, such as "9 dots, minus IV"?** Decided yes, December 23, 2026. Done, with a test. Not tried with a real screen reader.
3. **Fix the ADHD Reset bug?** Decided yes, December 23, 2026. Done, with a test that fails without the fix.
4. **Correct the credit "A 2019 summary" in fact C47 and on the dyscalculia page card "People with dyscalculia can learn math"?** Decided yes, December 23, 2026. Both now say "the authors of a 2019 article on the German clinical guideline". So does fact S3.
5. **How will stories be collected, and how will permission be recorded, including a parent's or guardian's for anyone under 18?** Decide this before adding any way to send one in.
6. **Keep the four placeholder entries in js/voices-data.js?** Recommend keeping them until the first real story, then deleting them. Visitors don't see them on the page, but the file itself is public.
7. **Keep the "Hear from people with..." links while there are no stories?** Recommend yes. The text next to them says stories are coming.
8. **Add "Question 1 of 4" to the ADHD simulation?** Decided yes, December 23, 2026. Done, with a test.
9. **Make the dyscalculia instructions plainer** ("Roman numeral modifier", "intended expression")? Decided yes, December 23, 2026. Done, with a test.
10. **Clean up later?** Delete the unused files above, unused code in js/sim-dyscalculia.js, and the 12 stray screenshots named `*.html-rebuilt-*`, which I made by mistake.

## Screenshots

In screenshots/, each at 1440, 390 and 390-200text:
- simulations-rebuilt-, real-voices-rebuilt-, reflection-adhd-rebuilt-, reflection-dyslexia-rebuilt-
- sim-adhd-rebuilt-start-, -running-, -interruption-, -pause-, -reflection-
- sim-dyscalculia-rebuilt-1440-, -390- and -390-200text-, each followed by 1-start, 2-symbols, 3-paused, 4-dots, 5-end, 6-end-full

The new pictures in place: index-new-pictures-, adhd-new-pictures- and dyscalculia-new-pictures-, each at 1440 and 390.

The corrected credit: dyscalculia-credit-card- at 1440, 390 and 390-200text.

The dyslexia simulation without the heading box: sim-dyslexia-no-heading-box- at 1440 and 390.

## Workers

| Worker | Pages | Tokens | Time |
| --- | --- | --- | --- |
| 1 | simulations, real-voices | 159,000 | 2.3 minutes |
| 2 | sim-adhd, reflection-adhd | 223,000 | 6 minutes |
| 3 | sim-dyscalculia, reflection-dyslexia | 289,000 | 7 minutes |

No worker edited another's files.
