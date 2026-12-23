# Ten smaller pages: rebuild report

December 23, 2026. Four subagents rebuilt nine subpages and the other learning
differences page at the same time. The ten pages are not committed and nothing
was pushed. The simulations, the reflection pages and `real-voices.html` were
not touched (checked by comparing file checksums from before the start).

## Result
- All ten pages use the approved design and keep their file names.
- `npm test` on the final pages: 230 passed, none failed. It ran as three parts
  (77 + 77 + 76), each with exit code 0.
- The run before that had three 30-second timeouts, on tests for the dysgraphia
  quiz and the dyslexia and ADHD simulations. I had started the link clicker at
  the same time and the computer was overloaded. All three passed on the next
  run, with no change to any file.
- Two fact-check rounds found no wrong number, age or citation number. They did
  find sentences that said something slightly different from their source. All of
  those are fixed.

## Committed before the workers started
`d11e520`: the smaller hero in `design.css`, the Subpages section in the
topic-page skill, and the matching notes in the design-review skill. `npm test`
passed first (209 tests). The home page and the six topic pages did not change:
49 screenshots at four widths, some at 200% text, were identical before and after.

## The pages
Each worker report has the sentence table, the audit notes (applied or not, with
the reason), and what was removed. The tables show wording from before the
fact-check, so read the pages for the final text.

| Page | What it covers | Words | Sources |
|---|---|---|---|
| `adhd-inattentive` | The 9 signs, how it can look and be missed, how the type is decided, the ADD name, links to the other two types | 627 | 6 |
| `adhd-hyperactive-impulsive` | The 9 signs, daily life, changes with age, how the type is decided, links to the other two | 554 | 4 |
| `adhd-combined` | Four signs from each group with links to the full lists, age, how the type is decided, links to the other two | 554 | 4 |
| `adhd-eval` | Who can evaluate, what happens, what the results tell you, how to ask | 685 | 8 |
| `dyslexia-eval` | Same four sections | 824 | 8 |
| `dyscalculia-eval` | Same four sections, plus the legal note, because it names IDEA | 523 | 5 |
| `dyslexia-spectrum` | "Dyslexia signs and symptoms": how signs vary, signs by age, skills affected | 970 | 9 |
| `dyscalculia-symptoms` | "Dyscalculia signs and symptoms": same three sections | 963 | 5 |
| `executive-function` | What it is, skills that depend on it, ADHD, why it isn't a diagnosis or laziness | 476 | 5 |
| `other-learning-differences` | How the three topics differ, and the home page's three tiles | 224 | 5 |

Worker reports:
- `docs/adhd-types-rebuild-report.md`
- `docs/evaluation-pages-rebuild-report.md`
- `docs/signs-pages-rebuild-report.md`
- `docs/executive-function-and-hub-rebuild-report.md`

Screenshots are in `screenshots/`, named `<page>-rebuilt-1440.png`, `-390.png`
and `-390-200text.png`.

## Small choices I made
- "Back to" links go to the section of the parent page that links in, such as
  Types of ADHD. The other learning differences page goes back to the home page.
- `dyscalculia-symptoms` is titled "Dyscalculia signs and symptoms", to match
  the dyslexia page.
- No quiz cards or simulation boxes on subpages. Those stay on the parent page.
- The old `dyslexia-profiles` anchor is gone. Nothing on the site linked to it.
- Undated sources say "no date".
- I took everyday examples out of the ADHD sign lists where they weren't in
  `facts.md`.

## Test and tool changes
Existing file `tests/other-learning-differences.spec.js`, two tests:

| Test | Change | What it still checks |
|---|---|---|
| The hub links to each topic page | Looks for the new tiles and the menu text "Other differences" | Each link's name, address and that the page opens. It still checks that no link says "click here", and now also counts exactly three tiles |
| The logo never covers a nav link | Opens `simulations.html`, because the hub no longer has the old logo | Same |

New file `tests/subpages.spec.js`, 21 tests:
- Each of the ten pages and its parent link to each other, by clicking.
- Each of the ten has no sideways scroll at 360px, at normal and 200% text.
- The three ADHD type pages link to each other.

The axe, citation and basic page tests already covered these ten pages. The quiz
tests don't apply, because the pages have no quiz.

`tools/check-page.js` reported missing keyboard focus on the hub. The focus
outline is there, but the tile draws it instead of the link. The tool now looks
at the tile.

`design.css` has two more small changes, **not committed**. Long page titles
stay larger than section headings at 200% text on a phone, and long words under
Read more on the hub no longer split. The 49 screenshots of the finished pages
were identical after this too.

## Fact-check findings, all fixed
Round 1 read every sentence. Round 2 read the changed ones (187, counting
repeats).

| Page | What was wrong |
|---|---|
| Dyscalculia signs | "That isn't the same as having math anxiety" misstated the source |
| Dyscalculia signs | Finger counting lost the word "still", so any finger counting looked like a sign. The point that mistakes aren't a sign in themselves was missing |
| Inattentive | "When people say ADD today, they mean the inattentive type" wasn't supported. It now gives Understood's current name for ADD |
| Inattentive | The American Academy of Pediatrics' view on girls read as if it backed Understood's. It now has its own view, both halves |
| All three types | The criteria sounded complete, or slightly stricter than they are |
| Combined | "5 signs are enough" could mean 5 in total. It is 5 in each group |
| Hyperactive-impulsive | "In motion all the time" was stronger than "often" |
| ADHD pages | Counts were credited to the academy's guideline. They come from its supplement |
| ADHD evaluation | Schools came before the people who can diagnose. The DSM-5 was called an earlier edition, but the DSM-5-TR is a revision of it |
| All three evaluations | "Should first find out" about private schools: Understood doesn't say "first" |
| Dyslexia signs | One adult spelling sign was too strong, and age groups didn't always match |
| Executive function | An unclear "it" suggested the wrong thing affects many people |
| Several | Missing credits to Understood, and sentences or sign lists too close to the source |

