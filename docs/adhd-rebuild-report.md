# ADHD page rebuild report

December 22, 2026. First real run of `/topic-page adhd`, plus the fixes from
Lorenzo's review. Nothing is committed.

## Result
- `adhd.html` is rebuilt in the approved design, with all five review fixes in.
- `npm test`: exit 0, 159 passed. It was 149 before the rebuild.
- Changed files: `adhd.html`, `docs/roadmap.md`, this report,
  `.claude/skills/design-review/SKILL.md`, `tests/myth-fact.spec.js`,
  `tests/smoke.spec.js` and the new `tests/deck.spec.js`.

## Review fixes
1. **Girls card.** Shortened to 85 words, using your wording with two changes
   (below).
2. **Overdiagnosis card.** Now reads: "Dr. James Best, who chaired a child and
   young people's health group in 2021, said..." There is no saved copy of the
   newsGP article, so this uses only fact A13 and the date in the [11b] source
   entry. The Read more line for [11b] still says "newsGP (RACGP)", because
   that is the publisher's name in facts.md.
3. **Causes.** The parent training sentence is gone. [63] is no longer cited, so
   it is off Read more. The roadmap now notes that A56 needs a place on a
   treatment or support page.
4. **Types.** "There are three types of ADHD. The CDC calls them
   presentations." The paragraph now cites [54] only, since it no longer
   mentions NIMH.
5. **Title.** "ADHD | Different Minds".

Where your wording went further than the facts, and what I changed:
- "inattentive children" became "children with inattentive ADHD". Fact A43 is
  about children with ADHD.
- "are more likely to go undiagnosed" became "studies show ... are more likely
  to go undiagnosed". A43 says Understood reports this as what studies show.

I also changed "Dr James Best, then chair of" to the wording in fix 2. The card
gives no year, so "then" pointed to nothing.

### Other pages' titles
Yes, they need the same change. None of the other 23 pages uses "Different
Minds". I changed none of them.

| Current pattern | Pages |
|---|---|
| "... \| Understanding Learning Disabilities" | index, simulations, real-voices, other-learning-differences, dysgraphia, speech-language, processing-speed, sim-adhd, sim-dyslexia, sim-dyscalculia |
| "... \| ADHD" (or Dyslexia, Dyscalculia) | adhd-inattentive, adhd-hyperactive-impulsive, adhd-combined, adhd-eval, dyslexia-eval, dyscalculia-eval |
| No site name | dyslexia, dyslexia-spectrum, dyscalculia, dyscalculia-symptoms, executive-function, reflection-adhd, reflection-dyslexia |

`sim-adhd.html` is the one to fix first: "ADHD Simulation | Understanding
Learning Disabilities" files ADHD under learning disabilities, which CLAUDE.md
rules out.

## Still open: needs your decision
1. **Diagnosis, third paragraph.** Your review didn't mention this, so it is
   unchanged. The page says "the CDC tells health care providers" to collect
   reports. The saved CDC page shows these steps are the American Academy of
   Pediatrics' guideline, and it says "mental health workers involved with their
   care". Fact A8 drops both points. Suggested wording, after A8 is updated:
   "For children and teens ages 4 to 18, the CDC says the American Academy of
   Pediatrics' guideline recommends that health care providers get reports from
   parents or guardians, school staff and any mental health workers involved in
   the child's care. Providers also get information from the child or teen, use
   rating scales, and rule out other conditions that can cause similar
   symptoms. [8]"
2. **A note in facts.md looks wrong.** The boys and girls note says Understood
   doesn't tie girls being missed to hyperactivity "in so many words". The saved
   copy of [58] (line 39) does: "Part of the reason is that ADHD can look
   different in boys than in girls. Girls tend to have less trouble with
   hyperactivity..." The card is still accurate, but it reads as if only the AAP
   makes the link.
3. **What helps.** facts.md has checked treatment and school support facts
   (A14 to A16, A56). The page has no section for them. Should it?
4. **Phone card height.** Every card takes the height of the longest one. On a
   390px phone that is now 578px, against 405px in the mockup.
5. **Adults' symptoms.** Your December 16 note allows saying some adults'
   symptoms become less severe (NIMH). It has no numbered fact row, so it isn't
   on the page. Add one?
