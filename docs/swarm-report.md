# Five-page rebuild report

December 22, 2026. Five subagents rebuilt dysgraphia, speech and language,
processing speed, dyslexia and dyscalculia at the same time. Lorenzo approved
committing the pages and test changes (`5ed0205` to `7b1b10f`). Nothing was
pushed or deleted.

## Result
- All five pages are rebuilt in the approved design. No worker failed or stopped
  early.
- `npm test` on the final pages: 209 passed, none failed. It ran as three parts
  at the same time (70 + 70 + 69 tests), and each part had exit code 0.
- The final fact-check found every sentence it was given supported.

## Committed before the workers started
| Commit | What |
|---|---|
| `584b806` | `design.css`: bulleted lists, 100-square figure, long page titles, hyphens in long headings at large text, the "Other differences" underline, and the gap above "Under 6" |
| `1fd37f3` | The new patterns, in the Design system section |

On the ADHD page only the gap changed. I compared it before and after at 1440,
768, 390 and 360px, and at 200% text on 1440, 390 and 360px. `npm test` passed
(159 tests) before the `design.css` commit.

## The pages
Each page's own report has the sentence table, notes and removed content.
Screenshots are in `screenshots/`. Every page has `-1440.png`, `-390.png` and
`-390-200text.png`, plus an answered card at both widths.

| Page | Sections between the hero and Read more | Screenshots start with | Answered card |
|---|---|---|---|
| Dysgraphia | What is, What it isn't, Signs, Why it gets missed, What helps, 5 cards | `dysgraphia-rebuilt` | 3 |
| Speech and language | Speech or language?, DLD with the 100-square figure, How it affects school and life, Getting support, 3 cards | `speech-language-rebuilt` | 2 |
| Processing speed | What is, What it isn't, Signs, Feelings and anxiety, What helps, 3 cards | `processing-speed-rebuilt` | 2 |
| Dyslexia | What is, Common signs (id `types`), Causes, Diagnosis, 5 cards | `dyslexia-rebuilt` | 1 |
| Dyscalculia | What is, Signs (id `symptoms`), Causes, Diagnosis, 5 cards, Simulation | `dyscalculia-rebuilt` | 1 |

My first check also left card 1 screenshots for dysgraphia, speech and language,
and processing speed. Those six files show earlier wording. Ignore them.

- **Dyslexia:** the profiles section and simulation are out, as you asked.
- **Dyscalculia:** the simulation section has a new picture,
  `img/sim-dyscalculia.png`.
- **"Then" notes:** the dyslexia and dyscalculia reports list every one, applied
  or not, with the reason.

## Test changes
- `deck.spec.js`: all five pages added. I also added one check, that the front of
  an answered card can't be reached. The old quiz loop checked this and
  `deck.spec.js` didn't.
- `myth-fact.spec.js`: old quiz loop removed, and the English-only dyslexia test
  updated.
- `other-learning-differences.spec.js`: the three "every card is a myth" tests
  and the DLD figure test updated. The three card tests now also check the
  verdict, which their name promised but they never did.
- **One old check behaves differently now.** On the old quiz, Next moved focus to
  the next card's first button. On the new deck, focus stays on Next, as on
  ADHD, and `deck.spec.js` checks that.
- **Not changed:** "the logo never covers a nav link" still passes, but it uses
  the dysgraphia page, which no longer has that logo. It now checks nothing.

## Fact-check
Five fact-checkers read one page each, then one re-checked the reworded sentences
twice. They changed no files. They found no wrong numbers and nothing from "Not
confirmed" or "Claims to avoid".

### Fixed
| Page | What changed |
|---|---|
| Dyslexia | Genes: added that genes play a strong part, so "minimal effects" can't be read as "genes barely matter" |
| Dyslexia | Card 1 now uses D64 instead of D63 (decision 7) |
| Dyslexia | Talent wording, the DSM-5 credit, word-finding, letter reversals, the evaluation sentence and the brain study comparison |
| Dyscalculia | The 2009 screening guide is for elementary and middle schools |
| Dyscalculia | A sentence about screening cited a source that doesn't mention it |
| Dyscalculia | The simulation description left out adding or subtracting a Roman numeral |
| Dyscalculia | Children's ages on card 1; the testing point in Diagnosis |
| Dysgraphia | "May have" restored on card 1; accommodations credited and limited to students with dysgraphia; one box heading |
| Speech and language | Countries added to the figure labels; "Rates vary across studies" on card 3 |
| Processing speed | The two anxiety paragraphs swapped, so they don't seem to disagree |
| All five | Some sentences that were nearly word for word from a source |

