# Slow processing speed page rebuild report

December 22, 2026. Page worker's part of `/topic-page processing-speed`.
Nothing is committed. Still needed: the fact-checker, the test changes and
`npm test` (skill section 9, main session).

## Every sentence
"Same" means the wording of the old page, apart from layout.

| Where | Text | Facts | Changed, and why |
|---|---|---|---|
| Hero | Slow processing speed is when people need a lot of time to take in, make sense of, and respond to information. | P1 [39] | Same; moved to the hero |
| What is it | Slow processing speed is a lifelong challenge that doesn't go away with age. | P11 [39] | Two sentences joined; moved from Feelings, because it isn't about feelings |
| What is it | It often occurs along with ADHD. | P2 [39] | Same |
| What is it | The information that takes more time can be visual or auditory. | P1 [39] | Split into a sentence and two short entries |
| What is it, Visual | Information a person sees, like letters or numbers. | P1 [39] | "a person sees" explains "visual" |
| What is it, Auditory | Information a person hears, like spoken language. | P1 [39] | "a person hears" explains "auditory" |
| What it isn't | Slow processing speed has nothing to do with how smart people are, just how quickly they take in and use information. | P5 [39] | Same |
| What it isn't | It isn't a problem of intelligence or laziness. | P5 [43] | Same |
| Signs | People with slow processing speed may: (six items) | P6 [39] | Same |
| Signs, With other people | When interacting with others, people with slow processing speed may stand silently for a few seconds before responding to someone. Or they might take a long time to explain something. | P7 [39] | Page note: not "In conversation" |
| Signs, In class | A child with slow processing speed might zone out and miss what's being taught. This happens because they can't keep up with the teacher's pace, not because of a problem with focus. | P8 [42] and its page note | Adds the focus point, which is in the page note and [42]'s quote, not in P8's row |
| Feelings | People with slow processing speed might feel blindsided when they suddenly can't keep up. It can make them "freeze up" with anxiety. | P9 [43] | Same |
| Feelings | Many kids with slow processing speed also have anxiety, but it's not clear which leads to the other. | P10 [39] | Same |
| What helps | Strategies and supports can help make slow processing speed less challenging. | P11 [39] | Page note: "make it less challenging", not just "help" |
| What helps | Processing speed on its own may not be enough to qualify a student for an Individualized Education Program (IEP). | P4 [40] | Moved from What is it, because it is about support. Full name added; see decision 1 |
| What helps | They can still use classroom accommodations, such as extended time for tests. | P4, P13 [40] | The example shows what "accommodations" means |
| Teachers | Understood suggests that teachers: (eight items) | P12, P13 [40] | One credit and citation for the list, not one per item. Email item now says "encourage" and "questions or concerns" (page note) |
| At home | One educator says setting a timer helps some kids keep focused, but for many kids with slow processing speed it often makes them anxious. | P14 [41] | "keep focused"; the credit now covers this sentence, because [41] is advice, not research |
| At home | Instead of a timer, she suggests predictable routines to make sure chores and homework get done. | P14 [41] | Page note: "instead" covers only routines |
| At home | She also suggests giving short, simple directions at home, as at school. | P14 [41] | Page note: a separate tip |
| Card 1, myth | Slow processing speed means someone isn't smart / the two What it isn't sentences | P5 [39], [43] | Same |
| Card 2, myth | Kids with slow processing speed just need to hurry up / People with slow processing speed need a lot of time to take in, make sense of, and respond to information. When they suddenly can't keep up, it can make them "freeze up" with anxiety. | P1 [39], P9 [43] | First sentence reworded so "they" refers to people |
| Card 3, myth | Timers help every child focus / One educator says setting a timer helps some kids keep focused, but for many kids with slow processing speed it often makes them anxious. | P14 [41] | Credit added; hedges kept |

"Pick an answer to flip the card." and "The sources behind the numbers and
claims on this page." are ADHD's lines, not facts.

## Sections
- Built: hero, what is it, what it isn't, signs, feelings and anxiety, what
  helps, myth or fact, read more.
- Outside the page order: Feelings and anxiety (`feelings`) sits after Signs and
  before What helps, where Effects would go. It describes how it feels to fall
  behind, so it follows the signs and comes before the support.
- Left out: types, causes and diagnosis have no checked facts. Causes and
  diagnosis research is in Phase 6 of the roadmap. There is no Effects section
  on the old page, and no simulation for this topic.
- No "Did you know?" box or 100 squares: this topic has no checked number.
- The page never calls slow processing speed a diagnosis, and never says it
  isn't one.

## Page notes
The "Then" list has no note for this page. The page notes are under Batch 4 in
`docs/audit-plan.md`.