6. **[11b] is a ⚠ source.**
7. **Optional additions:** the symptom counts (A6) in Diagnosis, and the video
   game example (A45) on the hyperfocus card.
8. "Earlier studies found it" (your wording) is a little firmer than A62's
   "Most earlier estimates suggested".

## Sections
Built: hero, what is ADHD, types, causes, diagnosis, myth or fact, simulation,
read more. All fit the skill's order.

Not built: what it isn't, signs, effects on school and life, what helps. Neither
the old page nor the mockup had them. My first report called these gaps, but
facts exist for at least signs (A39, A42) and what helps.

## "Then" notes
| Note | Status |
|---|---|
| Name three presentations without ranking them | Applied |
| Girls card with both sources' views | Applied, then shortened |
| Myth card rewording ("direct" not "regulate", no "significantly") | Applied |
| Fuller executive function wording (with "children") | Applied |
| Parenting line in Causes | Applied, without the parent training sentence |
| Laws note, subpage notes | Not about this page |
| December 16 decision: credit "often lasts into adulthood" to [50] and [55] | Applied, after the fact-checker found I had missed it |

## Old claims and content removed
- The "Learning Disability" label.
- "Affecting focus, impulse control, and daily functioning" and "impacts how the
  brain functions".
- The unqualified executive function claim.
- "Most common type".
- "Primarily influenced by genetic and neurodevelopmental factors" and "highly
  heritable, runs in families".
- The dopamine and norepinephrine paragraph.
- Premature birth and low birth weight.
- The old diagnosis wording about patterns over time, interviews and records.
- The old overdiagnosis claims ("both overdiagnosis and underdiagnosis happen",
  "especially in milder cases", "underdiagnosed in many groups").
- "Not a character flaw", "regulating attention consistently" and
  "significantly impact".
- "Click here to learn more" links.

## Sources
Cited and listed: 5, 8, 8b, 10, 11, 11b (⚠), 49, 50, 51, 54, 55, 57, 58, 59,
60, 62, 64, 66. [7] and [63] are not on the page. [11] uses the PMC8042533 link
from facts.md.

## Differences from design/mockups/final-adhd.html
| Where | Difference | Reason |
|---|---|---|
| Top | No mockup banner | Skill |
| Title | "ADHD \| Different Minds" | Review fix 5 |
| Hero | Cites [50][51], not [50] | The fact's row lists both |
| What is ADHD | First sentence cites [50][55] | December 16 decision |
| What is ADHD | Longer executive function text, definition in its own paragraph | Your wording |
| Types intro | New first two sentences, [54] only | Review fix 4 |
| Types intro | "Their type can change too" became "a person's presentation may change too" | The fact says "may" |
| Hyperactive-impulsive | "They may interrupt others a lot, and it is hard for them to wait their turn." | The fact's hedging |
| Causes | New two-sentence parenting paragraph above the columns | "Then" note; below the columns it would sit with no space |
| Genes | Adds the one-third figure and the rare single-change case | A11 |
| Brain development | Adds "Understood says" and a sentence on ongoing research | Credit; so it doesn't read as a proven cause |
| Other risks | Adds other pregnancy factors and child health conditions | A28 |
| Diagnosis | Fuller criteria and evaluation wording | A7, A8 |
| Diagnosis box | Adds "ages 3 to 17" | A5 |
| Overdiagnosis card | New description of Dr. Best | Credit; review fix 2 |
| Girls card | Rewritten | "Then" note; review fix 1 |
| Grow-out-of-it card | Full criteria wording, including "or lower its quality" | A7 |
| Read more | Full titles for [5], [51], [55]; adds [57], [62] | facts.md, roadmap |

Not visible: `aria-label="Source n"` on citations, `class="reads sources-list"`
on the list, `design.css`, and `js/site.js`, `js/menu.js` and `js/deck.js` in
place of the mockup's inline scripts.

## Test changes
Only the changes approved in the roadmap:
- `tests/myth-fact.spec.js`: took `adhd.html` out of the old quiz loop, rewrote
  the two overdiagnosis tests for the new card deck, replaced the third-answer
  test with "every card has all three buttons", and required at least one card
  in the 200% text test.
