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
- [x] Build the topic-page skill (fd59597; shared files 2cf1a64; December 22, 2026)
- **Where Phase 3 stands (December 22, 2026)**
  - Done and committed: the design, the topic-page skill, and first rebuilds of all six main topic pages (ADHD 5b37310; dysgraphia 5ed0205; speech and language c00e21d; processing speed 1001cbe; dyslexia 206de60; dyscalculia a446dc2). Shared fixes after the review: 9ec5c04, 2e538db, 3eb2b63, 9adcfb8, 7b90b62.
  - Second round, also committed December 22, 2026: changes on the five newer pages (plainer openings, What helps on dyslexia and dyscalculia, figures beside their text, fewer repeated credits, new sources for two dysgraphia cards) and the removal of two unsupported claims from the dyscalculia simulation. See "Update" in docs/swarm-report.md.
  - Third round, approved by Lorenzo and committed December 23, 2026: the nine subpages (three ADHD type pages 26ff0a9; three evaluation pages b172a97; the dyslexia and dyscalculia signs pages 0d983d8; executive function) and the other learning differences page (926cfd0), with tests (2ea5639). All 11 decisions in docs/swarm-round-2-report.md were accepted and applied the same day: plainer and shorter sections, a drawing for each age group on the two signs pages, near copies of source sentences reworded on every topic page and the home page, and corrections in docs/facts.md.
  - Last six pages, approved by Lorenzo December 23, 2026 after four fixes: simulations, Real Voices, the ADHD and dyscalculia simulations (new look, same tasks) and both reflection pages. Every page on the site now has the new design. The fixes, the comparison with the old versions and the decisions are in docs/last-pages-report.md.
  - The old stylesheet, scripts, pictures and mockups were deleted December 23, 2026, with Lorenzo's approval.
  - The new dyslexia simulation is done (December 23, 2026). The home page is done (December 22, 2026).
  - For later: read source [23] (the 2018 paper on dyscalculia and math anxiety, fact C5) in full through a library. Only its abstract and Crossref record were checked.
