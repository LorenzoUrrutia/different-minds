---
name: research-facts
description: Use when Lorenzo asks to research a learning-difference topic, find sources, or add facts for the site. Finds sources, records facts in docs/facts.md as "not yet verified", then sends them to the fact-checker agent.
argument-hint: [topic and sections, e.g. "dysgraphia causes and diagnosis"]
---

# Research facts

Topic: $ARGUMENTS

This skill only adds facts to docs/facts.md. It never edits site pages.

## 1. Scope
- Restate the topic and list the sections you'll research. If none are given,
  use the sections of the existing topic pages: what it is, what it isn't,
  types, causes, signs, evaluation, what helps (teachers, parents, students),
  and myths.
- Read docs/facts.md first. Don't add facts that are already there, and note
  anything marked "Pending" or "Not confirmed" that this research could settle.

## 2. Find sources
- Search each section separately, not all at once.
- Try preferred sources (see CLAUDE.md) first.
- Use another source only when no preferred source covers the fact. Mark it ⚠.
- Never use commercial blogs, test publishers, therapy companies or
  AI-generated summaries.

## 3. Read before you record
- Take facts only from article text you actually opened and read. Never from
  search snippets, link titles or memory.
- For PDFs, use tools/pdf-to-text (`tools/pdf-to-text path/to/file.pdf`).
  Don't call a PDF tool directly. Before calling a quote verified, check by
  eye any run-together words the script lists on stderr (e.g.
  "basedonthepracticalexperience") against the PDF.
- If a page can't be read (blocked, paywalled, 403), try these in order:
  1. If WebFetch is blocked, open the page with the browser tools (@browser).
     Follow the Browser rules in CLAUDE.md: read only, never log in.
     Save the page's text to docs/sources/ as a .txt file, with the URL and
     today's date as the first lines.
  2. If that fails too and it's one of the preferred sources (see CLAUDE.md),
     ask Lorenzo to open it in his browser and paste the text.
  3. Otherwise, list it as "Could not be read" and don't use it.
  Don't work around a site's bot check or CAPTCHA with curl or a fake browser identity. Use the browser tools or ask Lorenzo.
- Keep each fact's scope exact: the age group, country, condition and wording
  strength ("often" vs. "usually") the source uses. If a number comes from one
  study, name the study.
- Copy the source's hedging words exactly: "may", "often", "some", "can". Never turn them into "usually", "are" or "most".
- In the fact itself, paraphrase. Quote only short phrases where the exact words matter.
  (The source sentences recorded in the notes, see step 4, are for checking, not for the site.)

## 4. Record in docs/facts.md
- Add a section titled "<Topic> (not yet verified)" in the same format as the
  existing sections: a table with ID, Fact and Source columns.
- Add each new source to the numbered source list with its URL and today's date.
  If it was read through the browser, add "(Checked against a saved browser
  copy: docs/sources/<file>.txt.)"
- For each new fact, record in a notes list under the table the exact source
  sentence(s) it's based on, with the source number. Copy only the sentences the
  fact rests on, not whole passages. Write the fact from those sentences, so
  the draft stays close to the source's wording and hedges.
- After the facts, list:
  - Gaps: sections with no facts found
  - Myths: which myth cards these facts could support, and which they can't

## 5. Verify
- Hand the new section to the fact-checker agent. Don't verify your own facts.
- The fact-checker can't run scripts. For each PDF source, save the output of
  tools/pdf-to-text (stdout and the stderr notes) to a file and give it the
  path.
- For each source read through the browser, give it the path of the saved copy
  in docs/sources/ and say to check against that file, since it probably
  can't open the page either.

## 6. Report to Lorenzo
- Facts confirmed, corrected and dropped (from the fact-checker's summary)
- ⚠ sources used, and sources that couldn't be read
- Gaps, and anything Lorenzo needs to decide