- `tests/smoke.spec.js`: the reduced-motion link tests read the target from the
  clicked link.
- `tests/deck.spec.js`: new, 12 tests.

No other test failed, and the review fixes needed no test changes. "Every card
has all three buttons" now exists in two files because the roadmap asked for
both. The roadmap still says these changes are "Not made yet", and still lists
[63] for Read more.

## Checks
- **Fact-checker, full page** (first round, changed no files): no wrong numbers
  and nothing from "Not confirmed" or "Claims to avoid". I fixed its wording and
  citation findings, except open item 1. Those first-round fixes have not been
  run through it again.
- **Fact-checker, review fixes:** all four changed passages supported. It found
  the missing "studies show" and the unanchored "then". I fixed both and it
  passed the two edited sentences.
- **Not fully verified:** [11b], [54], [57] and [62] have no saved copy, so
  their sentences were checked against facts.md only. The same is true of [10],
  [11], [49], [59] and [63] from the first round. No real screen reader was used.
- **Accessibility:** axe found nothing at 1440px or 390px after answering a
  card. No sideways scroll, including at 200% text at 1440, 390 and 360px. All
  93 tab stops have visible focus. The phone menu was checked by hand in the
  first round; the header hasn't changed since.
- **Known problem:** at 200% text on a 390px phone,
  "deficit/hyperactivity" and "neurodevelopmental" break in the middle of a word
  in the hero. The fix belongs in `design.css` (probably `hyphens: auto`,
  untested), so I didn't make it.
- **Design review:** nothing off-system; only `design.css` is used.
- **Links:** every link into and out of the page lands, including `#what-is`,
  `#types`, `#diagnosis` and `#quiz`. Only design mockups link to `#quiz`. No
  ids need to change.
- **Shared changes needed:** the hyphenation fix above.

## Screenshots
In `screenshots/`, retaken after the fixes, same names:
- `adhd-rebuilt-1440.png`
- `adhd-rebuilt-390.png`
- `adhd-rebuilt-390-200text.png`
- `adhd-rebuilt-card3-answer-1440.png`
- `adhd-rebuilt-card3-answer-390.png`

## Where the topic-page skill fell short
The skill is not edited. Each row is a place where it was unclear, missing
something or left me to guess.

### Reading
| Problem | Exact change |
|---|---|
| I missed a "Decided" item in the audit plan. | §1: "`docs/audit-plan.md`: the topic's sections, every 'Decided' list, and every note under 'Then' that names this page, this topic or all pages." |
| The roadmap held required rebuild notes, but §1 doesn't list it. It only appears in §9, after the page is written. | §1, add: "`docs/roadmap.md`: any rebuild notes and approved test changes for this topic." |
| The notes under the facts.md tables limit how facts can be worded. §1 doesn't mention them. | §1: "the topic's section and every note under its tables" |
| facts.md differed from its saved source (A8), and one note looks wrong. | §3, add: "If facts.md and a saved copy disagree, don't edit facts.md. Report it and ask." |

### What goes on the page
| Problem | Exact change |
|---|---|
| Facts exist for sections that neither the old page nor the mockup has. I guessed: don't build them. | §2, add: "Build the sections the current page or the mockup has. If facts.md could support another, list its fact numbers in the report and ask." |
| A note put a treatment fact in Causes. | §2, add: "Every sentence must answer its section's question (no treatment in Causes). If a note asks for one that doesn't, ask." |
| Nothing says where a note's new sentence goes. | §2, add: "Put it in the section the note names, before any list or columns. If the shared CSS has no spacing there, say so." |
| I shortened facts and lost part of a credit, and one edit widened who the sentence was about. | §3, add: "When shortening, keep every layer of credit ('Understood says studies show') and describe people as the fact does ('children with inattentive ADHD', not 'inattentive children')." |
| Naming two organizations' words for one thing added nothing. | §3, add: "Use the common word and at most one official term." |
| An acronym and an unexplained group reached the page. | §3, add: "Don't use an organization's acronym in body text. Describe it in plain words using only facts.md and saved copies, and report it if they don't say enough." |
| "Then" had no year to point to, and "Dr" was in Australian style. | §3, add: "Give the year when a sentence reports a past role or opinion. Use US spelling and style ('Dr.'), except inside quotes and titles." |
| Nothing limits card length, and one long card made every card tall. | §5, add: "Keep each explanation under about 90 words. The longest one sets the height of every card." |
| The skill says to keep the current title. | §2 page shell: replace "keep the current page's `<title>`" with "set `<title>` to '<Topic> \| Different Minds'". |

