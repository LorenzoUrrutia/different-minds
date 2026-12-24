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
- Tailwind default colors (for example `#7c3aed`, violet-600) and pure rainbow topic colors that are all equally bright, especially violet, electric blue, neon orange and hot pink.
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
- Check the system: every color, size and pattern is in the Design system section below; every illustration matches the one style; spacing comes from the scale. Name anything off-system and fix it, or ask the owner before adding it.
- For each decoration (illustration, tint, callout, motion), name its reason in the subject. If there isn't one, remove it and say what it was.
- Motion only answers a person's action (flipping a card, opening a section) and is turned off under `prefers-reduced-motion`.
- Check the copy: sentence case, no "click here", every link names its destination. Don't change facts, citations, simulation or reflection text while doing this; ask the owner instead.

## 4. Report
- List the tells found and fixed, anything off-system that was fixed, decorations removed for having no reason, and anything that needs the owner's decision.

## Design system
Every page uses `design.css`. The owner picked a color per topic, so that is not a tell here.

### Colors
| Variable | Hex | Use |
|---|---|---|
| `--navy` | `#2A3B57` | Site color: home hero, footer, main buttons, nav, tile names, links and rules on pages with no topic |
| `--navy-soft` | `#E4E7EE` | Soft button (Previous card) |
| `--navy-tint` | `#EFF1F5` | Section and source backgrounds on pages with no topic |
| `--navy-line` | `#C9CED9` | Header rule, footer rule, disabled button border |
| `--ink` | `#2D2520` | Body text, headings, focus ring, text on mustard and pink |
| `--ink-2` | `#5F5550` | Notes, source credits, disabled button text |
| `--white` | `#FFFFFF` | Page background, tiles, cards, text on navy, plum, burnt orange, ink blue and leaf green |

Each topic sets four variables once with `data-topic` on `<main>` or on the element.

| Topic (`data-topic`) | `--topic-strong` | `--topic-on` | `--topic-dark` | `--topic-tint` |
|---|---|---|---|---|
| ADHD, mustard (`adhd`) | `#E2AE22` | ink | `#6B4C00` | `#F9E8B4` |
| Dyslexia, plum (`dyslexia`) | `#6B2D5C` | white | `#54204A` | `#F1DFEA` |
| Dyscalculia, burnt orange (`dyscalculia`) | `#BF4A17` | white | `#8A3009` | `#F9DCCB` |
| Dysgraphia, ink blue (`dysgraphia`) | `#1D6C96` | white | `#134F70` | `#D6E9F2` |
| Speech and language, eraser pink (`speech-language`) | `#EB949B` | ink | `#8B2C3D` | `#FBDFE1` |
| Slow processing speed, leaf green (`processing-speed`) | `#4A7332` | white | `#345421` | `#E0EBD3` |

- Strong: topic hero, myth card, tile top line. Text on it is `--topic-on`.
- Dark: text, links, rules and drawing lines on white or on the tint.
- Tint: section backgrounds. Drawings are filled with 35% strong mixed with white.
- Never use the mustard or pink strong shade for text or icons on white, or behind white text.
- Use these exact hexes. Don't brighten them or swap in other shades. If a pair fails contrast, tell the owner instead of changing it.
- Always show the topic's name next to its color.
- The three simulation pages use no topic color. `data-topic="simulation"` gives them navy (`--navy`) as strong and dark, white text on it, and a light blue tint, `#E1EBF8`. Their cards on other pages keep the topic color.

### Font, type and spacing
- Atkinson Hyperlegible Next (`fonts/`, self-hosted, variable 200 to 800).
- Body `1.125rem`, line height 1.6. h1 `clamp(2.4rem, 4vw + 1.2rem, 4.25rem)`; topic hero h1 `clamp(3rem, 7vw + 1rem, 6rem)`; h2 `clamp(1.6rem, 1.5vw + 1.1rem, 2.2rem)`; h3 `1.25rem`. h1 and h2 weight 800.
- Spacing scale: `--s1` 0.5rem, `--s2` 1rem, `--s3` 1.5rem, `--s4` 2rem, `--s5` 2.5rem, `--s6` 4rem.
- Corners: 6px buttons (`--r`), 10px cards (`--r-card`). Content width 1100px. Sections are `--s6` tall on desktop and `--s5` on phones.

### Drawings
One line style on an 80 by 80 grid, shown at 76px: dark shade lines with round ends, filled shapes in the dark shade, light fill of 35% strong. Drawings are decorative (`aria-hidden`), and the words beside them say everything. No people, no clip-art brains, no icons in circles.
- Tiles: lines of text, ten-frame and number line, handwriting on ruled lines, a speech bubble, dots that arrive one by one.
- ADHD types: a checklist with the last task unfinished (inattentive), one speech bubble on top of another (hyperactive-impulsive, interrupting), half of each at the same size (combined).
- ADHD causes: many small marks on a strand of DNA (genes), two matching winding paths, one above the other, with the marker further along on the top one (brain development: the same path at a different rate, never a chart), different shapes joined by dashed lines to one point (other possible risks).