### Still open
- Decisions 2 to 4 and 7 to 10 below.
- **Wording close to sources.** I reworded the clearest cases, not all of them.
  Some signs, accommodations and one-line facts still follow their source
  closely, because the rows in `facts.md` do.

### Limits
- Every cited source has a saved copy, but some are partial: [23] and [85] are
  abstracts, and [48], [87], [88], [89] and [103] are excerpts.
- No one used a real screen reader or a browser other than Chrome.

## Do the six pages look like one site?
Yes. The header, footer, section order, white and tinted bands, spacing, heading
sizes and cards match. axe found nothing, there is no sideways scroll at 360px or
200% text, and every tab stop shows focus. What doesn't match:
- **"Did you know?"** is only on ADHD. Three of the others show their number as a
  100-square figure or have no number to show.
- **ADHD's hero has the text strip.** That is by design.
- **Dysgraphia's Signs drawing** sits alone under the heading. Elsewhere,
  drawings sit above a named box.
- **Length:** ADHD and dyslexia have about 1,400 words, processing speed about
  570.
- **What helps** is on ADHD, dysgraphia and processing speed, and speech and
  language has Getting support. Dyslexia and dyscalculia have neither.
- **Card height on a phone:** 319px (processing speed) to 664px (dyslexia). ADHD
  is 492px.
- **Tone:** the new pages repeat "Understood says" and "The International
  Dyslexia Association says" more than ADHD does.
- **Fixed:** speech and language used curly quotation marks.

## Questions from the workers
Numbers in brackets point to the decision list.

**Dysgraphia**
- Add Causes, Diagnosis or Effects? (5)
- Add the "not legal advice" note? (11)
- Is the DSM explanation fine without a fact row? (9)
- Say "public school" in the free evaluation sentence? (9)
- Research "expressive language disorder" and "scribe"? (12)

**Speech and language**
- Change card 2's statement? Is its verdict still right? (1)
- Is "rounded to the nearest whole child" right for the first grid? (10)
- Research "draw inferences" and "primary disability"? (12)
- Is [103] fine for the two law sentences? Answer from `facts.md`: yes, S5 uses
  it for these laws.
- Add What it isn't or Diagnosis? (5)

**Processing speed**
- Explain what an IEP is? (12)
- Research "social cues"? (12)
- Stop card statements from hyphenating short words? (6)

**Dyslexia**
- Add What helps, Effects or What it isn't? (5)
- Is D63's first half allowed? (7)
- Shorten card 1? (8)
- Can sources about ADHD and executive function be cited to define a term? (12)
- Is "brain-related" fine for "neurobiological"? (12)
- Fix the card hyphens and skip link? (6)

**Dyscalculia**
- Add What helps, Effects or What it isn't? (5)
- Change the simulation's own text? (2)
- Confirm source [23]? (4)
- Card 4 says "often occur together" without the 30–40%. OK? (12)
- Keep cards 3 and 5 at one sentence? (12)

## How well the swarm worked
- **Time:** the five workers took 3.4 to 5.9 minutes each, about 23 minutes of
  work in about 6. Preparation, fact-checks and fixes took longer than that.
- **Usage:** the workers reported about 1.2 million tokens and the first five
  fact-checkers about 0.7 million. I can't see what share of your limit that is.
- **Getting in each other's way:** none. File checksums from before and after
  show that only the expected files changed.
- **What went wrong:**
  - Each worker compared its page with `facts.md`, but the fact-checkers still
    found lost hedges, limits and credits on four of the five pages.
  - My first round of fixes also needed fixing: 4 sentences had a meaning, scope
    or citation problem.
  - `design.css` still had layout problems I missed in preparation (decision 6).