### Sources
| Problem | Exact change |
|---|---|
| A fact's row can list a source that doesn't support the sentence. | §4: "Cite the numbers in the fact's row that support that sentence, checked against the quotes under the table. A 'Then' or 'Decided' note that names sources wins." |
| Which year to list. | §4, add: "Use the latest reviewed or modified year in the Sources entry, otherwise the publication year." |
| Which article title to use. | §4: "Link text is the article's full title in sentence case, subtitle included." |

### Tests and checks
| Problem | Exact change |
|---|---|
| "Never edit tests" doesn't cover the main session. | §8 and §9.2, add: "If you are the main session and docs/roadmap.md lists approved test changes, make exactly those." |
| Later pages will need the same test changes, and the skill doesn't say which. | §9.2, add: "Expect two: add the page to `rebuilt` in `tests/deck.spec.js` and remove it from the loop in `tests/myth-fact.spec.js`. List any card tests of its own." |
| What to do with fact-checker findings. | §9.1, add: "Fix findings that stay within facts.md, report the rest, then run it again on the changed sentences." |
| The fact-checker can't convert PDFs. | §9.1, add: "If the page cites a PDF, run tools/pdf-to-text first and give it the output file." |
| Some sources have no saved copy, so "checked" means less for them. | §9.1, add: "Ask it to list the sources with no saved copy, and repeat that list in the report." |
| Screenshot names are not set. | §9.4: "`screenshots/<topic>-rebuilt-1440.png`, `-390.png`, `-390-200text.png`, and one answered card at each width." |
| Where the report goes. | §10, add: "Write it to `docs/<topic>-rebuild-report.md`." |
| Nothing asks for a list of new wording, which is what needs review. | §10, add: "Every sentence that differs from the current page and the mockup, with the reason." |

### Likely to matter on the next pages
These didn't come up for ADHD, because it had a mockup.

| Problem | Exact change |
|---|---|
| The hero's text lines are ADHD's own decoration, but the shell copies the ADHD hero. | §2, add: "Leave out the text lines on other topics." |
| Only ADHD has a simulation picture in `img/`. | §2, add: "If the topic has a simulation and no `img/sim-<topic>.png`, take a screenshot of it and add it." |
| Nothing says which number goes in a "Did you know?" box. | §2, add: "Use the Design system's rule: one checked number a reader should remember, at most once per section. Name your choice in the report." |

## Update

December 22, 2026. This section replaces anything above that disagrees with it.
Open items 1, 2, 3 and 8 and the hyphenation problem are done. Lorenzo
approved committing `adhd.html` and this report. The screenshots stay out of
git (`.gitignore`). Nothing was pushed.

### Commits
| Commit | What | Checked |
|---|---|---|
| `5abaf04` | `docs/facts.md`: A8 and the boys and girls note | Both match the saved copies of [8] and [58] |
| `f24242f` | Titles on 23 pages; `dyslexia-spectrum.html` is now "Dyslexia signs and symptoms" | Only the `<title>` line changed on each page |
| `bc8c570` | `design.css`: long hero words at large text | See below |
| `bc307f4` | `docs/facts.md`: A15 for teens | Matches the full text of [9b] |

### npm test
Every run passed with exit code 0 and 159 tests: before the titles commit,
before the `design.css` commit, and on the final `adhd.html`. The last two ran
`npm test` as two halves at the same time (`--shard=1/2` and `--shard=2/2`,
80 + 79 tests), each with its own exit code.

### Hero fix
- The words are too wide for the line at 200% on a 390px phone, so they still
  split, but now with a hyphen: "deficit/hyper-activity" and
  "neurodevel-opmental". Keeping them whole would mean smaller text.
- Plain `hyphens: auto`, which I suggested above, also re-wrapped the hero at
  normal text size. The rule now applies only when the hero is under 12em wide.
