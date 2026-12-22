---
name: topic-page
description: Use when asked to rebuild one learning-difference page (ADHD, dyslexia, dyscalculia, dysgraphia, speech and language, slow processing speed) from checked facts in the approved design.
argument-hint: [one topic, e.g. "adhd"]
---

# Rebuild one topic page

Topic: $ARGUMENTS

One run rebuilds one main page (`<topic>.html`). Subpages (types, evaluation,
executive function) are not part of it. CLAUDE.md applies to everything here.
"Ask" means ask Lorenzo, or report to whoever gave you the task and wait.

## 0. Before starting
`design.css`, `js/deck.js` and `js/menu.js` must exist. If one is missing, stop
and report it.

## 1. Read first
- `docs/facts.md`: the topic's section, "How to use this file", "Claims to
  avoid" and the matching entries under "Sources".
- `docs/audit-plan.md`: the topic's sections and every note under "Then" that
  names this page, this topic or all pages.
- The current `<topic>.html`.
- "Design system" in `.claude/skills/design-review/SKILL.md`.
- `design/mockups/final-adhd.html` and `final-home.html`.

The mockups show the design. Their wording is not approved copy: where it
differs from facts.md or a "Then" note, follow facts.md and the note.

## 2. Page order
1. Hero: topic name, one definition with its source, "On this page"
2. What is it (`what-is`)
3. What it isn't, if the page has it (`what-it-isnt`)
4. Types or profiles, if any (`types`)
5. Signs, if any (`signs`)
6. Causes (`causes`)
7. Diagnosis (`diagnosis`)
8. How it affects school and life, if the page has it (`effects`)
9. What helps or Getting support, if any (`what-helps`)
10. Myth or fact (`quiz`)
11. Simulation, if any (`sim`), saying it is an approximation
12. Read more (`sources`)

- Every section needs checked facts. Leave out any section with none and report
  it as a gap. Never fill a gap from memory.
- If the current page has a section that doesn't fit this order (such as
  "Speech or language?" or "Feelings and anxiety"), keep it. Put it where you
  think it fits, and say where and why in the report.
- A "Then" note that removes or renames a section beats this order. For
  example, the dyslexia profiles go away.

### Page shell
Start from the header, footer and section markup in `final-adhd.html`, then:
- Remove the mockup banner, and remove `../../` from links.
- Load `design.css` instead of `final.css`.
- Replace the inline scripts with `js/site.js`, `js/menu.js` and, if the page
  has myth cards, `js/deck.js`, at the end of `<body>`.
- Set `data-topic` on `<main>`, and keep the current page's `<title>`.
- Images go in `img/`. The ADHD simulation picture is `img/sim-adhd.png`.

## 3. Facts
- Use only facts listed in the facts.md tables. Never use "Not confirmed",
  "Pending", "Gaps" or "Claims to avoid" items.
- Plain language, but keep numbers and hedging words exactly ("often",
  "about", "may", "some people propose"). Keep the credit when a fact or note
  names who says it.
- Apply every "Then" note for this page.
- If two notes conflict, a note conflicts with a fact, or a fact you need is
  missing, stop and ask.

## 4. Source numbers
The number on the page is the number in facts.md, letter suffix included.
Never renumber.
- Cite every number in the fact's row, unless a note says which one to use:
  `<a class="cite" href="#source-11b" aria-label="Source 11b">[11b]</a>`
- Read more lists exactly the numbers cited on the page, including inside myth
  cards, in order (8, 8b, 10):
  `<ul class="reads sources-list">` with `<li class="read" id="source-11b">`
- Organization, year and URL come from the facts.md "Sources" entry. The link
  text is the article's name.
- Report every ⚠ source the page cites.

## 5. Myth cards
- All three buttons (Myth, Fact, It's complicated) appear on every card, so the
  choices don't give away the answer.
- Verdicts are "It's a myth.", "It's a fact." or "It's complicated."
- Each explanation cites its sources.
- Keep the current page's statements and answers unless a note changes them.
  Ask before adding or removing a card, or changing an answer.
- Copy the card markup from `final-adhd.html`.

## 6. Drawings
Original inline SVG in the Design system's line style. Each one shows something
the text beside it says; if you can't name that sentence, leave it out. ADHD's
drawings are in `design/mockups/make_final.py`. No people, nothing copied.

## 7. Links and ids
Keep existing section ids, even where they differ from section 2 (for example
`dyscalculia.html#symptoms`). Before finishing, search the site for
`<topic>.html#` and check each link lands. List any id or link that has to
change.

## 8. What you may edit
You may edit `<topic>.html` and add image files for it in `img/`.

Never edit tests. Don't touch `design.css`, `style.css`, `js/`, `tests/`,
`docs/`, other pages or `design/mockups/`. If the page needs a shared change, describe it in your
report and don't work around it in the page. The same applies to fixes the
review skills suggest.

## 9. Checks
1. fact-checker agent on the page's text. Tell it to compare every sentence,
   card and source entry with docs/facts.md, to report problems, and not to
   change any file. If you can't start agents, report that this check is still
   needed.
2. `npm test`, judged by its exit code. Tests that still expect the old page
   will fail. Never edit a test or bend the page to pass one. List each change
   the page needs (file, test name, what to change). The main session makes
   them after Lorenzo approves. `docs/roadmap.md` may already list approved
   changes for this page; check your list against it.
3. design-review and accessibility-review.
4. Screenshots at 1440px and 390px in `screenshots/`. Look at them.

Don't commit until Lorenzo has reviewed the page.

## 10. Report
- Sections built, and gaps left out
- Sections that didn't fit the page order, and where you put them
- Test changes the page needs
- Each "Then" note: applied, or why not
- Old claims and content removed
- Sources cited, with ⚠ ones named
- Ids or links that must change
- Shared changes needed
- Results of each check, the screenshot names, and what you couldn't verify
- Decisions Lorenzo needs to make