- [x] Experiment: try parallel workers for the page rewrites. Done December 22, 2026 with five subagents, not agent teams; result and lessons in docs/swarm-report.md (6723a36).
  - Run it after the ADHD page is done and the topic-page skill has been fixed from that result.
  - Only after the topic-page skill exists and every fact for the pages is checked. Workers rewrite pages from checked facts; they never research or add facts.
  - Before enabling, check the current Claude Code docs for how agent teams are turned on and how they work (the feature was experimental; don't rely on old blog posts).
  - Start small: one lead and 2–3 workers, one page each (e.g. dysgraphia, speech-language, processing speed). Each worker follows the topic-page skill and CLAUDE.md.
  - The lead runs design-review, accessibility-review and npm test on every page before anything is committed. Lorenzo reviews before commit, as usual.
  - Watch usage: each worker uses its own share of the limit. Record how fast it used the limit, what broke, and whether it was worth it, then decide whether to use teams for the rest of Phase 3.
  - Never push from a worker; the push hook and permission rules still apply.
- [x] Required fix: rebuild the dyslexia simulation as a decoding mode (slow, effortful reading with an unfamiliar letter-sound system), built from checked facts (D49, D64–D66 and D73–D79; not D63, which isn't used on the site; Lorenzo, December 16, 2026). Leave out D76's "more mistakes" sentence. Moved from Phase 6 on December 16, 2026 (Lorenzo): the current visual-instability and b/d p/q swap version shows what checked facts call a misconception (dyslexia is not a vision problem; "reads backwards" is a myth). Design it with Lorenzo first; don't build until then. Replace the Harry Potter, The House on Mango Street and Beloved passages with original or public-domain text. Done: designed with Lorenzo, rebuilt in the new design with original stories and made-up symbols for sounds, and approved December 23, 2026 (330731a, dc098c1, 8e4104c).
  - [ ] Live since December 23, 2026 (3bc0c41) and waiting for feedback from real readers, ideally including someone on a phone and someone who uses a screen reader.
- [ ] Update pages from checked facts: ADHD first, check the result, fix the skill if needed, then the rest
  - [x] Six main topic pages rebuilt (December 22, 2026; second round done, see above)
  - [x] Subpages and the other learning differences page: rebuilt, reviewed and approved December 23, 2026 (docs/swarm-round-2-report.md). Shared design and skill rules committed in d11e520.
  - Apply the page notes in the "Then" list of docs/audit-plan.md (added December 16, 2026).
  - **ADHD rebuild notes (December 22, 2026)**
    - Run `/topic-page adhd`. Shared files are ready: design.css, js/deck.js, js/menu.js, img/sim-adhd.png. Old pages keep style.css and js/myth-fact.js.
    - The page must have these, or citations.spec.js and smoke.spec.js fail: `aria-label="Source n"` on every citation, `class="reads sources-list"` on the Read more list, and js/site.js loaded. design/mockups/final-adhd.html lacks the first two and doesn't load js/site.js.
    - Three "Then" notes (docs/audit-plan.md) override the mockup's wording. Cite every number in the fact's row. Read more gains [57] and [62]. ([63] left with the parent training sentence; see below.)
      - Parenting line next to A28 in Causes (the mockup has none): parenting doesn't seem to cause ADHD but can shape its course (A51, A55, A56). Never "parenting plays no role", and don't say it changes core symptoms.
      - Executive function, fuller wording, close to (the "newer tests" wording was replaced December 23, 2026; see A62's notes in docs/facts.md): "Many people with ADHD have trouble with executive function. Earlier studies found it in about a third to half of people with ADHD. A 2019 study using newer tests found it in most of the children with ADHD it looked at." (A62). Never "everyone" or an unqualified "most"; don't repeat A48's implication that all people with ADHD struggle with it.
      - "Girls can have ADHD" card, both sources' views: the shared point is that girls show less hyperactivity (A49, A54). "Can be missed" is credited to each at its own strength: Understood says less disruptive inattentive kids are more likely to go undiagnosed (A43); the AAP says less hyperactivity "may account for a portion" of the gap (A54). On rates, name both (A50, Understood, vs A54, AAP) and don't present either as settled. A longer card makes every card taller; that's expected.
    - Sources: [11b] is ⚠. [7] drops off the page.
    - Done December 22, 2026: A56 (CDC: parent training in behavior management is the recommended first choice of treatment for children under 6) is now in adhd.html's What helps section, under "Under 6", and [63] is back in Read more. It was taken off the Causes section because it isn't about causes (Lorenzo, December 22, 2026).
  - **ADHD test changes, approved by Lorenzo (December 22, 2026). Made December 22, 2026.** The page worker doesn't edit tests; the main session made these when the page was rebuilt. With the mockup standing in for adhd.html, 6 tests failed and 143 passed; after the changes, 159 passed.
    - New card markup: `.deck` holds `.flip` cards (one shown, the rest `hidden`), each with `.face.front` and `.face.back`; `[data-choice="myth|fact|complicated"]` inside `.choices[role="group"]`; `.verdict`; `.picked p:not(.sizer)`; `.again`; `[data-step="-1"]` and `[data-step="1"]`; `.deck-count`; `.deck [role="status"]`. There is no `.myth-fact-card`.
    - Failing test 1, tests/myth-fact.spec.js, "Myth/Fact quiz on adhd.html › works with the keyboard and a screen reader": uses old classes and `inert`, and focus now goes to the verdict. Take adhd.html out of this loop's file list; the deck tests below cover it.
    - Failing test 2, myth-fact.spec.js, 'a visitor answers "It's complicated" on the ADHD overdiagnosis card with the keyboard': the choice group (not each button) is named "ADHD is overdiagnosed"; focus goes to the verdict "It's complicated." with "You chose: It's complicated."; the back has 2 citations, [11] and [11b], not 4; #source-11b contains "newsGP", not "Kazda"; Tab (not Shift+Tab) from the verdict reaches [11] then [11b]; Enter on [11b] focuses #source-11b. Drop the Source 7 and "APSARD" checks.
    - Failing test 3, myth-fact.spec.js, 'a wrong answer on the overdiagnosis card names "It's complicated" as correct': after choosing Myth, expect the verdict "It's complicated." and "You chose: Myth."
    - Failing test 4, myth-fact.spec.js, 'cards without a third answer still show only Myth and Fact': replace with "every card has all three buttons".
    - Failing tests 5 and 6, tests/smoke.spec.js, "same-page links respect prefers-reduced-motion: reduce" and ": no-preference": they expect the first `#what-is a.cite` to go to #source-5 (now [50]). Read the target id from the clicked link's href instead.
    - myth-fact.spec.js, "text is not clipped at 200% text size": it passes with zero cards. Add `expect(count).toBeGreaterThan(0)`.
    - New card deck tests (for example tests/deck.spec.js, listing rebuilt pages):
      - every card has all three buttons, and every explanation cites a source
      - the choice group is named by the statement
      - only the front of the shown card is reachable by keyboard
      - answering by keyboard moves focus to the verdict, which is described by "You chose: X." and the explanation
      - "Try this card again" returns to the front and focuses the first choice
      - Previous and Next get `aria-disabled` at the ends and keep focus; the count updates and the status says "Card n of 5." with the statement
      - no turning animation under reduced motion
      - the deck height doesn't change on answering or between cards
      - at 200% text no card is clipped, and at 360px there is no sideways scroll; both require at least one card
      - axe passes on the deck after answering
      - a citation in an explanation moves focus to its Read more entry
    - Done December 22, 2026 (7b1b10f): Later rebuilds will break the same myth-fact.spec.js loop (dyslexia, dyscalculia, dysgraphia, speech-language, processing-speed), its dyslexia-only card test, and "every Myth/Fact card is a myth answered from cited facts" in tests/other-learning-differences.spec.js.
- [x] Rewrite the home page, simulations page and reflection pages to their decisions (docs/audit-plan.md, "Simulations, reflections and the home page" > Decided, and the batch decisions under Batches). Added December 16, 2026.
  - [x] Home page: rebuilt in the approved design, reviewed and approved by Lorenzo December 22, 2026 (4eed461).
  - [x] Simulations page and the two reflection pages: approved December 23, 2026 (docs/last-pages-report.md).

## Phase 4: Ship
- [x] ship-check skill: quick review before every push, full review of the whole site. Built and run in full December 23, 2026; results and 10 decisions in docs/ship-check-report.md.
  - [ ] Lorenzo: open the 27 source links that block automated checks (listed in the report).
  - [x] Descriptions and sharing titles on every page (December 23, 2026).
- [x] Changes from Lorenzo's own walkthrough (December 23, 2026; docs/walkthrough-changes-report.md): simulation cards without pictures, clearer myth card results, blue simulations that open at the top of the page, one full reflection in each simulation (dyscalculia has its own now), and ship-check decisions 4 to 8. Approved by Lorenzo, including the light blue. Live since December 23, 2026 (345bbb7) and checked on the live site.
- Later (Lorenzo, December 23, 2026; numbers are decisions in docs/ship-check-report.md):
  - [ ] Sharing picture and tab icon (2).
  - [ ] Say how long each simulation takes, after timing a few real people (9).
  - [ ] Easier wording on the hardest pages, starting with speech and language, then dysgraphia (10).
  - [ ] Decide whether docs/ stays public (3).
  - [ ] Find a better back button.
- Later (Lorenzo, December 23, 2026):
  - [ ] Real Voices stories, once people have approved their exact wording.
  - [ ] A more illustrated and playful design.
  - [ ] Teacher materials: a lesson plan, discussion questions and printouts.
  - [ ] The 3D game test.
- [x] Shorter pages, new home page hero, ADHD simulation results and rebalanced myth cards (December 23, 2026; docs/shorter-site-report.md).
- [ ] Push to GitHub

## Phase 5: Keep it trustworthy
- [ ] Monthly scheduled task that re-audits pages against docs/facts.md
- [ ] Yearly re-check of all facts (facts.md rule)
- [ ] Investigate slow test runs and the timing-based simulation tests that failed on a slow run (December 9, 2026).

## Phase 6: New content
- [ ] Causes and Diagnosis research: speech and language, processing speed
- [ ] Research what helps with executive function. The executive function page has no section on it yet, because docs/facts.md has no checked facts for one (Lorenzo, December 23, 2026).
- [ ] Research how to ask for an ADHD evaluation. The ADHD evaluation page now uses the CDC's advice (A23) and general advice on school evaluations (G14br); find sources that are about ADHD (Lorenzo, December 23, 2026).
- [ ] Real Voices: decide how stories are collected and how permission is recorded, including a parent's or guardian's for anyone under 18 (December 23, 2026).
- [ ] Real Voices: get approval from the two people interviewed; build add-voice-story; add their stories
- [ ] Class discussion simulation (processing speed, language), with an add-simulation skill
- [ ] Dysgraphia handwriting simulation
- [ ] Look for independent research (not advocacy) on whether structured literacy helps all readers.
- [ ] Older simulation improvements: shared baseline and results flow, ADHD answer checking, dyscalculia everyday tasks (the dyscalculia reflection, consistent intensity names and redesigned reflections are done, December 23, 2026)