- Before and after screenshots are pixel-identical at 100% text (1440, 768, 390
  and 360px) and at 200% on 1440px. At 200% on 390px, nothing outside the intro
  sentence moved.
- Still there: a few long words in the Read more link titles break without a
  hyphen at 200% ("hyperactivity" at 390px, four words at 360px).

### Changed wording
| Where | Now | Facts |
|---|---|---|
| What is ADHD | "Most earlier estimates suggested it affects about a third to half of children with ADHD." | A62 [66] |
| What is ADHD | "The National Institute of Mental Health says that in some adults, symptoms become less severe and get in the way less." The next sentence now starts "ADHD often comes with", not "It". | A67 [55] |
| Diagnosis, new second paragraph | "The criteria health care providers use list 9 symptoms of inattention and 9 of hyperactivity and impulsivity. A diagnosis needs at least 6 symptoms in at least one of these groups for children up to age 16, or at least 5 for people 17 and older." | A6 [8] |
| Hyperfocus card | "Focusing is usually hard for people with ADHD. But when something really interests them, they may concentrate on it intensely. This is called hyperfocus. For example, some kids with ADHD get distracted easily in class but find it very hard to stop playing a game." | A45 [58] |
| "Girls can have ADHD" card | "Boys are diagnosed about twice as often, and girls tend to show less hyperactivity. Understood says girls are more likely to be overlooked, and that researchers believe boys and girls have ADHD at similar rates. The American Academy of Pediatrics says the gap appears to be mainly because ADHD is more common in boys, though less hyperactivity in girls may explain part of it." | A49 [58], A50 [57], A54 [8b] |
| Diagnosis, third paragraph, first sentence | Your approved wording | A8 [8] |
| Diagnosis, third paragraph, second sentence | "The guideline also recommends getting information from the child or teen, using rating scales, and ruling out other conditions that can cause similar symptoms." | A8 [8] |

The last Diagnosis sentence differs from the wording in open item 1. "Providers also get..."
said what providers do, but A8 says what the guideline recommends.

### What helps: full text
| Part | Text | Facts |
|---|---|---|
| Intro | These are general recommendations from the American Academy of Pediatrics and the CDC, not advice for any one child. Families can talk with their child's doctor about treatment. | Framing; follows the note under A16 |
| Intro | The CDC says behavior therapy is an effective treatment for ADHD that can improve a child's behavior, self-control and self-esteem. | A56 [63] |
| Under 6 | For ages 4 to 5, the American Academy of Pediatrics recommends starting with evidence-based parent training in behavior management, behavioral classroom interventions, or both, if available. | A14 [9b] |
| Under 6 | For children under 6, the CDC says parent training in behavior management is the recommended first choice of treatment. The CDC says it is used to help change problem behaviors by building parenting skills, improving the relationship between parents and their child, and helping children manage their own behaviors. | A56 [63] |
| Ages 6 to 11 | The American Academy of Pediatrics recommends medication approved by the Food and Drug Administration (FDA), along with parent training, behavioral classroom interventions, or preferably both. | A15 [9b] |
| Teens | For ages 12 to 17, the American Academy of Pediatrics recommends FDA-approved medication, with the teen's agreement. It also encourages evidence-based training interventions, behavioral interventions, or both, if available. | A15 [9b], corrected |
| Help at school | For ages 6 to 17, the American Academy of Pediatrics says educational interventions and individual supports are a necessary part of any treatment plan. Supports include the school environment, class placement, instructional placement and behavioral supports. They often include an Individualized Education Program (IEP) or a 504 plan. | A16 [9b] |
| Help at school | The CDC says a 504 plan provides services and changes to the learning environment to meet a child's needs as adequately as other students' needs are met. | A63 [116] |
| Help at school | One classroom approach the CDC describes is behavioral classroom management. It is led by teachers, uses a reward system or a daily report card, and helps students build positive classroom behaviors. | A65 [116] |
| Help at school | This site isn't legal advice. Families can check with their school or a disability rights organization. | Framing; your December 12 note on S5 |

The full name of "IEP" comes from the saved copy of [8] and fact S5. A16 has
only the abbreviation.

### Layout
- No new pattern and no new CSS. The four parts use `.two-col`, the two-column
  layout with h3 headings from the home page mockup. It has no drawings.
