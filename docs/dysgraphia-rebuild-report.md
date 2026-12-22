# Dysgraphia page rebuild report

December 22, 2026. Page worker's report on `dysgraphia.html`. Not committed.
The main session still has to run the fact-checker, the test changes and
`npm test`.

## Every sentence and its facts
"New" means the current page didn't have it. IDA is the International Dyslexia
Association, always written in full on the page.

| Place | Sentence (shortened) | Facts, source | Difference from the old page, and why |
|---|---|---|---|
| Hero | IDA says it is a specific learning disability | G34 [48] | Replaces the "Learning Disability" label above the title |
| Hero | IDA describes it as impaired letter writing by hand, "disabled handwriting" | G29 [48] | Replaces G1 [25] (decided December 8) |
| What is | Impaired handwriting can get in the way of spelling and writing speed | G29 [48] | New, part of G29 |
| What is | Handwriting only, spelling only, or both | G29 [48] | New, part of G29 |
| What is | Many experts: transcription (handwriting, typing, spelling) | G2 [26] | Credited to Understood |
| What is | Expressing thoughts isn't formally part of it; that is written expression disorder | G2 [26] | "Experts disagree about this" dropped, as G2 was corrected |
| What is | Often occurs along with ADHD and other differences | G10 [26] | Moved from "Why dysgraphia gets missed", which it didn't answer |
| What is | May occur alone; children usually have other problems too | G33, G34 [48] | New. Each source keeps its own strength (decided December 15). G33's "with OWL LD" is left out |
| What is | No longer an official DSM diagnosis; "specific learning disorder"; IDEA | G3 [26] | Adds what the DSM is. That gloss is in the saved copy of [26], not in a facts.md row |
| What is | IDA: can be diagnosed and treated | G34 [48] | New. The line decided December 15 for G3 beside G34 |
| What is | Experts describe the causes a little differently | Decision, December 8 | New, no citation of its own |
| What is, Motor skills | Often caused by trouble with motor skills, which can improve with help | G4 [26] | Moved from "What dysgraphia isn't" so it sits beside the IDA's view |
| What is, Motor skills | Fine motor skills hold a pencil; motor planning forms and spaces letters | G16 [26] | New, explains "motor skills" |
| What is, Memory | Orthographic coding is often impaired, and what it means | G30 [48] | New, the IDA's view |
| What is, Memory | May have trouble planning finger movements in sequence | G31 [48] | New, the IDA's view |
| What it isn't | Not a matter of intelligence | G4 [26] | Same |
| What it isn't | A student's content or ideas may not be impaired | G37 [48] | New |
| What it isn't | Isn't the same as dyslexia; reading vs. writing; share signs, often occur together | G5r [106] | Replaces G5 [30] |
| Signs | Messy handwriting and the seven-item list | G6 [26] | Same |
| Signs | Trouble writing or very poor handwriting that a child does not outgrow | G41 [110] | New. Its "other signs" part is on card 4 only |
| Why missed | Public schools, in general, aren't identifying and teaching these children | G9 [48] | Wording and source corrected |
| Why missed | Wrongly put down to lack of motivation or laziness | G9 [48] | Source changed from [25] |
| Why missed | Some tests aren't scored for handwriting or spelling | G37 [48] | New, answers the section's question |
| Why missed | Gifted students especially under-diagnosed | G9 [48] | "Gifted and dysgraphic" is now "gifted and also have dysgraphia" |
| What helps | Never too late during the school age years | G15 [48] | Limit added; the "At any age" heading contradicted it, so it is gone |
| What helps, Teachers | Four accommodations | G11, G12 [27] | Same items, one citation |
| What helps, Teachers | Many schools offer accommodations; students also need explicit teaching | G36 [48] | New |
| What helps, Parents | Ask for a free evaluation with a formal letter | G14br [107] | Replaces G14b [32] |
| What helps, Parents | Occupational and physical therapists; free at school | G14 [26] | Same |
| What helps, The whole class | Universal Design for Learning; doesn't replace an IEP or 504 plan | G13r [108] | Replaces G13 [28]; labeled as a general approach |
| Card 1, just messy handwriting (myth) | Main sign; typing and spelling too; IDA; written language skill | G6, G2 [26]; G34, G29 [48]; G18 [46] | G1 replaced. G18 stays about handwriting and doesn't say dysgraphia |
| Card 2, just lazy (myth) | Wrongly put down to laziness; teachers assume bright students aren't trying | G9, G38 [48] | Intelligence and motor sentences dropped: they don't answer "lazy" |
| Card 3, laptop is unfair (myth) | Accommodation; tools for the whole class | G11 [27]; G13r [108] | [28] replaced |
| Card 4, can explain it, can write it (myth) | Transcription trouble gets in the way of ideas; not formally part; NICHD's sign | G40, G2 [26]; G41 [110] | Rebuilt as decided December 15 |
| Card 5, writing letters backwards (myth) | Some reverse letters; symptoms, not causes; less likely once automatic | G32 [48] | New card, approved December 8 |

"Pick an answer to flip the card" and the Read more line are ADHD's own wording.

