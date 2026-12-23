# Executive function and Other learning differences: rebuild report

> **Read this first (December 23, 2026).** The sentence tables below show the
> worker's wording. Many sentences were reworded after two fact-check rounds, so
> the page itself is the final text. What changed and why is in
> `docs/swarm-round-2-report.md`. Checks marked as still to do here are done.

Page worker's report for `executive-function.html` and
`other-learning-differences.html`. Nothing is committed. Still needed from the
main session: the fact-checker, the test changes and `npm test`.

## Executive function: every sentence
Every sentence is new wording. None is kept from the old page.

| Where | Sentence | Facts | Sources |
|---|---|---|---|
| Hero | Executive function is the name for the mental skills people use to plan, get organized, stay focused and manage their time. | A53 | [59] |
| What is it | Harvard's Center on the Developing Child compares these skills to air traffic control at a busy airport, where many planes are landing and taking off on several runways. | A18 | [13] |
| What is it | In a similar way, executive function helps a person work with information, tune out distractions and shift their thinking. | A18 | [13] |
| What is it | Experts don't all describe executive function the same way. | A59 | [65] |
| What is it | Understood and the Harvard center both name three main areas. | A17, A59 | [13], [65] |
| Working memory | Holding on to information and putting it to use. | A17, A59 | [13], [65] |
| Flexible thinking | Seeing something from more than one angle, and adjusting when demands or priorities change. | A59, A17 | [65], [13] |
| Flexible thinking | It is also called cognitive flexibility. | A59 | [65] |
| Inhibitory control | Tuning out distractions and holding back from something tempting. Self-control is part of it. | A59 | [65] |
| Inhibitory control | So is stopping to think before acting. | A17 | [13] |
| Skills | Understood lists skills that depend on executive function. They include: (six items) | A58 | [64] |
| Skills, items | paying attention / making plans, getting organized and deciding what comes first / starting a task and sticking with it until it's done / seeing more than one point of view / managing emotions / noticing what you're doing while you do it | A58 | [64] |
| Skills | Someone who has trouble with executive function may find it hard to deal with their feelings, concentrate or follow directions, among other things. | A57 | [64] |
| ADHD | Many people with ADHD have trouble with executive function, but studies of children with ADHD haven't found it in all of them. | A62 and Lorenzo's December 9 decision | [66] |
| ADHD | Most earlier estimates put it at about a third to half of children with ADHD. | A62 | [66] |
| ADHD | A 2019 study used newer tests with 55 children with ADHD, ages 8 to 13. | A62 | [66] |
| ADHD | Most of them had trouble with at least one executive function, and working memory was affected most often. | A62 (89%; 62% against 38% and 27%) | [66] |
| ADHD | This is one study, and its authors say ADHD differs from child to child. | A62 | [66] |
| Not a diagnosis | Understood says trouble with executive function isn't a learning disability or a diagnosis, and that "executive function disorder" isn't a diagnosis either. | A60 | [64] |
| Not a diagnosis | Many people with learning challenges have a hard time with executive function too. | A60 | [64] |
| Not laziness | Having a hard time with these skills isn't a sign of laziness or low intelligence. | A61 | [64] |
| Not laziness | Understood says people who struggle with them are as smart as anyone else and put in just as much effort. | A61 | [64] |

"The sources behind the numbers and claims on this page." is the ADHD page's
line, not a fact. "Read what helps children and teens with ADHD" is a link to
`adhd.html#what-helps`.

## Other learning differences: every sentence

| Where | Sentence | Facts | Sources |
|---|---|---|---|
| Hero | Learn about three more topics: dysgraphia, speech and language disorders, and slow processing speed. | Not a factual claim | None |
| Intro | Dysgraphia is mostly about writing. | G5r | [106] |
| Intro | The International Dyslexia Association calls it a specific learning disability. | G34 | [48] |
| Intro | Speech and language disorders are two different things. | L1 | [34], [36] |
| Intro | A speech disorder usually affects how accurately a person makes certain sounds. | L1 | [34], [36] |
| Intro | A language disorder can affect understanding other people, sharing your own thoughts, or both. | L1 | [34], [36] |
| Intro | Slow processing speed is about pace. Taking in information, understanding it and responding all need a lot of time. | P1 | [39] |
| Intro | It often comes along with ADHD. | P2 | [39] |
| Tiles | Three summaries, copied unchanged from the home page | Not factual claims | None |

## Sections
- **Executive function:** hero, What is executive function? (`executive-function`,
  existing id), Skills that depend on executive function (`skills`), Executive
  function and ADHD (`adhd`), Not a diagnosis, and not laziness
  (`what-it-isnt`), Read more (`sources`).
- **Hub:** hero, How the three topics differ (`intro`), Choose a topic
  (`topics`), Read more (`sources`). All three existing ids are kept.
- **Drawings:** three new ones. Working memory: shapes held in a box, then used
  below in a new order. Flexible thinking: two ways between the same points.
  Inhibitory control: a straight line that passes other shapes. The hub uses
  the home page's three drawings.
- No ids or links had to change.

## Audit notes