- **Was it worth it?** Yes. Checking took most of the effort, and it would have
  been needed for one page at a time too.

### What to change in the topic-page skill
1. **§1:** page notes for the three "other" topics are under their batches in the
   audit plan, not under "Then". Say to read both.
2. **§3:** before finishing, compare each sentence with its fact row for hedges,
   age group, country and credit.
3. **§3:** don't copy a source's sentence. Reword it, or quote it with credit.
4. **§3:** say whether a term may be defined from a saved copy, or only from
   `facts.md`.
5. **§3:** say whether the "not legal advice" note is needed whenever a page
   names IDEA, an IEP or a 504 plan, or only where S5 is used.
6. **§4:** say what to write when a source has no date. Workers used "no date
   shown" and "no date".
7. **§4:** in a list, one citation on the line above it is enough.
8. **§5:** say what to do when a card's statement is wider or narrower than its
   facts.
9. **§8:** keep the shared check script in the project. It was in a temporary
   folder, and all five workers used it.
10. **§9:** plan for two fact-check rounds, the second on changed sentences only.

## Decisions for you, most important first
1. **Speech and language card 2.** It says "Kids grow out of developmental
   language disorder", but its facts are about spoken language disorders in
   general. **Done December 22, 2026:** you approved "Kids grow out of language
   disorders". The verdict is still "It's a myth."
2. **Dyscalculia simulation.** Its own text says numbers "can feel unstable" and
   mentions "every math class, every bill to pay". No checked fact supports
   either, and the page now links to it. **Recommend:** remove both before you
   push.
3. **The 3–7% for dyscalculia.** The page and fact C2 credit the German
   guideline. The article's authors give that number before they describe the
   guideline. **Recommend:** correct C2, then the page and figure caption.
4. **Source [23], the math anxiety study.** Its authors, title, year and journal
   were never checked against the article. A web search agrees with what the
   page shows. **Recommend:** open the article and confirm them.
5. **Add What helps to dyscalculia and dyslexia?** Checked facts exist, and it is
   what teachers and parents will look for. **Recommend:** yes, both, before any
   other new section. For dysgraphia, Causes comes next.
6. **Three fixes in `design.css`.** They also affect ADHD. **Recommend:** yes.
   - Card statements split short words on phones at normal text size
     ("see-ing", "lan-guage").
   - "Skip to main content" partly shows at 200% text on a phone.
   - A few long words still split without a hyphen at 200% text, such as
     "Developmental" and "Dyscalculia".
7. **D63 on the dyslexia vision card.** Your December 11 note says to use it, and
   December 16 says it isn't used on the site. I followed the newer one and used
   D64: "Understood says dyslexia is a problem with language, not with vision."
   **Recommend:** keep D64.
8. **Myth cards.**
   - Dysgraphia card 3 (laptop): no fact is about fairness. **Recommend:**
     research one, and keep the card for now.
   - Dysgraphia card 4 (explain it out loud): no fact compares speaking with
     writing. **Recommend:** the same.
   - Dyslexia card 1 has 101 words; the limit is about 90. **Recommend:** drop
     the vision training sentence.
9. **Four small changes to `facts.md`.** **Recommend:** all four, each checked.
   - G3: add what the DSM is. The page already says it, from [26].
   - G14br: free evaluations are at public schools; private schools vary.
   - L3: DLD can also occur along with conditions such as ADHD.
   - P8: add "not because of a problem with focus", which the page already says.
10. **First DLD grid.** 8.5% would normally round to 9, so "rounded to the nearest
    whole child" isn't quite true. **Recommend:** end the caption at "about how
    many have DLD", and change the note in `facts.md` to match.
11. **Legal note on dysgraphia.** It names IDEA, an IEP and a 504 plan.
    **Recommend:** add the note, as on the other pages.
12. **Small ones.** **Recommend:** leave the pages as they are for "social cues",
    "scribe", "expressive language disorder", "draw inferences", "primary
    disability", what an IEP is, "brain-related", the two definition sources,
    card 4's wording and the one-sentence cards.
13. **The logo test.** **Recommend:** point it at a page that still has the old
    logo, until every page is rebuilt.