### Heroes
- Home hero: navy. The headline "Can you read this?", then one short sentence in the dyslexia simulation's symbols, white and as wide as the page (two lines on phones). "Show me" is a `<details>` button, so it works without JavaScript; it opens the answer on its own line. Then a "Try the simulation" button and one line saying the symbols are made up. The symbols are copied from `js/sim-dyslexia.js`, and a test compares them. Under the hero, one sentence says what the site is, with a button to the topics. Use only on the home page.
- Topic hero: strong color, large topic name, one definition with its source, "On this page" as a plain two-column list (one column on phones). Use on every topic page, never navy. An h1 with a word too long for a phone at 200% text (every topic but ADHD) has `class="long-name"`, so it shrinks to fit instead of splitting. So does an h2 or a card statement with a long word Chrome can't hyphenate, such as "Developmental" or "dysgraphia". No picture or strip. On a computer all six are the same height: the title on one line (a long one is smaller), an intro of at most two lines, and room for four rows of links. On phones the height follows the text.
- Subpage hero (`hero--topic hero--sub`): the parent topic's strong color, the same shape as the topic hero but smaller. A link back to the parent page, the page name (`clamp(2.2rem, 4vw + 1rem, 3.5rem)`) and one plain sentence. No "On this page" and no picture. `other-learning-differences.html` has no topic, so it adds `hero--site`, which makes the hero navy, and links back to the home page.

### Topic tiles
White card with a flat, straight 6px topic bar across the top (square top corners, 10px bottom corners), drawing, topic name in navy, and one specific, checked fact. On the home page the fact has its citation, which sits above the tile's own link. On `other-learning-differences.html` the summary says what the page covers. The whole tile is one link. Three per row on desktop, one on phones. No folder tabs. Use to choose a topic. On the home page the tiles come after the hero and the one-sentence introduction.

### Buttons
At least 44px tall, 6px corners, bold.
- Navy with white text: the main action in a section.
- Soft (`--navy-soft` with navy text): the secondary action, such as Previous card.
- White with navy text: the main action on a navy background.
- Disabled: white, `--ink-2` text, `--navy-line` border, `aria-disabled="true"` so focus stays put.
- Myth card answers: white with ink text.

### Did you know?
A tinted box (white inside a tinted section) with an h3, one checked sentence and its citation, plus squares that show the ratio in the dark shade. The number itself ("1 in 9", "Nearly one-third") is large, in the dark shade, on its own line inside the sentence. On desktop the box sits to the right of the section text; on phones it goes below. Use for one number a reader should remember, at most once per section. Skip it if there is no number.

