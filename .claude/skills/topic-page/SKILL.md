---
name: topic-page
description: Use when asked to rebuild one learning-difference page (ADHD, dyslexia, dyscalculia, dysgraphia, speech and language, slow processing speed) from checked facts in the approved design.
argument-hint: [one topic, e.g. "adhd"]
---

# Rebuild one topic page

Topic: $ARGUMENTS

One run rebuilds one main page (`<topic>.html`). Subpages (types, evaluation,
signs, executive function) are separate runs that follow section 11. CLAUDE.md applies to everything here.
"Ask" means ask Lorenzo, or report to whoever gave you the task and wait.

## Who does what
Several page workers may run at once in this folder, sharing one test server.
A session that runs this skill on its own does both jobs.

### Page worker
- Edit only `<topic>.html`, this topic's images in `img/`, its screenshots in
  `screenshots/` and `docs/<topic>-rebuild-report.md`. Put scratch files in a
  temp folder outside the project.
- Never run a git command that changes anything. Never edit the roadmap, tests,
  `design.css`, `js/`, or other docs or pages.
  If the page needs a shared change, describe it in the report and don't work
  around it in the page.
- Don't run `npm test` or start agents. Check your own page (section 8).
- Never start or stop the server. It is at `http://127.0.0.1:4173/`; if it
  isn't answering, ask.
- Write the report (section 10). The page isn't done until the main session has
  run its checks.

### Main session
- Before starting workers: `design.css`, `js/deck.js` and `js/menu.js` exist,
  and `npx http-server -p 4173 -c-1 -s .` is running in the background. Leave
  it running until every worker has finished. `npm test` reuses it.
- After the workers finish, run section 9 for every page.
- Make the test changes `docs/roadmap.md` lists as approved, and make shared
  changes only after Lorenzo agrees.
- Don't commit a page until Lorenzo has reviewed it.

## 1. Read first
- `docs/facts.md`: the topic's section with every note under its tables, "How
  to use this file", "Claims to avoid" and the matching "Sources" entries.
- `docs/audit-plan.md`: the topic's sections, every "Decided" list, and every
  note under "Then" that names this page, this topic or all pages. For
  dysgraphia, speech and language, and slow processing speed, the page notes
  are under their batches, not under "Then": read both.
- `docs/roadmap.md`: rebuild notes and approved test changes for this topic.
- The current `<topic>.html`.
- "Design system" in `.claude/skills/design-review/SKILL.md`.
- `adhd.html` and `index.html`. They show the finished design. For wording,
  facts.md and the "Then" notes win.

## 2. Page order and content
1. Hero: topic name, one definition with its source, "On this page"
2. What is it (`what-is`)
3. What it isn't (`what-it-isnt`)
4. Types or profiles (`types`)
5. Signs (`signs`)
6. Causes (`causes`)
7. Diagnosis (`diagnosis`)
8. How it affects school and life (`effects`)
9. What helps or Getting support (`what-helps`)
10. Myth or fact (`quiz`)
11. Simulation (`sim`)
12. Read more (`sources`)

- Build the sections the current page has. Leave
  out any with no checked facts and report it. If facts.md could support a
  section the page doesn't have, list its fact numbers and ask.
- If the current page has a section that doesn't fit this order (such as
  "Speech or language?"), keep it, place it where it fits, and say where and
  why. A "Then" note that removes or renames a section beats this order.
- Every sentence answers its section's question (no treatment in Causes). If a
  note asks for one that doesn't, leave it out and ask.
- A new sentence from a note goes in the section the note names, before any
  list or columns. If the shared CSS has no spacing there, say so.

### Page shell
Start from the header, footer and section markup in `adhd.html`, then:
- Load `design.css`, and `js/site.js`, `js/menu.js` and, if the page has myth
  cards, `js/deck.js`, at the end of `<body>`.
- Set `data-topic` on `<main>`, and `<title>` to "<Topic> | Different Minds".
- Keep the page's description and its two sharing tags (`og:title`,
  `og:description`) in step with the page. Ask before changing a description.
