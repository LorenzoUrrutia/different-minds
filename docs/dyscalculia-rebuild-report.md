# Dyscalculia page rebuild report

December 22, 2026. Page worker's report for `dyscalculia.html`. Not committed.
The fact-checker run and `npm test` (skill section 9) are still to be done by the
main session.

Files: `dyscalculia.html`, `img/sim-dyscalculia.png`, five screenshots, this report.

## Decisions Lorenzo needs to make
1. **Add a What helps section?** The old page had none, so I didn't add one.
   Facts C6, C7, C38, C39 and C40 could support it. Without it, support is
   mentioned only on card 2. I recommend adding it.
2. **Add How it affects school and life, or What it isn't?** Also not on the old
   page. The first could use C31–C33, C35, C44–C46 and C47; the second C5, C27, C36.
3. **The simulation and the facts.** The simulation changes the math symbol and
   moves the dots. The audit found no fact that numbers or symbols look unstable
   to people with dyscalculia. The page says only what the simulation does, but
   the simulation's own text still says numbers "can feel unstable". Should that
   text change before this page links to it?
4. **Source [23].** Only its abstract was read. Its authors, title, year and
   journal were never checked, but Read more has to show them. Can you confirm
   them from the article? The link also showed a bot check on December 10.
5. **Card 4 and the 30–40% figure.** The card note says "often occur together";
   the co-occurrence note says to use 30–40% "wherever" co-occurrence is given. I
   put the figure in What is dyscalculia and kept the card's wording plain. OK?
6. **Cards 3 and 5 are one sentence each,** because the notes allow only that
   claim. Both cards are mostly empty, since all cards share one height. Keep?

## "Then" notes (docs/audit-plan.md)
| Note | Status | Reason |
|---|---|---|
| Laws: add a "not legal advice" note wherever S5 is used | Applied | S5 isn't cited, but C19 names the law IDEA, so the note follows that paragraph, in ADHD's wording |
| Prevalence: C2 range, estimates vary, no comparison with dyslexia, no "worldwide" | Applied | 3–7%, then the 1.3–10.3% range of earlier estimates |
| Causes: rewrite from C10–C18, drop the Gaps items, keep hedges | Applied | Uses C11, C12, C13. C10, C14, C15, C16 are used in other sections. C17 (severity levels) and C18 (why less is known) don't say what causes dyscalculia, so they are left out. C12's "as common as dyslexia" is left out because of the prevalence note |
| Diagnosis: rewrite from C19–C26 | Applied | Uses C19–C22, C24, C26, plus C15. C23 is detail for the evaluation page. C25 is a German process, not a US one |
| Diagnosis: replace "the two main criteria", don't count criteria | Applied | C24's wording instead |
| Diagnosis: drop "often the first to notice" unless in C20's wording | Applied | C20's wording, credited to Brendan Hodnett and Understood |
| Co-occurrence: S3, "about 30–40% of people with dyscalculia", credited to a 2019 summary of the German clinical guideline; no "varies" note, no 17–60%, "2 in 3" or 6% | Applied | In What is dyscalculia. Card 4 has no figure (decision 5) |
| Card 1 (math anxiety): C5 at its strength, with C27 | Applied | One study, "largely dissociate", and says the group came from the study's definition |
| Card 2 (can learn math): C38 framing, C38/C39 examples, C40 without effect size | Applied | Examples are from C38; C39 wasn't needed |
| Card 3 (trying hard): only "not caused by laziness" | Applied | C36 only; both old claims dropped |
| Card 4 (dyslexia with numbers): D1, C facts, "big differences", often occur together, no odds ratio, no phonological line, not math-only | Applied | D1, C10, C35, C41 |
| Card 5 (low IQ): only "not caused by low intelligence" | Applied | C36 only; no "no link", IQ number or arts line |
| Symptoms page: replace the "What dyscalculia affects" chain; remove "visual processing"; reorganize signs by age; drop unsupported signs | Not applied | It is for `dyscalculia-symptoms.html`. This page has no chain, no visual item and no unsupported sign |
| Credit C35's "research shows" part to Understood | Not applied | That part isn't used. The C35 sentences that are used are credited to Understood |
| Evaluation page: general evaluation from C19–C26; drop "intake interview", "explains the cause", "recommends supports" | Not applied | It is for `dyscalculia-eval.html`. None of those phrases is on this page |