## Sections
- Built, in order: What is, What it isn't, Signs, Why dysgraphia gets missed,
  What helps, Myth or fact, Read more.
- Outside the page order: "Why dysgraphia gets missed" (`why-missed`) follows
  Signs, because it explains why those signs are misread.
- Not built: Types (no checked facts), Simulation (none exists).
- Not built, needs your yes: Causes, Diagnosis and Effects. See Decisions.
- No "Did you know?" box or 100 squares. You ruled out prevalence numbers for
  this topic, and there is no other number.

## "Then" notes and decisions applied
No item in the "Then" list names dysgraphia. Applied from elsewhere: the page
changes under batch 1 and both decisions under batch 2 in docs/audit-plan.md,
the December 8 and 15 decisions in facts.md, and "say which kind it is" from
the build notes.

Not applied: the "not legal advice" note. It is required where S5 is used, and
this page doesn't use S5. It does name IDEA, an IEP and a 504 plan.

## Removed
G1, G1b, G5, G8, G13, G14b and "though experts disagree about this". Sources
[25], [28], [30] and [32] are off the page.

## Sources cited
[26], [27], [46], [48], [106], [107], [108], [110]. None is marked ⚠ and all
have a saved copy. [48]'s copy is excerpts. [46] and [48] show "no date".

## Drawings
Three, all decorative and in the approved line style:
- a pencil on a planned letter path (fine motor skills, motor planning)
- a word and its copy with one letter picked out (holding a word in memory
  while its letters are analyzed)
- "note" with uneven spacing, drifting off the line (spacing letters, writing
  in a straight line)

## Changes needed elsewhere
Tests:
- `tests/deck.spec.js`: add `dysgraphia.html` to `rebuilt`.
- `tests/myth-fact.spec.js`: take `dysgraphia.html` out of the first loop.
- `tests/other-learning-differences.spec.js`, "every Myth/Fact card is a myth
  answered from cited facts": it looks for `.myth-fact-card`, so take
  dysgraphia out or point it at `.deck .flip`.
- Same file, "the logo never covers a nav link": it loads this page, which has
  no `.site-logo`, so it now passes without checking anything.

Shared `design.css` (not worked around in the page):
- At 200% text on a phone, "Dysgraphia" on card 1 splits as "Dysgraphi / a"
  with no hyphen. "accommodations" in Read more splits the same way, and at
  360px "Understanding" does too.
- At 200% text on a phone, the hidden "Skip to main content" link shows its
  last line at the top. `top: -100px` is too short once the link wraps. ADHD
  has the same problem.

No section ids or links have to change.

## Checks
- Shared script: all passed (axe at 1440 and 390px, before and after answering
  card 3; sideways scroll; links; citations; visible focus on 76 tab stops).
- All five cards answered by keyboard at 1440, 390, 1280 (200%) and 360px
  (200%): focus reaches the verdict, citations land, nothing is clipped, the
  height doesn't change and axe is clean. The phone menu opens and Escape
  closes it.
- Design review: no color, size or pattern outside the design system. One
  fix: "The whole class" moved under "Parents" to fill an empty column.
- Accessibility review: passed except for the two 200% text problems above.
  Long card explanations run to 64 words.
- Screenshots looked at: `screenshots/dysgraphia-rebuilt-1440.png`, `-390.png`,
  `-390-200text.png`, `-card3-answer-1440.png`, `-card3-answer-390.png`.
- Not verified: `npm test`, the fact-checker, and a real screen reader.

## Decisions for Lorenzo
1. Add a Causes section? Facts: G16, G17, G18, G30, G31. The two views now sit
   at the end of "What is dysgraphia?". G31 also says children with dysgraphia
   don't have a primary developmental motor disorder, while G17 says kids with
   motor trouble may be diagnosed with DCD. Neither is on the page.
2. Add a Diagnosis section? Facts: G14, G21, G26, G27, G34, G35, G39. G19 and
   G22 to G25 would need their own part, labeled written expression disorder.
3. Add an Effects section? Only G29, G37 and G40 bear on it, so it would be thin.
4. Add the "not legal advice" note under What helps?
5. Is the DSM gloss fine as it is, or should it become a row in facts.md first?
6. Say "public school" in the free evaluation sentence? G14br says "the
   school". facts.md notes that private-school families need to check whether
   it is free.
7. "Expressive language disorder" and "scribe" aren't defined, because no
   checked fact defines them. Research a definition, or leave them?

## Main session update (December 22, 2026)
This replaces anything above that disagrees with it.
- **Fact-checker:** report only, changed no files. The reworded sentences below
  were checked again and are supported.
- **npm test:** 209 passed, exit code 0, after the approved test changes.
- **Sources with no saved copy:** none.
- **Still open:** see `docs/swarm-report.md`.

Changed after the fact-check:
- Card 1: credit to Understood; "a child who has it may have impaired spelling only, without reading problems"
- What helps, Teachers: accommodations credited to the International Dyslexia Association and limited to students with dysgraphia
- What helps, Parents: evaluation sentences reworded
- Box heading is now "Memory and finger movements"