- The new section is white, so the ones after it switched: Myth or fact and Read
  more are now tinted, and the simulation section is white. A white simulation
  box would disappear there, so it uses the home page's tinted box
  (`.sim-feature`). That class adds 2rem of space above the box.
- `.two-col` adds no space above itself, so "Under 6" sits a little close to the
  paragraph before it. Fixing that needs a change in `design.css`.
- "On this page" links to the section. Read more gained [9b], [63] and
  [116].

### Fact-checker (report only, changed no files)
- No wrong numbers and nothing without a fact behind it. The two age ranges are
  separate and credited separately.
- **Fixed:** the second Diagnosis sentence (above), the missing CDC credit on
  "helps change problem behaviors", and "Supports cover", which read as a
  complete list.
- **Rechecked:** all three reworded sentences are supported.
- **Teens:** it found that A15 left out the age range and "FDA-approved". Both are
  corrected (decision 1).
- **Sources disagree:** [8] is the CDC's summary of the same AAP guideline, and
  it differs from [9b]. It says ages 4 to 6 and then 6 and up, so age 6 is in
  both groups. It also recommends parent training or classroom interventions
  along with medication for teens, where [9b] only encourages them. The page
  follows [9b], the AAP's own statements.
- **How sources were read:** [8], [9b], [63] and [66] from full saved copies.
  [9b] and [63] were saved today. A14, corrected A15, A16 and every sentence
  citing [9b] are confirmed. [53], the full guideline, was blocked by a browser
  check and not used.
- **[63], word for word:** every sentence is supported except one, now fixed. The
  page and A56 said parent training "helps change problem behaviors". The CDC
  says it "is used to help change problem behaviors", which says what it is for,
  not that it works (decision 3).

### Other checks
- axe: nothing at 1440px or 390px, also after answering a card.
- No sideways scroll at 360px, or at 200% text on 360, 390 and 1440px.
- All 107 tab stops show focus. Every same-page link lands, and every Read more
  entry is cited.
- Design review: no off-system colors, sizes or patterns.
- Retaken with the same names: all five `screenshots/adhd-rebuilt-*.png`.
- Not checked: a real screen reader, and browsers other than Chrome. Where the
  hero words split can differ between browsers.

### Decisions for Lorenzo
1. **Teens: done.** You asked for A15 to be corrected. It now gives ages 12 to 17,
   "FDA-approved" medication and "evidence-based" training, matching the full
   text of [9b], and the Teens paragraph follows it. The A15 change is
   committed by itself.
2. **"504 plan" and classroom behavior support: done.** You approved the wording
   and the legal note now in Help at school. It rests on new checked facts, A63
   and A65 [116]. No source says the CDC's "behavioral classroom management" is
   the same as the "behavioral classroom interventions" the American Academy of
   Pediatrics recommends, so the page gives it as one approach the CDC describes.
3. **A56 wording: done.** You approved "is used to help change problem
   behaviors" for A56 and the Under 6 sentence. [9b] and [63] are now saved in
   `docs/sources/`.
4. **Commit `adhd.html`: done,** together with this report.
5. **Adults' symptoms (open item 5): done.** The fact is A67 [55], confirmed by
   the fact-checker. You approved the sentence now in What is ADHD.
6. **Phone card height (open item 4): shortened.** The "Girls can have ADHD"
   explanation went from 84 words to 64, so every card on a 390px phone is now
   492px tall, not 578px. The next longest card needs 463px. The fact-checker
   supports all three sentences; [57] was checked against facts.md only.
   The roadmap note uses A43 for Understood's "can be missed" point. The card
   now uses A49 [58], girls are "more likely to be overlooked", which is shorter
   and directly about girls.
7. **Source [11b] (open item 6): keep it.** You decided on December 22, 2026 that
   the overdiagnosis card keeps the newsGP article. It stays marked ⚠ in
   `docs/facts.md`.
8. **Optional additions (open item 7): done.** You approved both: the symptom
   counts in Diagnosis (A6) and the game example on the hyperfocus card (A45).
   The fact-checker found both accurate. It also found the game sentence and the
   ones before it too close to Understood's own wording, so they are paraphrased.
   The source says "a game", not "video game".

Nothing in this report is waiting for a decision.