| Note | Status |
|---|---|
| P7: "When interacting with others" | Applied |
| P8: pace, not focus | Applied |
| P11: "can help make it less challenging" | Applied |
| P13: "Encourage", "questions or concerns" | Applied |
| P14: "instead" only for routines; keep "some" and "many ... often"; don't rule timers out | Applied, on the card too |
| Not a diagnosis on its own | Applied |
| Laws note (wherever S5 is used) | Not needed: S5 isn't used |

## Removed
- The "Learning Challenge" label (no fact behind it).
- "What slow processing speed is, how it shows up, and what helps", the old
  hero line. The definition replaces it.

## Sources
Cited and listed: 39, 40, 41, 42, 43, all Understood. None is ⚠. All five have
saved copies, and I compared the page with those copies. [43] is a PDF, and its
text is already in
`docs/sources/Understood-Slow-Processing-Speed-Fact-Sheet-2017.pdf.txt`.
[41] is a teacher's advice, so it is credited to "one educator". "She" comes
from the byline at the end of [41].

## Drawings
Four, all original and in the one line style:
- a letter and a number (visual information)
- a speech bubble (spoken language)
- a speech bubble, a wait, then a reply (silent for a few seconds before
  responding)
- two rows of dots, the second only half filled (can't keep up with the
  teacher's pace)

## Test changes needed
1. `tests/deck.spec.js`: add `processing-speed.html` to `rebuilt`.
2. `tests/myth-fact.spec.js`: take `processing-speed.html` out of the page loop
   at the top.
3. `tests/other-learning-differences.spec.js`, "processing-speed.html: every
   Myth/Fact card is a myth answered from cited facts": it looks for
   `.myth-fact-card`, which no longer exists. Read the new cards instead, and
   check that each verdict is "It's a myth." and each explanation has a citation.

I didn't run these tests. This list comes from reading them.

## Shared changes to consider
Card statements can hyphenate short words, because `.face .statement` in
`design.css` has `hyphens: auto` at every size. On a 390px phone at normal text
size, card 1 shows "some-one". At 200% it shows "pro-cessing". The h2 rule's
`hyphenate-limit-chars` would probably fix the first; I haven't tried it.

## Ids and links
No id or link has to change. All the old ids are kept. No page links to a
section inside this one.

## Checks
- Shared check script: all passed. That covers axe at 1440px and 390px, also
  after answering card 2; no sideways scroll at 360px or at 200% text (360, 390
  and 1440px); links; citations; and visible focus on 67 tab stops.
- Keyboard at 390px: the menu opens with Enter and closes with Escape. All three
  cards can be answered, focus goes to the verdict, and Next announces the card.
  The card height stayed at 319px throughout.
- Words split at 200% on 390px and 360px: "pro-cessing" on card 1 (with a
  hyphen), and "accommodations" in the link titles of [40] and [41] (no hyphen,
  as in ADHD's Read more).
- Design review: I replaced one drawing that looked like toggle switches, and
  shortened a link in "On this page" that wrapped. Only `design.css` is used,
  and nothing is off-system. The Visual and Auditory entries reuse ADHD's causes
  layout.
- Accessibility review: headings go in order, drawings are hidden from screen
  readers, and nothing depends on color alone.
- Not checked: a real screen reader, browsers other than Chromium, the
  fact-checker and `npm test`.

## Screenshots
In `screenshots/`: `processing-speed-rebuilt-1440.png`, `-390.png`,
`-390-200text.png`, `-card2-answer-1440.png` and `-card2-answer-390.png`.

## Decisions for Lorenzo
1. **IEP.** P4 has only the abbreviation. I wrote the full name the way the
   ADHD page does; the name itself is in S5 [103]. Should the page also explain
   what an IEP is? S5 supports "students found eligible get" one, but using it
   adds source [103] and your legal advice note.
2. **"Social cues"** isn't explained, because no checked fact defines it. Leave
   it, or research a definition?
3. **Card statement hyphens:** change `design.css` as described above?

## Main session update (December 22, 2026)
This replaces anything above that disagrees with it.
- **Fact-checker:** report only, changed no files. The reworded sentences below
  were checked again and are supported.
- **npm test:** 209 passed, exit code 0, after the approved test changes.
- **Sources with no saved copy:** none.
- **Still open:** see `docs/swarm-report.md`.

Changed after the fact-check:
- "Slow processing speed says nothing about how smart someone is. It only describes how fast they take in information and put it to use." (two places)
- With other people: reworded
- Feelings and anxiety: paragraphs swapped, and the second reworded and credited to Understood
- Read more intro no longer mentions numbers, because the page has none