After round 2 I used the checker's wording, with small edits to two sentences.
No checker has read those last fixes on the page. My own comparison
with the saved copies found only names, job titles and short lists of
skills still matching.

## Links
I clicked 280 links between the ten pages and the seven rebuilt pages, both
ways, including the footers. All work.

## Do they belong with their parent pages?
Yes. I compared all ten with their parents at 1440px and 390px. Color, menu,
footer, headings, cards, bands and Read more match, and the smaller hero makes
it clear which page is the parent. What doesn't match:
- Dyscalculia's link says "Learn about dyscalculia symptoms", and the footer says
  "Dyscalculia symptoms" and "Dyslexia: signs and symptoms". The page titles are
  different (decision 2).
- `dyslexia.html` says "no date shown" in five places. The others say "no date".
- The two signs pages have no drawings and are the longest. The hub is the
  shortest.
- `dyslexia-spectrum` repeats many signs from `dyslexia.html`, reworded and with
  more detail.
- "Predominantly inattentive" on `adhd.html` is "Predominantly inattentive type"
  on the type pages.

## Design and accessibility review
- Design: none of the listed AI tells. Colors, type, spacing and drawings come
  from the design system. The new drawings show the thing they sit beside, such
  as a rating form.
- Accessibility: axe finds nothing at 1440px or 390px. Every tab stop shows
  focus, headings go in order, drawings are hidden from screen readers, and
  there is no sideways scroll at 360px or 200% text.
- At 200% text on a phone, a few long words still break with a hyphen:
  "hyperactivity" in source titles, and "dyscalculia" and "diagnosis" in one
  heading each.
- Not checked: a real screen reader, or any browser other than Chrome.

## Decisions for you
Update, December 23, 2026: Lorenzo approved the ten pages and accepted all 11
recommendations. They were applied the same day. The seven saved copies in
decision 10 all opened; they stay on Lorenzo's computer (`docs/sources` isn't in
Git).

1. **Approve the ten pages?** If yes, commit them with the test, tool and
   `design.css` changes. The updated tests fail on the old hub page.
2. **Rename the links to match the new titles?** Yes, in the footer of every page
   and on `dyscalculia.html`, in one change.
3. **Reword `adhd.html`?** Yes. Several approved sentences are nearly word for
   word from the CDC or Understood. Examples: "Symptoms of the other two types
   are equally present in the person", "usually first diagnosed in childhood and
   often lasts into adulthood", and the parent training sentence. For the first,
   I suggest "The person has signs of both of the other types." [55]
4. **"Newer tests" (A62)?** Source [66] doesn't call its tests newer. I suggest
   saying the study gave 55 children several tests for each skill, on both
   `adhd.html` and the executive function page.
5. **Credit A9 to the supplement?** Yes, in `facts.md`. The supplement says it
   rests mainly on expert opinion, so "guideline" makes it sound stronger.
   `adhd.html` should be checked for the same credit.
6. **Legal note on the ADHD and dyslexia evaluation pages?** The rule doesn't
   need it, because they name no law. The worker recommends adding it, since all
   three pages talk about free school evaluations. I agree.
7. **Move G14br [107] to Shared facts?** Yes. It is stored under Dysgraphia but
   covers school evaluations in general.
8. **Correct the credit in C1, C14 and C34?** Yes. They credit the German
   guideline, but the words are from the article's authors. C2 and C3 already
   had this fix.
9. **Add these to `facts.md`, each checked first?** Yes: the NIMH definitions of
   inattention, hyperactivity and impulsivity, the examples of number sense from
   [91] (used on the dyscalculia signs page and checked against the source, but
   not yet a row), and more signs from [79], [80] and [91].
10. **Save copies of [49], [52], [53], [54], [56], [57] and [59]?** Yes. The
    checkers couldn't fully compare wording for these. [53] didn't open for them,
    so it rests on the earlier check in `facts.md`.
11. **"No date" everywhere?** Yes, change the five places on `dyslexia.html`.

## Facts that are missing
Each needs `/research-facts` before a page can use it. I'd start with what helps
with executive function, then how to ask for an ADHD evaluation.

- **Executive function:** what helps, signs, how it develops, how it is tested,
  everyday examples.
- **ADHD types:** what each looks like in class, what helps by type, anything
  specific to the combined type. `facts.md` names two unread Understood articles.
- **ADHD evaluation:** how to ask a provider, how adults are evaluated, what a
  school's free evaluation covers.
- **Dyslexia evaluation:** how long it takes, what it costs, how adults are
  evaluated.
- **Dyscalculia evaluation:** who evaluates children, by job title, and when to
  ask.
- **All evaluations:** what a request letter must say, what to do if a school
  refuses, time limits.
- **Hub:** whether speech and language disorders and slow processing speed count
  as learning disabilities. Only dysgraphia has a checked fact.

## Worker use
The four workers took about 4 to 6 minutes each and 190,000 to 310,000 tokens.
The six fact-checker runs used about 1.05 million tokens together.
