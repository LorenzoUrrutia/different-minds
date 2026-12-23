---
name: ship-check
description: Final review before Lorenzo pushes. Use before every push (quick), or to review the whole site (full), and whenever Lorenzo asks whether the site is ready to ship.
argument-hint: [quick or full; quick if left out]
---

# Ship check

Mode: $ARGUMENTS

It runs the project's own checks and reports. CLAUDE.md applies.

## Never
- Push without Lorenzo's yes, given in this chat after he has seen the summary.
  One yes covers one push.
- Change, skip or loosen a test to make it pass. Report the failure.
- Publish a Real Voices story unless Lorenzo confirms the person approved the
  exact wording (and a parent or guardian, for anyone under 18), `consent` and
  `consentDate` are filled in, and he says where the record is kept. Never put
  the record itself in the project.
- Change facts, page structure or the design. List them as decisions.

## Before you start
- `git fetch`, then `git status -sb`. Commit or report anything uncommitted.
- The server answers at `http://127.0.0.1:4173/`. If not, start
  `npx http-server -p 4173 -c-1 -s .` in the background.
- Changed pages: `git diff --name-only origin/main..HEAD`. A change to
  `design.css` or a shared script counts as every page that loads it.
- `$NP` below means `NODE_PATH="$PWD/node_modules"`. Write it out in full.

## Quick
1. `npm test`, on its own, judged by its exit code.
2. `tools/scan-unpushed`. Read every line it prints. Also read the added text
   yourself for names, health or family details and school criticism, which no
   pattern finds. If something private is there, stop and tell Lorenzo.
3. fact-checker agent on the changed claims only, new or reworded: compare with
   docs/facts.md, report only, change no file. Skip it if no claim changed, and
   say so.
4. For each changed page: `$NP node tools/check-page.js <page>` (axe, scroll,
   200% text, keyboard focus, links, sources, screenshots). Look at the
   screenshots at 1440px and 390px.
5. `$NP node tools/check-site.js --links <changed pages>`.
6. Summary, in plain words: what changed for a visitor, what passed, what is
   wrong, what wasn't checked. End by asking whether to push.

After a yes: push once, wait for the live site to match, open the changed pages
there and say what you saw.

## Full
Everything in Quick, on every page and every claim, plus:
1. `npm run test:firefox`, then `npm run test:webkit`, one after the other. If a
   browser is missing, ask before installing it. One Firefox test is known to
   fail: axe crashes Playwright's Firefox on the ADHD simulation's last screen
   (docs/ship-check-report.md). Any other failure is new.
2. `$NP node tools/check-site.js`: titles, descriptions, sharing tags, tab icon,
   weight and load time. Look into any page over 1 MB, or one much heavier than
   its siblings. Repeat with `BASE=` set to the live address for real speed.
3. Play every simulation to the end with only the keyboard, then again at 200%
   text. Follow accessibility-review, section 8.
4. Read all pages together as a teacher, a parent and a middle school student.
   Can each find what they came for? Is the same thing called the same name
   everywhere? Does any page feel unfinished or repeat another? Does any page
   describe a simulation or page as it used to be?
5. fact-checker agent on all claims, in batches by topic. List each source it
   couldn't open.
6. List the links that block automated checks, for Lorenzo to open by hand.

Fix clear bugs and typos, with a test for each bug, and commit them separately.
Write `docs/ship-check-report.md`: what passed, what was fixed, what is still
wrong in order of importance, what can't be tested here, and decisions with a
recommendation for each.

## Can't be tested here
Say so every time: a real screen reader, a real phone, the Safari app, and how
sound is heard.