Your extra rules: ids `symptoms` and `diagnosis` kept; signs are one plain list,
not profiles; simulation section, image and approximations note added.

## Every sentence and its facts
| Section | Sentence (short form) | Facts | Source | Change from the old page |
|---|---|---|---|---|
| Hero | Lifelong learning disorder, hard to understand math concepts and numbers | C10 | 91 | Old definition had no source |
| What is | Marked, persistent problems with arithmetic and math facts | C1 | 21 | "Primarily" has no source |
| What is | Affects the most basic skills | C10 | 91 | New |
| What is | Part of specific learning disorder; that also covers reading and written expression | C8 | 88 | New |
| What is | About 30–40% also have a reading and/or spelling disorder | S3 | 21 | New, from the note |
| What is | 3–7%; estimates vary; earlier estimates 1.3% to 10.3% | C2 | 21, 89 | "Worldwide" dropped |
| What is | 100 squares: low end 3%, high end 7%, and caption | C2 | 21 | New |
| Signs | All kids have trouble at times; kids with dyscalculia struggle a lot more | C27 | 94 | New |
| Signs | Signs vary by person and age; not everyone struggles in all areas | C16 | 91 | Replaces "spectrum" and "types" |
| Signs | Eight common signs | C28 | 91 | Replaces three signs with no source |
| Signs | Non-math skills: short-term memory, focus, writing | C35 | 91 | New |
| Causes | Exact causes not known | C11 | 91 | Reworded |
| Causes | Experts believe neurodevelopmental; imaging studies small, no clear conclusions | C11, C12 | 91 | "Systems for understanding numbers" dropped |
| Causes | Runs in families; researchers think genetics play a role | C13 | 91 | Genetic mechanism dropped |
| Diagnosis | Parents and kindergarten teachers may notice; sometimes clear only later | C20, C14 | 91 | Replaces "often the first" |
| Diagnosis | 2009 guide recommended screening all students | C21 | 93 | "Classroom assessments" dropped |
| Diagnosis | A screening result isn't a diagnosis | C19 | 91 | New; follows from a specialist evaluation being the only way to know |
| Diagnosis | Specialist evaluation is the only way to know; set of tests; skills beyond math; strengths | C19, C22 | 91 | "Helps determine the right support" dropped |
| Diagnosis | Observation, interviews, family history, school reports | C24 | 88 | Replaces "two main criteria" |
| Diagnosis | Typically diagnosed early in school; may not be recognized until adulthood | C15 | 88 | Replaces the "formal math instruction" line |
| Diagnosis | Free at public schools, under IDEA; private specialist after high school | C19, C26 | 91 | New |
| Diagnosis | Not legal advice | Site note | none | From the laws note |
| Card 1 | Not the same as math anxiety; the study | C27, C5 | 94, 23 | Rewritten from the note |
| Card 2 | Can learn; teaching, accommodations, specialist help | C38, C40 | 91, 21 | Rewritten from the note |
| Card 3 | Not caused by laziness | C36 | 91 | Rewritten from the note |
| Card 4 | Dyslexia, dyscalculia, big differences | D1, C10, C35, C41 | 1, 91, 95 | Rewritten from the note |
| Card 5 | Not caused by low intelligence | C36 | 91 | Rewritten from the note |
| Simulation | What the two tasks do; intensity | None: checked in the code and by running it | none | New |
| Simulation | Approximations note | Site note, same as ADHD | none | New |

