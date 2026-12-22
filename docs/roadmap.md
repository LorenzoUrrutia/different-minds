# Different Minds roadmap

Work top to bottom, one item at a time. Mark items [x] when done, with the commit.

## Phase 1: Faster, safer setup
- [x] Connectors: Claude in Chrome for sources that block automated access (f5a0aa8, 6466307, 0742c0f, b47aad3; tested December 9, 2026 on the IDA dysgraphia page); ~~install poppler~~ PDFs done with pypdf via tools/pdf-to-text (c91ee91, 2b52aa6)
- [x] Hooks and permissions: block push, delete and test-expectation changes without approval (08d7503, 198e77b; npm test hook tested December 9, 2026: exit 0 when tests pass, exit 2 when one fails)
- [ ] Later: update macOS, then brew install poppler and switch tools/pdf-to-text to pdftotext.

## Phase 2: Fact audit of every page (done December 16, 2026)
For each page: list every factual claim, check whether it matches a checked fact in docs/facts.md, and plan research batches in docs/audit-plan.md. Nothing is removed until research is done.
- [x] ADHD facts and pages (adhd, adhd-eval, adhd type pages, executive-function)
- [x] Dyslexia facts and pages (dyslexia, dyslexia-eval, dyslexia-spectrum)
- [x] Dyscalculia facts and pages (dyscalculia, dyscalculia-eval, dyscalculia-symptoms)
- [x] Shared facts (S1–S5 and the open questions; batches 4000c99, 9bf5fbc, fd51c00, 159fbcb, 071115c, dc96282, 8509d04, c0be2dd, 6ba108f)
- [x] Re-audit with the current fact-checker: dysgraphia, speech-language, processing-speed, other-learning-differences (batches 1–4 in docs/audit-plan.md; last commits 9e74680, 7b9d904, d8d6994)
- [x] Simulation pages: simulations, sim-adhd, sim-dyslexia, sim-dyscalculia (docs/audit-plan.md, simulations audit batches 1–4; December 15–16, 2026)
- [x] Reflection pages: reflection-adhd, reflection-dyslexia (docs/audit-plan.md, simulations audit batches 1–4; December 15–16, 2026)
- [x] Home page: index (docs/audit-plan.md, simulations audit batches 1–4; December 15–16, 2026)

## Phase 3: Rebuild pages from checked facts
- [x] Design: choose a visual direction and write it into the design-review skill (mockups fbf383c, skill 9084ca0; December 22, 2026)
- [ ] Build the topic-page skill
- [ ] Experiment: try Claude Code agent teams (parallel sessions) for the page rewrites.
  - Run it after the ADHD page is done and the topic-page skill has been fixed from that result.
  - Only after the topic-page skill exists and every fact for the pages is checked. Workers rewrite pages from checked facts; they never research or add facts.
  - Before enabling, check the current Claude Code docs for how agent teams are turned on and how they work (the feature was experimental; don't rely on old blog posts).
  - Start small: one lead and 2–3 workers, one page each (e.g. dysgraphia, speech-language, processing speed). Each worker follows the topic-page skill and CLAUDE.md.
  - The lead runs design-review, accessibility-review and npm test on every page before anything is committed. Lorenzo reviews before commit, as usual.
  - Watch usage: each worker uses its own share of the limit. Record how fast it used the limit, what broke, and whether it was worth it, then decide whether to use teams for the rest of Phase 3.
  - Never push from a worker; the push hook and permission rules still apply.
- [ ] Required fix: rebuild the dyslexia simulation as a decoding mode (slow, effortful reading with an unfamiliar letter-sound system), built from checked facts (D49, D64–D66 and D73–D79; not D63, which isn't used on the site; Lorenzo, December 16, 2026). Leave out D76's "more mistakes" sentence. Moved from Phase 6 on December 16, 2026 (Lorenzo): the current visual-instability and b/d p/q swap version shows what checked facts call a misconception (dyslexia is not a vision problem; "reads backwards" is a myth). Design it with Lorenzo first; don't build until then. Replace the Harry Potter, The House on Mango Street and Beloved passages with original or public-domain text.
- [ ] Update pages from checked facts: ADHD first, check the result, fix the skill if needed, then the rest
  - Apply the page notes in the "Then" list of docs/audit-plan.md (added December 16, 2026).
- [ ] Rewrite the home page, simulations page and reflection pages to their decisions (docs/audit-plan.md, "Simulations, reflections and the home page" > Decided, and the batch decisions under Batches). Added December 16, 2026.

## Phase 4: Ship
- [ ] ship-check skill: final review before every push
- [ ] Push to GitHub

## Phase 5: Keep it trustworthy
- [ ] Monthly scheduled task that re-audits pages against docs/facts.md
- [ ] Yearly re-check of all facts (facts.md rule)
- [ ] Investigate slow test runs and the timing-based simulation tests that failed on a slow run (December 9, 2026).

## Phase 6: New content
- [ ] Causes and Diagnosis research: speech and language, processing speed
- [ ] Real Voices: get Brooke's and Ezra's approval; build add-voice-story; add their stories
- [ ] Class discussion simulation (processing speed, language), with an add-simulation skill
- [ ] Dysgraphia handwriting simulation
- [ ] Look for independent research (not advocacy) on whether structured literacy helps all readers.
- [ ] Older simulation improvements: shared baseline and results flow, ADHD answer checking, dyscalculia everyday tasks and reflection page, consistent intensity names, redesigned reflections