### Myth or fact card
One card filled with the strong color, the full content width, like the simulation box. "Card 1 of 5" above, the statement very large and bold (`clamp(2rem, 4vw + 0.5rem, 3.5rem)`), `--s4` padding, three white buttons (Myth, Fact, It's complicated), "Previous card" and "Next card" below. Every card and both sides hold one height, set by the longest explanation, so the page never jumps. An answer flips the card to the explanation and moves focus to the verdict; the card position is announced. The back says "Correct!" or "Incorrect.", then "You chose: Fact.", and after a wrong answer "The correct answer is: Myth." It is always in words, never color alone. `data-answer` on each `.flip` holds the correct answer. Previous and Next announce the result again on an answered card. No flip under `prefers-reduced-motion`. Use on topic pages for common beliefs that have checked answers.

### 100 squares
Ten by ten squares standing for 100 children, the number that have the difference filled with the dark shade, the rest outlined. `figure.hundreds` holds `.hundreds-row`, then a `figcaption` with the citation. Each `.hundreds-item` has a `.hundred` grid (`role="img"` and an `aria-label` that says the count and the age group) and a bold label with the exact percentage. Round to the nearest whole child and say so in the caption. Use it for a checked percentage, or for two that need comparing. A "1 in 9" number uses Did you know? instead. At most one figure per page.

Put the figure in a `.split` with the paragraphs it belongs to: beside them on desktop, below them on phones. The paragraph with the numbers goes last, so on a phone it sits right above the figure.

### Lists and columns
- `ul.list`: plain bullets in the dark shade, `--s1` between items. Use for signs and for what helps, when each item is a short phrase or one sentence.
- `.two-col`: groups with h3 headings, side by side on desktop, `--s4` above. Use when the groups are about the same length.
- `.rows`: groups of uneven length, one full-width row each, heading on the left and text on the right, with a thin line between them. On phones the heading goes above its text.

### Every simulation
- Every new screen, round, question, Reset and the reflection opens at the very top of the page, with the menu and title in view. `SimSafety.newScreen` does this and moves focus to the new heading without scrolling. Never scroll to the task.
- While a task runs, `main.is-running` makes the hero a slim strip (back link and name) so the task is near the top. It is full size again for the reflection.
- One reflection, in `#reflection` on the same page, with the sections: what the simulation did, what it points to, something to imagine, what it can't show, where to go next, Read more. `sim-x.html#reflection` opens it without starting the simulation, and it can be read without JavaScript. The old reflection pages only redirect there.
- Opening or closing a dialog never moves the page.

### Dyslexia simulation
Used on `sim-dyslexia.html`: the subpage hero, then one screen at a time.
- Symbols (`.sym`): the site's line style on a 24 by 24 grid, one per sound, sized in em so they grow with the text. They must not look like letters, copy a real writing system, or mirror or rotate each other.
- Key (`.key`): a tinted box with each symbol, its sound and an example word. It sits right above the story, three across on phones so the key and story fit on one screen. It never sticks or covers the story.
- Coded word (`.coded`): symbols in the dark shade, always on one line. Screen readers get the separate sounds, never the word.
- Story (`.story`): 1.35rem with extra line height. Questions (`.question`): a fieldset with 44px radio rows, and errors in bold words, not color.
- Control bar (`.sim-bar sim-bar--stay`): soft "Pause or leave" and "Skip to the reflection" buttons, in view at the bottom of the window. The start card has no skip button.
- Results (`.result-col`): the two stories side by side on desktop, stacked on phones, each with a rule in the dark shade. Times and answers in words, no score.
- Start card and pause menu (`.sim-safety-*`): a white card on solid navy, so a pause covers the story.

### ADHD and dyscalculia simulations
Used on `sim-adhd.html` and `sim-dyscalculia.html`: the subpage hero, then the same start card, pause menu, `.screen` and `.sim-bar` as the dyslexia simulation. A new look must never change the tasks, timing, movement, sound or flash limits.
- Task (`.sim-task`): one tinted box, full content width, that holds the question and its answers.
- Answers (`.options` with `.option` buttons): white, 6px corners, one per row, or side by side with `.options--row`. A selected answer has a thick inner border in the dark shade.
- Control bar (`.sim-bar sim-bar--stay`): soft buttons and the Intensity menu (Mild, Medium, Strong). It stays at the bottom of the window, so sound and effects can always be stopped. On a short screen, or a phone with enlarged text, it sits below the task instead.
- Question count (`.question-count`): "Question 1 of 4" in bold above the problem, inside the text that gets focus so screen readers read it.
- Headings that only a script focuses (`h2[tabindex="-1"]`) show no outline, in all three simulations. Neither does the ADHD problem text (`.question-text`), except its brief highlight after an interruption. Everything a person can use keeps its outline.
- ADHD notifications (`.toast`): bright, mixed colors on purpose, because they stand for apps competing for attention. This is the only place colors outside the system are used. Text on them is ink.
- ADHD results (`#results`, first in `#reflection`): the score in words, a line saying it doesn't measure attention, then one `.result-col` per question with the answer chosen, the right answer and one line why. Right or wrong is said in words, never by color. Nothing on screen says right or wrong before the end. Hidden when the reflection is opened on its own.
- ADHD interruption (`.interrupt-overlay`): a white card over the dimmed page.
- Dyscalculia: the problem (`.symbol-expression`) and the dots are in the dark shade.

### Simulation cards
`.sim-feature`: a tinted box in the topic color with the simulation's name, what happens in it and a navy button (`.sim-links`), at the right on desktop and below on phones. No picture or icon. On `simulations.html` a text link to the topic page sits under the button.

### Real Voices
- Filters (`.voices-filter`): soft buttons; the chosen one is navy and has `aria-pressed="true"`. Hidden until there is a story to filter.
- Story cards (`.voice-card`): like topic tiles, with a line in the topic color on top (navy for other differences), the person, a bold quote, the topic names in words, and "Read more" as a soft button.

### Read more at the end
The last section of a topic page, no sidebar. Numbered sources: number, organization and year, then a link named after the article. A plain list with a thin rule between entries and no boxes, in two columns when there is room and one on phones. Citations in the text link to these entries. The home page does the same under "Sources".

### Current page in the menu
The page's own link has `aria-current="page"` and a thick underline. On a subpage, the parent topic's link has `aria-current="true"` and the same underline. Dysgraphia, speech and language, and slow processing speed have no link of their own, so there "Other differences" has `aria-current="true"` and the same underline.

### Phone menu
At 40rem and narrower, the navigation links sit behind a soft "Menu" button under the same header. The button has `aria-expanded` and `aria-controls`, and a chevron that points down when closed and up when open. Enter or Space opens it, Tab moves into the links, Escape closes it and returns focus to the button. The links are one per row, at least 44px tall. Without JavaScript the button is hidden and all the links show. Use on every page.
