# Full ship-check report

December 23, 2026. All 24 pages. Nothing was pushed.

**Result:** the site is in good shape. No false claims, no broken links, and every page works by keyboard and at 200% text. The check found one bug on every page, the skip link, and it is fixed. What is still missing is mostly what people see before they open the site: a sharing picture and a tab icon. (Descriptions were added the same day.)

## What passed

| Check | Result |
|---|---|
| `npm test` (Chromium) | Exit code 0, 276 passed |
| Firefox | 214 of 215 passed. See "Still wrong", 7 |
| WebKit, Safari's engine | 215 of 215 passed, with a workaround for this Mac. See "Can't be tested here" |
| Each page: axe, 360px, 200% text, focus, links, sources | All 24 pass |
| Whole simulations with only the keyboard | All three, at 1440px and 390px, at normal and 200% text |
| Menu, skip link and all five ADHD myth cards by keyboard | Pass at both sizes, at normal and 200% text |
| Links within the site | None broken |
| Outside links | 88 checked, none broken. 27 block automated checks (list below) |
| Claims | About 900 checked by three fact-checkers. None false. Suggestions under "Decisions" |
| Header, menu and footer | The same on all 24 pages |
| Page titles | All different, all in the same form |
| Speed, live site | Most pages are 70 to 75 KB and load in under half a second on this connection. The home page is 326 KB. The ADHD simulation is 812 KB, nearly all of it the classroom sound, and loads in about a second |
| Private information in the new commits | None in the files. See "Still wrong", 1 |

## What I fixed

1. **The skip link did nothing for keyboard users, on every page.** "Skip to main content" scrolled, but the next Tab went back to the top. "On this page" links had the same problem. Focus now moves with the link. Two new tests.
2. **The ADHD simulation's pet question had no right answer.** The cat and the fish were each fed at night three times. On Friday it is now the cat, so "Cat" is right. I also fixed a sentence fragment in the first question ("If the food Birk eats..."). One new test. The simulation picture was retaken to match.
3. **In Safari, Esc didn't close the phone menu after a click, and focus was lost after pausing the dyslexia simulation with its button.** Two existing tests failed in WebKit and now pass.
4. **Old wording:** the dyscalculia simulation's description said "pick the group with the highest total". The instructions say "box", so now it does too.
5. **docs/roadmap.md named two people** who haven't approved a story yet. That file can be read on the live site. The names are gone from the file, but not from its history (see 1 below).

No existing test was changed.

## Still wrong, most important first

1. **The docs folder is public.** Anyone can open docs/facts.md, docs/roadmap.md and these reports on the live site, and in the GitHub repository. Two first names stay in the roadmap's history. The commits also show your school email, as they always have.
2. **A shared link has no picture.** Descriptions and sharing titles were added to every page on December 23, 2026 (decision 1). There is still no sharing picture.
3. **No tab icon.** The browser shows a blank page symbol.
4. **Real Voices is empty, and other pages point to it.** Three links say "Hear from people with ADHD" (or dyslexia, or dyscalculia) and lead to a page with no stories. Nearby text says the stories are still to come, but the page feels unfinished.
5. **Some pages are hard for a middle school student.** By a standard reading formula, speech and language, dysgraphia and the three evaluation pages read at about grade 10 to 11. The ADHD, dyslexia and dyscalculia pages are at about 9 to 10. The simulations and slow processing speed are at about 5 to 8. The formula is rough, and long words like "dyscalculia" raise the number.
6. **A few things differ between pages.**
   - Intensity is Mild, Moderate, Strong in the ADHD simulation and Mild, Medium, High in the dyscalculia one.
   - "About" in the menu opens the home page.
   - The home page calls its source list "Sources". Every other page says "Read more".
   - The task name "Quantity Matching" doesn't describe the task, which is counting and comparing. That simulation also uses capitals in "Next Round" and "Finish Simulation".
   - Dyscalculia has no reflection page of its own. The other two simulations do.
   - The ADHD page and the speech and language page have no headings for teachers and parents. The other topic pages do.
7. **One Firefox test fails every time.** The accessibility checker crashes Playwright's Firefox when it scans the last screen of the ADHD simulation. Without the checker, the same screen worked every time, including going on to the full reflection. It looks like a problem between the checker and that browser, not one visitors will meet. The test is unchanged.
8. **Slow processing speed repeats itself.** All three of its myth cards use the same sentences as the page above them. Speech and language does this a little.

## Reading the site as a visitor

- **A teacher** finds help fast on dyslexia, dyscalculia, dysgraphia and slow processing speed, under "Teachers". On ADHD it is under "Help at school". Speech and language has only advice about teens.
- **A parent** finds the evaluation pages easily, and the "not legal advice" note is wherever it should be. The free school evaluation is explained in the same way on all three.
- **A middle school student** will do best with the simulations, the myth cards and the reflections. Nothing on the site says how long a simulation takes.