- The hero has no picture. Its intro is at most two lines on a computer.
- Images go in `img/`. If the topic has a simulation and no
  `img/sim-<topic>.png`, screenshot the simulation and add it.
- Pick any "Did you know?" number by the Design system's rule, and name your
  choice in the report.

## 3. Facts and wording
- Use only facts in the facts.md tables, never "Gaps" or "Claims to avoid".
- Keep numbers and hedging words exactly ("often", "about", "may", "some
  people propose").
- State the fact and let the citation show the source. "Stating facts and
  naming sources" in CLAUDE.md says when a name stays. This replaces older notes
  in facts.md and audit-plan.md that ask for a credit in the sentence.
- When leaving out a name, keep every hedge that came with it ("studies link",
  "many experts see", "in one study"). If the claim would sound more certain
  than the source, add the hedge the source supports or report it.
- Describe people as the fact does ("children with inattentive ADHD", not
  "inattentive children").
- Before finishing, compare each sentence with its fact row: hedges, numbers,
  age group and country, and that its citation is right after it.
- Don't copy a source's sentence. Reword it. Quote it, with the name, only
  if the exact words matter.
- Use the common word and at most one official term.
- A term may be defined from a saved copy in `docs/sources/` if the sentence
  cites that source.
- Any page that names IDEA, an IEP or a 504 plan has the note "This site isn't
  legal advice. Families can check with their school or a disability rights
  organization." (`<p class="note">`), once, in the
  section about support or evaluation where families would act on it.
- When a name stays, CDC is fine as it is. Write other organizations' names in
  full. Describe a person or group in plain words using only facts.md and saved
  copies; if they don't say enough, report it.
- Give the year when a sentence reports a past role or opinion. Use US spelling
  and style ("Dr."), except in quotes and titles.
- Apply every "Then" note for this page.
- If notes or facts conflict, a fact you need is missing, or facts.md and a
  saved copy in `docs/sources/` disagree, don't go beyond the facts. Report it
  and ask.

## 4. Sources
- The number on the page is the number in facts.md, letter suffix included.
  Never renumber.
- Cite the numbers in the fact's row that support that sentence, checked
  against the quotes under the table. A "Then" or "Decided" note that names
  sources wins.
  `<a class="cite" href="#source-11b" aria-label="Source 11b">[11b]</a>`
- In a list, one citation on the line above it is enough when one source
  supports every item.
- Read more lists exactly the numbers cited on the page, myth cards included,
  in order (8, 8b, 10):
  `<ul class="reads sources-list">` with `<li class="read" id="source-11b">`
- Organization and URL come from the "Sources" entry. The year is its latest
  reviewed or modified year, otherwise the publication year. If it has none,
  write "no date". The link text is
  the article's full title in sentence case, subtitle included.
- Report every ⚠ source the page cites.

## 5. Myth cards
- All three buttons (Myth, Fact, It's complicated) appear on every card, so the
  choices don't give away the answer.
- The script writes the result ("Correct!" or "Incorrect.") from `data-answer`
  on each `.flip`.
- Each explanation cites its sources and stays under about 90 words. The
  longest one sets the height of every card.
- Keep the current page's statements and answers unless a note changes them.
  Ask before adding or removing a card, or changing an answer.
- If a statement is wider or narrower than its facts, keep it, say in the
  explanation exactly who or what the facts are about, and report it with a
  suggested statement.
- Copy the card markup from `adhd.html`.

## 6. Drawings
Original inline SVG in the Design system's line style. Each one shows something
the text beside it says; if you can't name that sentence, leave it out. Copy the line
style of the drawings in `adhd.html`. No people, nothing copied.

## 7. Links and ids
Keep existing section ids, even where they differ from section 2 (for example
`dyscalculia.html#symptoms`). Search the site for links into the page and check
each one lands, and check every link out of it. List any id or link that has to
change.

## 8. Worker checks
Run these on your page only, starting with
`NODE_PATH="$PWD/node_modules" node tools/check-page.js <topic> <card number>`.
It covers axe, scroll, focus, links, sources and the five screenshots. Look at
the pictures too: it lists words split across lines but can't tell whether a
hyphen shows. A heading or card statement that splits a word without one gets
`class="long-name"`.
- axe reports nothing at 1440px and 390px, also after answering a card.
- Everything works by keyboard and focus is always visible.
- No sideways scroll at 360px, or at 200% text, and no words cut mid-word.
- Links (section 7).
- design-review and accessibility-review, skipping their full test suite step.
- Screenshots, then look at them: `screenshots/<topic>-rebuilt-1440.png`,
  `-390.png`, `-390-200text.png`, and one answered card at each width
  (`-card<n>-answer-1440.png`, `-390.png`).
- Search `tests/` for the page's name and list the test changes it needs (file,
  test name, what to change). Expect two: add the page to `rebuilt` in
  `tests/deck.spec.js`, and remove it from the loop in
  `tests/myth-fact.spec.js`. Never bend the page to pass an old test.

## 9. Main session checks
1. fact-checker agent on the page. Tell it to compare every sentence, card and
   source entry with docs/facts.md, to start from the worker's fact numbers, to
   list sources with no saved copy, to report problems, and not to change any
   file. If the page cites a PDF, run `tools/pdf-to-text` first and give it the
   output file. Fix findings that stay within facts.md, report those that need
   facts.md to change. Plan for two rounds: run it again on the changed
   sentences only. If you can't
   start agents, report that this check is still needed.
2. Make the approved test changes, then `npm test`. If a test fails that has no
   approved change, report it.
3. Add the results of both, and the sources with no saved copy, to the page's
   report.

## 10. Report
Write `docs/<topic>-rebuild-report.md`:
- A table of every sentence on the page, cards and boxes included: the fact
  numbers behind it and, if it differs from the current page,
  why.
- Sections built, left out, or placed outside the page order
- Each "Then" note: applied, or why not
- Old claims and content removed
- Sources cited, with ⚠ ones named
- Test changes, shared changes, and ids or links that must change
- Results of each check, the screenshot names, and what you couldn't verify
- Decisions Lorenzo needs to make

## 11. Subpages
A subpage goes with a parent topic page, such as `dyslexia-eval.html` with
`dyslexia.html`. Sections 1 and 3 to 10 apply, with the file name in place of
`<topic>`. This section replaces section 2, except "Page shell".

- **Hero:** the parent topic's color, smaller. Page name, one plain sentence,
  and a clear link back to the parent. No "On this page".
  ```html
  <main id="main" data-topic="dyslexia">
  <section class="hero--topic hero--sub" aria-labelledby="page-h"><div class="wrap">
  <p class="back"><a href="dyslexia.html#diagnosis">Back to the dyslexia page</a></p>
  <h1 id="page-h">Dyslexia evaluation</h1>
  <p class="lede">One plain sentence. [citation]</p>
  </div></section>
  ```
  The link goes to the section of the parent that links here. A page with no
  topic leaves out `data-topic`, adds `hero--site`, and links to the home page.
- **Menu:** the parent topic's link has `aria-current="true"`. A page that is
  itself in the menu keeps `aria-current="page"`.
- **Sections:** only the ones the page needs, then Read more (`sources`). White
  and tinted bands alternate, starting with white.
- **Don't repeat the parent.** Read it first. Go one step deeper or be shorter.
  A fact the page can't do without may appear on both, in different words and
  as briefly as possible.
- **Wording:** every sentence comes from checked facts with a citation, in our
  own words, never copied from a source.
- **Siblings:** pages that are a set (the three ADHD types, the three
  evaluations, the two signs pages) use the same sections in the same order. A
  section one of them has no facts for is left out there and reported.
- **Too few facts:** build what the facts support and report what is missing.
- Facts, sources, drawings, links and checks follow the same rules as topic
  pages. Myth cards and simulations stay on the parent.
- Workers with several pages write one report for the group.