| Note in docs/audit-plan.md | Status |
|---|---|
| Then, executive-function.html:55: "Many people with ADHD ...", never "everyone" or an unqualified "most", no repeat of A48 | Applied. "People with ADHD" became "children with ADHD" in the earlier estimates, because A62 and adhd.html say children. "Most" is always tied to the 2019 study. |
| ADHD batch 5: use the research wording, not Understood's "everyone" | Applied |
| Simulations batch 2, A62: one study of 55 children, "if replicated" | Applied in part. The page says it is one study of 55 children. "If replicated" is required only with the 89% figure, which isn't used. |
| Simulations batch 2, decision 3: December 9 wording for A62 | Applied, with the same "children" change |
| Hub :36, "one is a learning disability, one is about speech and language ..." only partly supported | Applied. Each part is now its own cited fact. DLD as "a communication disorder" isn't used, because no fact says it. |
| Hub :46, G1 replaced by G29 | G1 and [25] are gone. G29's own sentence is not used, see decision 2. |
| Hub :49 L1, :60 P1 and P2 (match) | Kept, reworded |
| Batch 2: explain the difference wherever G3 and G34 appear together | Doesn't apply: G3 isn't on the hub |
| Batch 2: credit co-occurrence to each source | Doesn't apply to dysgraphia here. P2 keeps "often". |
| Batch 4: don't call slow processing speed a diagnosis, or say it isn't one | Applied |
| Decision 2, December 16: "learning differences", not "learning disabilities", in the site title | Applied: both titles end in "Different Minds" |
| Laws note (S5) | Doesn't apply: neither page names IDEA, an IEP or a 504 plan |

## Removed
- Executive function: the seven "components" list; "make decisions"; "essential
  for achieving goals"; "estimate how long tasks take"; "break down complex
  tasks"; "even when the person is motivated and capable"; "People with ADHD
  often experience challenges".
- Hub: G1 and source [25]; "aren't the same kind of thing"; facts in the tiles.

## Facts that are missing
Each needs `/research-facts` before the page can have it:
- What helps with executive function. The page links to the ADHD page instead.
- Signs of executive function trouble, or signs by age. [64] has a list that
  isn't in facts.md.
- How the skills develop with age. [64] and [13] both cover it.
- How executive function is tested. [64] covers it.
- Everyday examples of the three areas. [65] has one for each.
- Not used from A60: "common in people with some forms of neurodivergence",
  because no saved source used here defines "neurodivergence".

## Sources
- Executive function: 13, 59, 64, 65, 66. Hub: 34, 36, 39, 48, 106. No ⚠
  sources.
- [59] has no saved copy in docs/sources/, so the hero sentence was compared
  only with A53 and the quote in facts.md's notes.
- [13] is a PDF with no date in its facts.md entry, so it says "no date".
- [48]'s saved copy is excerpts.

## Test changes needed
All in `tests/other-learning-differences.spec.js`:
1. "the hub links to each topic page with descriptive link text": the menu text
   is now "Other differences" (lowercase d), and the links are named
   "Dysgraphia", "Speech and language disorders" and "Slow processing speed".
   Change the names in `topics` and look for the exact name inside
   `main .tile`, because the footer has the same links. Keep the address, 200
   and "click here" checks.
2. "the logo never covers a nav link": the hub no longer has `.site-logo`.
   Point the test at a page that still has the old design, such as
   `simulations.html`, after confirming the logo shows there.
3. "every page with the main nav links to Other Differences": should pass
   unchanged, since that name match ignores case.

Neither page has myth cards, so `deck.spec.js` and `myth-fact.spec.js` don't
change.

## Shared changes to consider
1. `tools/check-page.js` reports "visible focus" as failed for the hub's three
   tiles. This is a false alarm: the outline is drawn on the tile, not the
   link. It was measured (3px solid) and seen in a screenshot, and the home
   page's tiles work the same way. The tool could also accept an outline on
   `.tile`.
2. `design.css`: at 360px and 200% text, "Understanding" in the hub's Read more
   list splits with no hyphen. The rule that prevents this works only inside
   `main[data-topic]`, and the hub has no topic. Extending `container-type` to
   `.reads` on pages with no topic would fix it. The home page has the same gap.

## Checks
- `tools/check-page.js`, executive-function: all passed. At 200% text on a phone,
  "diagnosis" in one heading breaks with a visible hyphen.
- `tools/check-page.js`, hub: all passed except the false alarm above.
- Clicked in Chromium: both links from executive function to the ADHD page, the
  ADHD page's link back, the hub's home link and its three tiles. All landed.
- design-review: no listed tells found. accessibility-review: headings in order,
  drawings hidden from screen readers, focus visible.
- Screenshots looked at: `screenshots/executive-function-rebuilt-` and
  `screenshots/other-learning-differences-rebuilt-`, each with `1440.png`,
  `390.png` and `390-200text.png`.
- Not checked: `npm test`, a real screen reader, any browser but Chromium.

## Decisions for Lorenzo
1. **"Children" in the ADHD estimates.** Your note says "people with ADHD"; A62
   says children. Recommendation: keep "children".
2. **G29 on the hub.** Its "disabled handwriting" definition is on the dysgraphia
   page in plainer words. The hub uses G5r and G34 because they answer how the
   topics differ. Recommendation: keep it this way.
3. **Percentages from the 2019 study.** The page says "most" and "most often",
   without 89% or 62%. Recommendation: leave them out, since it is one small
   study.
4. **More on executive function.** Recommendation: research what helps first,
   then signs.