The three ADHD type pages share several paragraphs on purpose, because people usually open only one.

## Can't be tested here

- A real screen reader
- A real phone
- The Safari app. The WebKit tests use the same engine, but an older build, on a temporary copy of the project (tools/test-webkit explains the three changes it makes). In Safari, Tab skips buttons and links unless you press Option+Tab or turn on "Press Tab to highlight each item on a webpage" in its settings. That is how Safari works, not a bug on the site.
- How the classroom noise sounds
- How a shared link looks in a particular messaging app

## Links to open by hand

These block automated checks. Look for a page that opens and has the same title.

- [ ] [Cognitive and emotional math problems largely dissociate: Prevalence of developmental dyscalculia and mathematics anxiety](https://core.ac.uk/download/146491371.pdf) (dyscalculia)
- [ ] [Accommodations for students with dyslexia](https://dyslexiaida.org/accommodations-for-students-with-dyslexia/) (dysgraphia)
- [ ] [Advocating for students with dyslexia in public schools](https://dyslexiaida.org/advocating-for-a-child-with-dyslexia-within-the-public-education-system/) (dyslexia, speech-language)
- [ ] [Definition of dyslexia](https://dyslexiaida.org/definition-of-dyslexia/) (dyscalculia, dyslexia)
- [ ] [DSM-5 changes in diagnostic criteria for specific learning disabilities (SLD): what are the implications?](https://dyslexiaida.org/dsm-5-changes-in-diagnostic-criteria-for-specific-learning-disabilities-sld1-what-are-the-implications/) (dyslexia)
- [ ] [Dyslexia assessment: what is it and how can it help?](https://dyslexiaida.org/dyslexia-assessment-what-is-it-and-how-can-it-help/) (dyslexia-eval, dyslexia)
- [ ] [Effective reading instruction for students with dyslexia](https://dyslexiaida.org/effective-reading-instruction-for-students-with-dyslexia/) (dyslexia)
- [ ] [Explanation of IDA's 2025 updated definition of dyslexia](https://dyslexiaida.org/explanation-2025-dyslexia-definition-explanation/) (dyslexia-spectrum, dyslexia, reflection-dyslexia)
- [ ] [Testing and evaluation](https://dyslexiaida.org/testing-and-evaluation/) (dyslexia-eval, dyslexia-spectrum, dyslexia)
- [ ] [Understanding dysgraphia](https://dyslexiaida.org/understanding-dysgraphia/) (dysgraphia, other-learning-differences)
- [ ] [Universal screening: K–2 reading](https://dyslexiaida.org/universal-screening-k-2-reading/) (dyslexia-eval, dyslexia)
- [ ] [Upside of dyslexia? Science scant, but intriguing](https://dyslexiaida.org/upside-of-dyslexia/) (dyslexia)
- [ ] [How we fail children with developmental language disorder](https://pubs.asha.org/doi/10.1044/2020_LSHSS-20-00003) (speech-language)
- [ ] [What are specific learning disorders?](https://www.psychiatry.org/patients-families/specific-learning-disorder/what-is-specific-learning-disorder) (dyscalculia-eval, dyscalculia-symptoms, dyscalculia)
- [ ] [Research finds ADHD is overdiagnosed, but experts remain unconvinced](https://www1.racgp.org.au/newsgp/clinical/research-finds-adhd-is-overdiagnosed-but-experts-r) (adhd)
- [ ] [Defining dyslexia: 2025 revision](https://link.springer.com/article/10.1007/s11881-026-00363-4) (dyslexia-eval, dyslexia-spectrum, dyslexia)
- [ ] [Visual and oculomotor function in developmental dyslexia: a systematic review and meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC13369651/) (dyslexia)
- [ ] [Reading the dyslexic brain: multiple dysfunctional routes revealed by a new meta-analysis of PET and fMRI activation studies](https://pmc.ncbi.nlm.nih.gov/articles/PMC4227573/) (dyslexia)
- [ ] [Gender differences in developmental dyscalculia depend on diagnostic criteria](https://pmc.ncbi.nlm.nih.gov/articles/PMC4461157/) (dyscalculia)
- [ ] [Executive functioning heterogeneity in pediatric ADHD](https://pmc.ncbi.nlm.nih.gov/articles/PMC6204311/) (adhd, executive-function, reflection-adhd)
- [ ] [The diagnosis and treatment of dyscalculia](https://pmc.ncbi.nlm.nih.gov/articles/PMC6440373) (dyscalculia-symptoms, dyscalculia, sim-dyscalculia)
- [ ] [Genetics of ADHD](https://pmc.ncbi.nlm.nih.gov/articles/PMC6477889) (adhd)
- [ ] [Overdiagnosis of ADHD in children and adolescents](https://pmc.ncbi.nlm.nih.gov/articles/PMC8042533) (adhd)
- [ ] [Development of ADHD: etiology, heterogeneity, and early life course](https://pmc.ncbi.nlm.nih.gov/articles/PMC8336725/) (adhd)
- [ ] [Genome-wide association study reveals new insights into the heritability and genetic correlates of developmental dyslexia](https://pmc.ncbi.nlm.nih.gov/articles/PMC8505236) (dyslexia)
- [ ] [Insights into dyslexia genetics research from the last two decades](https://pmc.ncbi.nlm.nih.gov/articles/PMC8773624) (dyslexia)
- [ ] [Prevalence of developmental dyslexia in primary school children: a systematic review and meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC8870220/) (dyslexia)

Two others open but have changed. Understood's "Understanding ADHD and hyperfocus" now has the tab title "What is hyperfocus". The National Eye Institute's "Refractive errors" moved, and the old address still leads to it.

## Decisions for Lorenzo

1. **Add descriptions and sharing titles to every page?** Decided yes, December 23, 2026. Done, with a test. The home page's title changed too. The wording is in docs/page-descriptions-draft.md.
2. **Which sharing picture and tab icon?** **Still open, left for later (Lorenzo, December 23, 2026).** Recommend simple ones made from the site's own colors and lettering. I would show you two of each first.
3. **Keep docs/ public?** **Still open.** Recommend publishing only the site's own files. The repository would still be public, so names and private notes should stay out of docs/ either way. Clearing the two names from the history means rewriting it, which I don't recommend for first names alone, unless either person asks.
4. **Change the "Hear from people with..." links until there are stories?** **Done December 23, 2026** (docs/walkthrough-changes-report.md). Recommended "Go to the Real Voices page".
5. **Small wording changes that touch facts.** **Done December 23, 2026** (docs/walkthrough-changes-report.md). All four were approved. The second is worded differently, because neither source says "public"; Lorenzo decided to keep that wording. See that report. The four were:
   - dyslexia.html, first myth card: "but these were not shown to cause dyslexia" goes past what was read of the 2026 review. Suggested: "The authors say these may make reading take more visual effort, and that more research is needed."
   - dyslexia.html: say "public schools" evaluate children for free, as the dyscalculia pages do, and add source [107].
   - dyscalculia-eval.html: other tests, such as intelligence tests, "should" be looked at with the math results. The page says they are.
   - dyscalculia.html, second myth card: "specialist help showed benefits in studies" could be "help focused on specific math skills showed benefits in studies". You approved the current wording on December 11, 2026.
6. **Give the National Institute of Mental Health's view on cognitive tests on the ADHD evaluation page?** **Done December 23, 2026** (docs/walkthrough-changes-report.md). It is fact A69. The page gave only the American Academy of Pediatrics' view, that such testing doesn't usually make a diagnosis more accurate. The institute says providers usually give tests of skills such as working memory. Recommend yes, after the fact is checked and added. The Gaps note in docs/facts.md that says this was "not found" needs correcting too.
7. **Set `consent: false` on the four placeholder stories?** **Done December 23, 2026** (docs/walkthrough-changes-report.md). They are hidden now, but only because they are marked as placeholders. Recommend yes, so a story can't appear by accident.
8. **Use the same intensity names in both simulations?** **Done December 23, 2026** (docs/walkthrough-changes-report.md). Recommended Mild, Medium, Strong.
9. **Say how long each simulation takes?** **Still open.** Recommend yes, after timing a few real people.
10. **Make the hardest pages easier to read?** **Still open.** Recommend starting with speech and language, then dysgraphia, and running the fact-checker on every changed sentence.

## Cleanup

Everything on your list is deleted: style.css, js/myth-fact.js, What-is-ADHD.jpg.webp, the two old simulation pictures, design/mockups/, the old logo code, the unused code in js/sim-dyscalculia.js, and the 12 stray screenshots. Nothing was still in use. The font license is in fonts/OFL.txt, next to the live font, and in design/licenses/.

## My choices

- The topic-page skill used the mockups as its template. It now uses adhd.html and index.html.
- The Firefox and WebKit tests have their own commands, so `npm test` is as fast as before.
- I added three tools for the skill: tools/scan-unpushed, tools/check-site.js and tools/test-webkit. I also fixed two false alarms in tools/check-page.js.
- I used three subagents, all fact-checkers, and read the 24 pages myself.
- Older reports still mention the deleted files. I left them as a record.
