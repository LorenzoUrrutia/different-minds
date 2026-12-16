---
name: design-review
description: Use after building or changing any UI, page, or component, to check the design comes from the subject and does not look AI-generated. Run it together with accessibility-review.
---

# Design review

Run this on every UI change, alongside the `accessibility-review` skill. Fix problems as you go, then rerun until the review is clean.

## 1. AI tells to avoid (unless the owner asks for them)
- Warm cream/paper backgrounds (near `#F4F1EA` / `#FBF8F3`) with hairline rules and newspaper-style columns.
- Content chopped into identical cards with the same radius and soft grey shadow everywhere; gradient washes as decoration.
- Generic icon sets (Lucide etc.) and made-up logo marks.
- ALL-CAPS eyebrow labels above headings; unnecessary labels.
- Accenting one word in a headline with color/italic/bold.
- "→" appended to links and buttons; "A · B · C" middle-dot strings; "WORD — fragment" labels.
- Numbered markers (01/02/03) unless the content is truly a sequence.
- Fade-in-on-scroll sections and hover-lift on every card.
- Near-black `#111` instead of real black; monospace for small labels.
- Tailwind default colors (for example `#7c3aed`, violet-600) and a set of equally bright rainbow shades, one per topic.
- Clip-art illustration formula: the same thick black outline and flat fill on everything, objects in white circle badges, very literal objects.
- Thick black outlines on buttons, cards and sections; pill-shaped buttons and chips everywhere.
- The default hero: headline on the left, illustration on the right, two pill buttons underneath; a row of pill chips as "on this page" links.

## 2. Principles
- Design choices come from the subject: learning differences, reading, attention, numbers, students, teachers, parents and classmates.
- The look is vibrant, colorful, illustrated and professional, because students are part of the audience. Khan Academy and BrainPOP are inspiration for the feel only: never copy their logos, characters, illustrations or layouts.
- Color and illustration are used systematically: the six topic colors (and tints of them), one illustration style, one spacing scale. A topic color always means that topic, and the topic's name is always shown with it.
- Every decoration still has a reason tied to the subject. Color and illustration are not a license to decorate.
- No photos of real children, no AI-generated photos, and nothing taken from Khan Academy or BrainPOP.
- Structure (borders, numbers, dividers) only when it carries meaning.
- Copy: plain words, sentence case, links say exactly where they go.
- Keep all accessibility rules in `CLAUDE.md`.

## 3. How to run it
- Screenshot each changed page at desktop (1440px) and phone (390px) width and look at the screenshots, not just the code.
- Go through every item in section 1 and name where it appears, or confirm it does not.
- For each visible design choice (color, border, shape, layout), say which part of the subject it comes from. If the only reason is "it looks nice", remove it or replace it.
- Check the system: every color is a topic color, a tint of one, or already in `style.css`; every illustration matches the one style; spacing comes from the scale. Name anything off-system and fix it, or ask the owner before adding it.
- For each decoration (illustration, tint, callout, motion), name its reason in the subject. If there isn't one, remove it and say what it was.
- Motion only answers a person's action (flipping a card, opening a section) and is turned off under `prefers-reduced-motion`.
- Check the copy: sentence case, no "click here", every link names its destination. Don't change facts, citations, simulation or reflection text while doing this; ask the owner instead.

## 4. Report
- List the tells found and fixed, anything off-system that was fixed, decorations removed for having no reason, and anything that needs the owner's decision.