Card statements and answers are unchanged.

## Sections
- Built, in page order: What is, Signs (`symptoms`), Causes, Diagnosis, Myth or
  fact, Simulation, Read more.
- "Dyscalculia Profiles" is now "Signs of dyscalculia".
- Left out: What it isn't, Types, Effects, What helps (decisions 1 and 2). No
  fact names types of dyscalculia.

## Old content removed
"Worldwide", "formal math instruction begins", "spectrum", "different levels and
types", "brain areas may function differently" as a flat claim, "two main
criteria", "confirms the diagnosis and helps determine the right support",
"trying as hard as they can", "differences kids can't control", phonological
processing, "no link between dyscalculia and IQ", "average to above-average
intelligence", the arts and creativity line, and two "Click here" links.

## Design choices
- **Did you know?** Not used. The prevalence is a range, so the 100 squares show
  its two ends. The labels say "Low end" and "High end".
- **Squares caption** says "person", not "child", because C2 covers all ages.
- **Drawings:** two plants branching differently ("a difference in how the brain
  grows and develops") and a family tree of squares ("tends to run in families").
- **C45** (common co-occurring conditions) is left out, to keep its anxiety apart
  from the math anxiety card.
- Design review: no items from its list of AI tells found, and nothing off-system.

## Sources
Cited: 1, 21, 23, 88, 89, 91, 93, 94, 95. None is marked ⚠. All have a saved copy;
[23] is the abstract only, and [88] and [89] are excerpts.

## Links and ids
- `#symptoms`, `#causes`, `#diagnosis` and `#quiz` kept.
- `#what-is-dyscalculia` is now `#what-is`, to match ADHD. Nothing linked to it.
- Links in from the symptoms and evaluation pages land.

## Changes needed outside this page
- `tests/deck.spec.js`: add `dyscalculia.html` to `rebuilt`.
- `tests/myth-fact.spec.js`: remove `dyscalculia.html` from the first loop ("works
  with the keyboard and a screen reader" and "text is not clipped at 200%").
- `design.css`: at 200% text on a phone, "Dyscalculia" on cards 1 and 4 splits
  with no hyphen ("Dyscalcul/ia"). The statement needs a shrink rule like the
  one for `h1.long-name`. Other topics with long names may have it too.

## Checks
- `check-page.js dyscalculia 1`: all checks passed (axe at 1440px and 390px,
  before and after answering; no sideways scroll at 360px or at 200% text; visible
  focus on 78 tab stops; links; citations; headings).
- Answered all five cards by keyboard: focus moves to the verdict and the deck
  height stays the same.
- Words split at 200% on a phone: "Dyscalculia" (above) and "another" (with a
  hyphen; also at normal size on a phone). At 360px, "developmental" in the title
  of [89].
- Screenshots, all looked at: `screenshots/dyscalculia-rebuilt-1440.png`,
  `-390.png`, `-390-200text.png`, `-card1-answer-1440.png`, `-card1-answer-390.png`.
- `img/sim-dyscalculia.png` is 1920 by 1520, like ADHD's: the dots task at High.
- Not checked: a real screen reader, the outside links, `npm test`, fact-checker.

## Main session update (December 22, 2026)
This replaces anything above that disagrees with it.
- **Fact-checker:** report only, changed no files. The reworded sentences below
  were checked again and are supported.
- **npm test:** 209 passed, exit code 0, after the approved test changes.
- **Sources with no saved copy:** none.
- **Still open:** see `docs/swarm-report.md`.

Changed after the fact-check:
- The 2009 practice guide is "for elementary and middle schools" (C21)
- "A screening result isn't a diagnosis. [91]" replaced by "Screening looks for risk. [93]"
- Simulation description adds the Roman numeral step and the changing gaps
- Card 1: children's ages
- American Psychiatric Association sentences: adds neuropsychological testing (C24)
- Basic skills, everyday trouble with math, evaluation and family sentences reworded
