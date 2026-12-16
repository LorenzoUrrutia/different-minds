# Fact audit plan

Started December 8, 2026. Goal: every fact on the site is in docs/facts.md and
was checked against its source. Update this file as batches finish.

## Rules
- Nothing is removed from the site until the research is done.
- No page changes until all facts are final.
- Source PDFs live in docs/sources/, which is kept out of git.

## ADHD
- [x] A1–A18 checked against sources (commit ee7a83b). A9, A12, A17 and A18
  were left Not confirmed because their sources couldn't be read.
- [x] Batch 1: A9, A12, A17, A18, from pasted or local sources (commit 97af5bc).
  All four corrected. Open: A12 has no year until the paper's date line is
  pasted; plain type names ("inattentive" etc.) need a source (batch 3);
  how much of A9's detail goes on the page is decided when building it.
  - A9 from [8b], docs/sources/cdc_85858_DS5.pdf, page 8, "III a. DSM-5
    Criteria for ADHD" (lists four, including "other specified and unspecified ADHD").
  - A12 from [11], Kazda et al. 2021, text pasted by Lorenzo
    (https://pmc.ncbi.nlm.nih.gov/articles/PMC8042533). Not newsGP [11b].
  - A17 and A18 from [13], the Harvard PDF in docs/sources/, page 2.
- [x] Batch 2: /research-facts ADHD diagnosis: whether there's a single test,
  who's involved in an evaluation, and how long it takes (adhd-eval.html:38-63,
  adhd.html:96). Also causes: whether the exact cause is not fully understood,
  and whether "neurodevelopmental" is supported (adhd.html:77). Genetics uses A10/A11.
  Done: A19–A31 (commit 1be29f1); the Gaps list in facts.md shows which page claims
  aren't supported. A32 (AAP: neuropsychological testing doesn't improve diagnostic
  accuracy in most cases) checked and committed (36b86fe).
  Decided: keep "family environment" and "parental mental health" in A28.
- [x] Batch 3: /research-facts ADHD presentations and their common signs
  (type pages, adhd.html type cards). Done: A33–A44 (commit 3a00c4a). Plain
  names come from CDC (A33) and NIMH (A34). "Most common type" skipped
  (Lorenzo's decision). The Gaps list in facts.md shows unsupported claims on
  the type pages.
- [x] Batch 4: /research-facts the four uncited ADHD myth cards
  (adhd.html:130, 147, 164, 181). Also research whether a current preferred
  source says parenting does not cause ADHD; if one does, it goes next to A28
  on the page. Done: A45–A53 (commit de3bdf3); boys/girls conflict note and
  A54–A56 (commit 902b9c1).
- [x] Batch 5: /research-facts executive function definition and its link to
  ADHD (executive-function.html:39, 55). Done: A57–A62, checked December 8,
  2026. Lorenzo chose the research wording over Understood's "everyone"
  (December 9); A48 has a note.

## Dyslexia

Planned December 9, 2026. Pages: dyslexia.html, dyslexia-eval.html,
dyslexia-spectrum.html. The Dyslexia section of facts.md (D1–D16) was researched
November 10, 2026 and has not been through the current fact-checker.

### Facts and their sources
| Facts | Source | Access |
| --- | --- | --- |
| D1, D2, D3, D4, D6, D9, D11, D16 | [1] IDA 2025 definition | dyslexiaida.org returns 403 to automated access (see [48]). Needs Claude in Chrome or a paste. |
| D1, D7 | [1b] Annals of Dyslexia (Springer) | Publisher site; may block or be paywalled. |
| D3, D7, D8 | [3] UFLI Myths and Facts | PDF. Use tools/pdf-to-text. |
| D5, D6 | [14] Yang et al. 2022 (PMC) | PMC served CAPTCHA/browser-check pages for some articles on December 8. |
| D10 | [15], [16] (PMC) | Same PMC risk. |
| D8, D12, D14, D15 | [9] IDA Dyslexia Basics, copy on Reading Rockets | IDA text on a third-party host. Old-style URL; check it still resolves and which version it is. |
| D15 | [20] IDA accommodations, copy on Reading Rockets | IDA text on a third-party host. |
| D13 | [18] IES/WWC guide via edpreplab.org | Third-party host; the real guide is a PDF on ies.ed.gov. IES/WWC is not on the CLAUDE.md source list and isn't marked ⚠. |
| D13 | [19] NWEA blog | Commercial testing company. Not on the source list and isn't marked ⚠. |

Shared facts used by these pages: S1 [2] (vision card). [2] is a university
repository page, probably with a PDF. Decided (Lorenzo, December 9): S1 is
re-checked in the Shared facts step of the roadmap, not here.
Update (Lorenzo, December 10, 2026): [2] and the 2011 AAP technical report
were retired in October 2025 ([86]). Don't cite [2] as current; S1 is
Pending. Shared facts step: find a current source (e.g. the American Academy
of Ophthalmology or AAPOS; both are preferred sources under CLAUDE.md as
national medical associations) on whether vision problems cause dyslexia
and whether vision therapy is recommended. Also find a source that explains
"refractive error", "binocular" and "oculomotor" in plain language (for
myth card 1, D66). Also settle S2 (20–40% vs 25–40%).
Also (Lorenzo, December 10, 2026): settle whether dyslexia affects boys and
girls equally (APA [88] says equally; D5's 2022 meta-analysis [14], Devine
[89] and Morsanyi [90] show more boys), and the APA's "20% of the
population" figure [88] versus D5's about 7%.
Also (Lorenzo, December 11, 2026): settle how often dyslexia and
dyscalculia occur together, with S3: S3 [17] about 17–60%; the German
guideline [21] about 30–40% (33.78% in its eTable 3); Ansari [95] "some
researchers believe" about 2 in 3 children who struggle with math also
struggle with literacy; Belfast [90] 6% of children with SLDM had a
dyslexia diagnosis. Decided (Lorenzo, December 12, 2026): the page gives
[21]'s "about 30–40%", with no "varies by definition" note. Then (December 12):
keep "of people with dyscalculia" (Lorenzo's reading of [21]'s sentence,
which states no base group) and credit "a 2019 summary of the German
clinical guideline".
S3 re-checked December 12, 2026 (Shared facts batch S3 in facts.md): [17]
saved through the browser and its entry fixed (Archibald et al. 2013, an
original study; the 17–60% is cited from 1994–1999 studies). Fact-checker:
S3 confirmed; "depending on how each is defined" was dropped (not in [17]).
Decided (Lorenzo, December 12, 2026): S3 re-sourced to [21]'s "about
30–40%"; the other three figures are listed as not used, with reasons.

### Page claims
Key: Matches = a checked fact says it once D1–D16 pass. Partly = a fact covers
some of it. Conflicts = a fact says something different. None = no fact.

dyslexia.html
- :28, :36 "lifelong" (D8 Matches). "reading-related disorder" (D1 Partly; IDA
  says "specific learning disability"). "Primarily impacts phonological
  processing" Conflicts with D4 (common but not universal), and the page's
  definition of phonological processing (recognize words, decode, spell)
  describes D1, not D4. "Language-based tasks" None.
- :37 "affects 7% of the population worldwide": Conflicts with D5 (about 7% of
  primary-school children; estimates vary). "Occurs because of disruptions in
  the way the brain processes written and spoken language": None; D9 says
  multifactorial.
- :42 "no official subtypes": None. "exists on a spectrum": D2 Partly
  (continuum of severity, not of kinds of challenge).
- :45 symptoms: word recognition, spelling (D1 Matches); decoding (None);
  "varies widely" (D2/D4 Partly).
- :55 "neurodevelopmental disorder caused by differences in how the brain
  develops": None for "neurodevelopmental"; D9 Partly (it also names genetic and
  environmental influences).
- :59 brain imaging, less activity in language areas: None.
- :63 runs in families (D10 Matches). "Several genes that affect brain
  development and language skills": None (D10 says many genes, each small).
  "Highly heritable": Partly; D10 gives 40–70%, so "highly" needs a source or
  should go.
- :70 no single test, screenings flag risk, diagnosis by a gap between
  listening comprehension and word reading/spelling: None. The gap rule may
  sit badly with the 2025 definition (D3 dropped the IQ discrepancy); research
  must check this.
- :77 comprehensive evaluation by a specialist: None.
- :85 vision card: S1 Matches for "not a vision problem". "Don't see letters
  backwards" is in Claims to avoid but S1's wording doesn't say it directly.
  "No more likely to have eye and vision problems": None (may be in [2]).
- :102 IQ card: D3 Matches for "all levels". "No connection to intelligence"
  is stronger than D3. "Many highly successful people, including scientists,
  lawyers, and entrepreneurs": None, and close to the "dyslexic advantage"
  item in Claims to avoid.
- :119 English-only card: D6 and D1 Matches, cited [14] [1].
- :136 "only reading" card: spelling (D1), spoken language (D4 Partly: weak
  early oral language often comes first); writing, working memory,
  organization: None.
- :153 lifelong card: D8 Matches for "don't outgrow it". "Succeed academically
  and professionally": Partly; D8 says many learn to read and write well.

dyslexia-eval.html (no sources section)
- :38 evaluation combines interviews, reading tasks and a written report: None.
- :43, :48, :53 online meeting with a licensed therapist, an 8–10 page report,
  a 30-minute follow-up: None. These read like one provider's process, not a
  general description.

dyslexia-spectrum.html (no sources section)
- :38 more effort than expected for age and learning opportunities: D2 Partly.
- :40–43 four profiles: phonological (D4 Partly), fluency (D1, D7 Partly),
  spelling (D1) and written expression (None), word retrieval (None). Calling
  them "profiles" is None and sits oddly with "no official subtypes".
- :48–50 mild, moderate, severe: D2 Partly (severity is a continuum); the
  three descriptions are None.
- :55–62 eight signs in kids: all None (D4 covers sounds only in general).
  Letter confusion ("d" and "b") needs care next to Claims to avoid.
- :66–70 five signs in adults: all None.

Not facts, for Phase 3: "Click here to learn more" link text (dyslexia.html:48,
:75) breaks the link-text rule; dyslexia.html cites only one card; the page
title says "Learning Simulation".

### Batches
Each batch goes through the fact-checker, and results go to Lorenzo before the
next one starts. Nothing on the pages changes until all batches are done.
- [x] Batch 1: re-check D1–D4, D6, D7, D9, D11, D16 (IDA definition, [1], [1b],
  [3]). Done December 9, 2026: D2 confirmed, the other eight corrected, none
  dropped; Lorenzo approved the results. [1]'s old URL was dead; it now points
  to dyslexiaida.org/definition-of-dyslexia/. New source [1c] (IDA's
  explanation of the definition). Browser copies of [1], [1b], [1c] and the
  UFLI text are in docs/sources/. Open: the [1b] copy stops partway through
  "Implications for practice" (get the rest for batch 3); only the first
  100,000 characters of [14] were read. For Shared facts: [1b] gives the
  dyslexia–ADHD overlap as 20–40%, S2 says 25–40%.
  For Phase 3: the IQ card's "no connection to intelligence" is stronger than
  D3; [1c] supports working memory and speed of processing for the "only
  reading" card.
- [x] Batch 2: re-check D5, D8, D10, D12–D15 ([3], [9], [14]–[16], [18]–[20]).
  Done December 10, 2026: D5, D8, D12 confirmed; D10, D13, D14, D15
  corrected; none dropped; Lorenzo approved the results. [18] is now the
  original WWC guide on ies.ed.gov (⚠, Lorenzo's choice); [19] NWEA replaced
  by [67], IDA's Effective Reading Instruction fact sheet. [20] dropped from
  D15 to match D14 (it's about learning problems in general). PMC copies were
  saved through the browser; the research-facts skill now forbids working
  around bot checks with curl (commit 0c58a9f).
  For Phase 3: never "strongest evidence" for connected-text reading (D13);
  IDA's "all readers" claim only attributed ("The International Dyslexia
  Association says..."). Roadmap Phase 6 has an item to look for independent
  research on it.
- [x] Batch 3: /research-facts dyslexia diagnosis: single test or not,
  screening vs. evaluation, who evaluates, what an evaluation includes, and
  whether a listening-comprehension gap is how it's diagnosed under the 2025
  definition (dyslexia.html:70, 77; dyslexia-eval.html:38–53). Decided
  (Lorenzo, December 9): dyslexia-eval.html will describe a general dyslexia
  evaluation from checked sources, not one provider's process, so research
  what a general evaluation includes, who does it and what families get at
  the end.
  Done December 10, 2026: D17–D43 in two parts, both approved by Lorenzo.
  Part 1 (D17–D29): 7 confirmed, 6 corrected. Part 2 (D30–D43): 1 confirmed,
  13 corrected. None dropped. New sources [68] NICHD, [69]–[71] Understood,
  [72]–[74] IDA fact sheets; the rest of [1b] was added to its saved copy.
  The listening-comprehension gap isn't supported as the way dyslexia is
  diagnosed (see Then). Decided: the 2025 definition is the standard, so
  [72]'s "principal cause" and [73]'s "neurobiological disorder" are not used
  (CLAUDE.md rule, commit 221b923). ASHA Leader article skipped (bot check).
- [x] Batch 4: /research-facts what dyslexia is and causes: "neurodevelopmental",
  brain imaging, genes and how heritable, the role of phonological processing,
  whether there are subtypes (dyslexia.html:28, 36–37, 42, 55–63). Uses the
  re-checked D4, D9, D10.
  Done December 10, 2026: D44–D52, approved by Lorenzo. 3 confirmed,
  6 corrected, none dropped. New sources [75] IDA (Tannock, DSM-5), [76]
  NICHD, [77] Paulesu 2014, [78] Al Dahhan 2020 (gaps only). Decided:
  "neurodevelopmental" credited to the IDA; NICHD's "not a type of
  intellectual or developmental disorder" and "normal intelligence" lines are
  not used. Unsupported page wording ("primarily", "disruptions", "spectrum",
  "language skills", "less activity" for individuals) is listed in the D44–D52
  Gaps notes.
- [x] Batch 5: /research-facts signs and severity: kids' and adults' signs,
  word retrieval, written expression, what mild/moderate/severe look like
  (dyslexia-spectrum.html:38–70, dyslexia.html:45). IDA, Understood or NIH
  (NICHD) preferred.
  Done December 10, 2026: D53–D62, approved by Lorenzo. 3 confirmed,
  7 corrected, none dropped. New sources [79]–[81] Understood. No source
  supports mild/moderate/severe levels or profile types (see Then).
- [x] Batch 6: /research-facts the myth cards: eye and vision rates (card 1,
  probably [2]), intelligence wording and the "successful people" line (card
  2), writing, working memory and organization (card 4), outcomes in adulthood
  (card 5) (dyslexia.html:85, 102, 136, 153).
  Done December 10, 2026: D63–D72, approved by Lorenzo. 4 confirmed,
  6 corrected, none dropped. New sources [82]–[87]. Found that [2] (AAP 2009)
  and the 2011 AAP technical report were retired in October 2025: S1 is
  Pending (see Shared facts). Card decisions are in Then.

## Dyscalculia

Planned December 10, 2026. Pages: dyscalculia.html, dyscalculia-eval.html,
dyscalculia-symptoms.html. The Dyscalculia section of facts.md (C1–C7) has not
been through the current fact-checker. None of the three pages cites a
source, so every claim below is uncited on the page.

### Facts and their sources
Access was checked December 10, 2026 with a plain request (no workaround).
| Facts | Source | Access |
| --- | --- | --- |
| C1, C2, C3 | [21] Haberstroh & Schulte-Körne 2019 (PMC) | PMC returned a reCAPTCHA "Checking your browser" page. Needs Claude in Chrome. |
| C2, C4 | [22] Scientific American, 2024 (Jaimie Seaton, March 29, 2024) | Loads without a bot check. A magazine: not on the CLAUDE.md source list and not marked ⚠. C4 rests on it alone. |
| C5 | [23] Devine et al. 2018 via core.ac.uk | PDF. core.ac.uk returned 403. Needs Claude in Chrome, the publisher's page or a paste. |
| C6, C7 | [24] IES/WWC math practice guide, 2021 | PDF; downloads without a bot check. Use tools/pdf-to-text. IES is a preferred source (CLAUDE.md, December 10, 2026); no ⚠. |

Shared fact used by these pages: S3 [17] (dyslexia and dyscalculia often
occur together; supports "one, both, or neither" on myth card 4). [17] has
no authors, title or year in its entry, and PMC returned a reCAPTCHA page.
Decided (Lorenzo, December 10, 2026): S3 is re-checked in the Shared facts
step, like S1 and S2, and the [17] entry is fixed there.

### Page claims
Key: Matches = a checked fact says it once C1–C7 pass. Partly = a fact covers
some of it. Conflicts = a fact says something different. None = no fact.

dyscalculia.html
- :26 eyebrow "Learning Disability" and :28, :36 "learning disorder": None
  (no fact names the category; [75] covers DSM-5's SLD with a math
  specifier, a possible start).
- :28, :36 impairs number sense and quantity understanding: C1 Partly
  ("processing numbers and quantities", "basic number sense"). "Primarily"
  and "ability to perform and reason about mathematical operations": None.
- :37 "3 to 7 percent of the population worldwide": C2 Partly (C2 says
  children, adolescents and adults, and that estimates vary with the
  criteria; "worldwide" is None). "Typically identified in early elementary
  school, when formal math instruction begins": None (C1 says it often
  starts in the preschool years, which is onset, not identification).
  "More apparent as math demands increase": None.
- :41–42 "Dyscalculia Profiles", "exists on a spectrum", "different levels
  and types": None.
- :45 weak number sense (C1 Partly); estimating quantities, basic arithmetic
  facts, multi-step calculations, "varies by individual": None.
- :55 exact cause not fully understood; neurological and genetic factors:
  None.
- :59 brain areas for number processing may function differently: None.
- :63 runs in families, genetic component: None.
- :70 teachers and parents often notice first; screeners flag risk; a
  comprehensive evaluation is needed for a formal diagnosis: None.
- :71 "The two main criteria are persistent difficulty mastering number
  sense and difficulty with mathematical reasoning": None, and Conflicts
  with C4 (no agreed-on diagnostic criteria among researchers). Research
  must find where a criteria list comes from (DSM-5 via [75] or the
  original) and how to say both.
- :78 comprehensive evaluation by a specialist confirms the diagnosis and
  guides support: None.
- :86 card 1 (math anxiety): C5 Matches "different problems". "Many people
  feel anxious about math even when they don't have dyscalculia" and "may or
  may not create some anxiety": C5 Partly (one UK study; the page must name
  it or stay at its strength).
- :103 card 2 (can learn math): C6, C7 Partly (visual representations help
  connect numbers to quantities); "can learn math", extra time and
  calculator use: None.
- :120 card 3 (not trying hard enough): "many kids are trying as hard as
  they can" and "related to differences in the brain that kids can't
  control": None.
- :137 card 4 (dyslexia with numbers): "two distinct conditions": None
  (C3 shows one difference; S3 supports "one, both"). "Dyslexia affects
  phonological processing" Conflicts with D4 (common but not universal),
  the same problem as dyslexia.html:36. "Dyscalculia specifically affects
  ... mathematical reasoning": C1 Partly.
- :154 card 5 (low IQ): C1 Partly ("isn't explained by low intelligence").
  "No link between dyscalculia and IQ" is stronger than C1. "Typically have
  average to above-average intelligence": None, and the dyslexia research
  found the 2025 IDA definition moved away from that framing (D3), so it
  needs care. "May excel in language, creativity, or the arts": None, and
  close to the "dyslexic advantage" item in Claims to avoid.

dyscalculia-eval.html (no sources section)
- :38 an evaluation looks at number sense, math reasoning and related
  skills; the report explains the cause and what support will help: None.
- :43 intake interview (math history, development, classroom performance):
  None.
- :48 standardized testing: number-sense tasks, arithmetic fluency,
  problem-solving, plus attention, working memory and language: None.
- :53 written report confirms or rules out dyscalculia and recommends
  supports: None. Unlike dyslexia-eval.html, this reads as a general
  process, not one provider's.

dyscalculia-symptoms.html (no sources section)
- :39 affects quantities, math facts and number tasks: C1 Partly. "Signs
  look different at different ages": None. "Usually reflect difficulty
  making numbers feel stable and meaningful": None.
- :43–48 "What dyscalculia affects": number sense (C1 Partly); visual
  processing, short-term memory, language processing, long-term memory,
  calculation: None. The visual processing item ("the ability of your eyes
  to take in the whole equation") needs care next to the vision items in
  Claims to avoid. The list reads as a model of the steps in a calculation;
  research must find whether a source presents it that way.
- :52 symptoms depend on which parts a person struggles with and their age:
  None.
- :56–61 six signs in young children: all None (C1 Partly for connecting a
  number to a quantity).
- :66–72 seven signs in school-age children: all None.
- :77–83 seven signs in teenagers and adults: all None.

Not facts, for Phase 3: "Click here to learn more" link text
(dyscalculia.html:48, :76) breaks the link-text rule; none of the three
pages cites a source; dyscalculia.html's title says "Learning Simulation";
the "Dyscalculia Profiles" heading has the same problem as the dyslexia
profile cards.

### Batches
Each batch goes through the fact-checker, and results go to Lorenzo before
the next one starts. Nothing on the pages changes until all batches are done.
- [x] Batch 1: re-check C1–C3 against [21] (Claude in Chrome; save a copy
  to docs/sources/). Done December 10, 2026: C4, C8, C9 confirmed; C1, C2,
  C3 corrected; none dropped; Lorenzo approved. [22] replaced by [89]
  (Devine 2013) and [90] (Morsanyi 2018); "less understood" listed as Not
  confirmed. New C8–C9 from the APA's DSM-5 summary [88]. "Unlike
  dyslexia" dropped from C3 (sources conflict; Shared facts step). Decided (Lorenzo, December 10, 2026): replace [22]
  (Scientific American) with a preferred source for C2 and C4; if none
  supports C4, it goes to Not confirmed. For C4, check what the DSM says
  about specific learning disorder with impairment in mathematics.
- [x] Batch 2: re-check C5 against [23] (browser or publisher copy; check
  whether "need different help" is in the source) and C6–C7 against [24]
  (tools/pdf-to-text). [24] needs no ⚠ (IES added to CLAUDE.md, be13154).
  Done December 10, 2026: C5, C6, C7 corrected; none dropped; Lorenzo
  approved. [23] read from the abstract Lorenzo pasted (core.ac.uk bot
  check, Cambridge repository 503); its title, authors, year, journal and
  volume are unchecked, so C5 gives no year until they are. The abstract's
  girls/boys line is not used (Lorenzo). [24] read in full. On the page:
  C5's "dyscalculia" means low test scores, not a diagnosis; C6/C7's guide
  is about K–6 small-group math intervention, not dyscalculia only.
- [x] Batch 3: /research-facts what dyscalculia is, its causes and how
  common it is (dyscalculia.html:26–63): the category name (SLD with
  impairment in mathematics), what it affects, when it's usually noticed,
  brain and genetic findings, whether it runs in families, and "spectrum".
  Done December 10, 2026: C10–C17 (C10, C11, C12, C15, C16 confirmed;
  C13, C14, C17 corrected; none dropped); Lorenzo approved. New source
  [91] (Understood). C18 ("less is known", from [91]) added and checked at Lorenzo's
  request ("than dyslexia" removed; the comparison stays Not confirmed). The Gaps list in
  facts.md shows the unsupported page claims (worldwide, formal math
  instruction, spectrum/types, brain systems, genetic mechanism,
  "primarily").
- [x] Batch 4: /research-facts evaluation and diagnosis
  (dyscalculia.html:70–78, dyscalculia-eval.html): who notices first,
  screening vs evaluation, what an evaluation includes, and the criteria
  claim at :71 against C4.
  Done December 10, 2026: C19–C26 (C25 confirmed; the other seven
  corrected; none dropped); Lorenzo approved. New sources [92]
  (Understood tests) and [93] (IES 2009 RtI math guide). C21 (2009
  screening recommendation) used with its year and credited to the
  guide's expert panel, under the CLAUDE.md rule added in 823db7d; a newer
  source on universal math screening would be stronger. The Gaps list in
  facts.md shows the unsupported page claims (dyscalculia.html:70, :71,
  :78; dyscalculia-eval.html:38, :43, :48, :53).
- [x] Batch 5: /research-facts signs by age and the "what it affects" list
  (dyscalculia-symptoms.html, dyscalculia.html:45). Likely the largest
  batch; may split into young children and older students.
  Done December 10, 2026: C27–C35 (C27, C33 confirmed; the other seven
  corrected; none dropped); Lorenzo approved December 11. New source [94]
  (Understood signs checklist). On pages, C35's "research shows" part is
  credited to Understood (Lorenzo, December 11, 2026). The Gaps list in
  facts.md shows the unsupported signs.
- [x] Batch 6: /research-facts the myth cards (dyscalculia.html:86–154):
  trying hard, IQ and intelligence, how it differs from dyslexia, whether
  students can learn math and which supports help (extra time, calculators).
  Uses C1, C3, C5–C7 and S3.
  Done December 11, 2026: C36–C43 (C36, C38 confirmed; the other six
  corrected; none dropped); Lorenzo approved. New source [95] (Ansari,
  Understood). Co-occurrence figures moved to the Shared facts step.

## Shared facts

Planned December 11, 2026. Facts S1–S5 (docs/facts.md, "Shared facts"),
plus the open questions the dyslexia and dyscalculia audits sent here. On
the pages today, only dyslexia.html:85 (vision myth card) uses a shared
fact (S1). S2–S5 don't appear on any page; they are re-checked so they're
ready when Phase 3 needs them.

### Facts and their sources
Access checked December 11, 2026 with a plain request (no workaround).
| Fact | Source | Access |
| --- | --- | --- |
| S1 vision (Pending) | [2] AAP 2009, retired October 2025 ([86]) | Needs a new source: AAO or AAPOS (preferred), and the National Eye Institute (NIH) for plain-language eye terms. aao.org and aapos.org home pages load; the article pages are untested. |
| S2 ADHD and dyslexia, 25–40% | [12] Topics in Language Disorders 32(3), PDF on ceconnection.com | PDF downloads. The entry has no authors or year. [1b] (Catts et al. 2026, checked) says "20–40%". |
| S3 dyslexia and dyscalculia, 17–60% | [17] PMC3796500 | PMC served a reCAPTCHA page; needs Claude in Chrome. The entry has no authors, title or year. Other figures, already checked: [21] about 30–40% (33.78% in eTable 3); [95] "some researchers believe" about 2 in 3 (literacy, not dyslexia); [90] 6% with a dyslexia diagnosis. |
| S4 ADHD, 78% have another condition | [5] Danielson et al. (CDC), 2024, CDC Stacks | Page loads; the article is likely a PDF. |
| S5 IDEA, Section 504, ADA | [9] IDA Dyslexia Basics, 2007 (saved copy) | Saved copy exists. A 2007 source for current law; a newer IDA or U.S. Department of Education source would be stronger. |

### Open questions sent here
- Dyslexia and sex: APA [88] says "affects males and females equally";
  D5 (2022 meta-analysis [14]) 9.22% boys vs 4.66% girls; Devine [89] and
  Morsanyi [90] also found more boys.
- Dyslexia prevalence: APA [88] "20% of the population" vs D5's about 7%
  of primary-school children.
- Co-occurrence of dyslexia and dyscalculia: settled in batch S3 (Lorenzo,
  December 12, 2026): [21]'s "about 30–40%", no "varies by definition" note.

### Batches
Each batch goes through the fact-checker, and results go to Lorenzo before
the next one starts. Nothing on the pages changes.
- [x] Batch S1: vision. /research-facts a current AAO or AAPOS source on
  whether vision problems cause dyslexia and whether vision therapy or
  colored lenses are recommended; rewrite S1 from it, or leave S1 Pending
  if none is found. Also find plain-language definitions of "refractive
  error", "binocular" and "oculomotor" (AAO EyeSmart or the National Eye
  Institute) for myth card 1 (D66).
- [x] Batch S2: ADHD and dyslexia. Re-check S2 against [12] (PDF; fix its
  entry with authors and year). Compare with [1b]'s 20–40%. Lorenzo to
  decide which range the page uses if they still differ (different
  organizations, so the newer-version rule doesn't decide it).
- [x] Batch S3: dyslexia and dyscalculia. Re-check S3 against [17] in the
  browser and fix its entry. Lay out all four figures with their
  definitions; Lorenzo picks the one range the page gives.
  Done December 12, 2026: [17] saved and its entry fixed; S3 confirmed
  against [17], then re-sourced to [21]'s "about 30–40%" (Lorenzo). The
  re-sourced S3 was verified after one correction: [21]'s sentence gives
  no base group, so the fact doesn't say "of people with dyscalculia", and
  it credits the 2019 summary (Haberstroh & Schulte-Körne). Both wait on
  Lorenzo. Also open: [21]'s eBox 3 gives 46.04% (Morsanyi et al., 2,421
  children, Northern Ireland) and 45.31% (Moll et al., Bavaria) of
  children with dyscalculia who also had dyslexia; not checked or used.
- [x] Batch S4: dyslexia sex ratio and prevalence. Read what [14] and the
  APA page each base their figures on (the APA cites a reference for 20%;
  find it if it's on the page). Look for a current IDA or NICHD statement.
  Lorenzo decides what the dyslexia page says; D5 stays as checked unless
  a source shows it's wrong.
  Research done December 12, 2026 (Shared facts batch S4 in facts.md,
  checked by the fact-checker): the APA's 20% wasn't found in its cited
  reference 2 (Shah et al. 2019, [102]; Tables 1 and 4–8 not viewed); its
  "equally" has no reference. Decided (Lorenzo, December 12, 2026): D5
  alone for sex; D5's about 7% plus, optionally, Catts's attributed
  framing; no APA 20% or "equally", no UFLI sentence; [102] and [12]'s
  "approximately 5%" not used. Page item added under Then.
- [x] Batch S5: S4 and S5. Re-check S4 against [5]. Re-check S5 against
  [9] and look for a current preferred source on IDEA, Section 504 and the
  ADA (IDA, Understood or the U.S. Department of Education).
  Done December 12, 2026 (Shared facts batch S5 in facts.md): S4 confirmed
  against [5] (77.9%, ages 3–17, 2022 NSCH, parent report; top three
  conditions added). S5 re-sourced to [103] (IDA, 2020) under the
  newer-version rule ([9]'s "legally entitled" not used) and corrected;
  ADA sentence re-sourced to [105] (U.S. Department of Education FAQ, last
  reviewed June 15, 2026, ⚠; Lorenzo's decision December 12, 2026).

## Other learning differences (November 18 pages)

Planned December 12, 2026. Pages: dysgraphia.html, speech-language.html,
processing-speed.html, other-learning-differences.html. Facts: the "Other
learning differences" part of docs/facts.md: G1–G15 and L1–L12 and P1–P14
(added and checked November 18, 2026), G16–G28 and G29–G39 (December 8,
2026). None has been through the current fact-checker against a saved
copy: no source for these facts is saved in docs/sources/.

### Facts and their sources
Access checked December 12, 2026 with a plain request (no browser identity,
no workaround). "Loads" means HTTP 200 with no bot-check text; it doesn't
mean the article text is in the HTML.
| Facts | Source | Access |
| --- | --- | --- |
| G1 (replaced), G9, G15 on the pages | [25] IDA dysgraphia fact sheet, December 2008, on Wrightslaw | Loads. Superseded by [48] (Lorenzo, December 8); the pages still cite [25]. |
| G29–G39; G9, G15 | [48] IDA Understanding Dysgraphia (current web page, no date) | 403. Was read from Lorenzo's paste on December 8 (not saved). Needs Claude in Chrome. |
| G2–G4, G6, G10, G14, G16, G17, G21 | [26] Understood, What is dysgraphia? | Loads. |
| G11, G12 | [27] Understood, Classroom accommodations for dysgraphia | Loads. |
| G13 | [28] Edutopia ⚠ | Loads. Not a preferred source. |
| G1b, G5 | [30] Psychology Today ⚠ | Loads. Not a preferred source. |
| G8, G14b | [32] Churchill Center & School ⚠ | Loads. Not a preferred source. |
| G18, G20, G26, G27 (G28 not used) | [46] ASHA Practice Portal, Written Language Disorders | Loads. |
| G19, G22–G25 | [47] Understood, What is written expression disorder? | Loads. |
| L3–L5, L7–L12; L1 | [34] ASHA Practice Portal, Spoken Language Disorders | Loads. |
| L6 | [35] McGregor 2020, LSHSS (pubs.asha.org) | 403 with a bot check. Read in Chrome December 15, 2026 (open access, no bot check in the browser); saved as docs/sources/McGregor-2020-How-we-fail-DLD-LSHSS-browser.txt; L6 confirmed. Before that, L6 was "verified from the abstract as shown in a search result"; the research-facts skill no longer allows facts from search snippets, so L6 counts as not checked until the article or abstract is read through the browser. |
| L1, L2 | [36] Understood, speech impairment vs language disorder | Loads. |
| P1, P2, P5–P7, P10, P11 | [39] Understood, What is slow processing speed? | Loads. |
| P4, P12, P13 | [40] Understood, accommodations for slow processing speed | Loads. |
| P14 | [41] Understood, teacher tip (first-person advice) | Loads. |
| P8 | [42] Understood, processing speed and executive function | Loads. |
| P5, P9 | [43] Understood fact sheet PDF (2017) | PDF downloads. Use tools/pdf-to-text. |

### Page claims
Key as in the other topics: Matches = a checked fact says it once the
batch passes. Partly = a fact covers some of it. Conflicts = a fact or a
decision says something different. None = no fact.

dysgraphia.html (sources section cites [25], [26], [27], [28], [30], [32])
- :26 eyebrow "Learning Disability": Partly (G3: "specific learning
  disability" in IDEA; G34: the IDA calls it a specific learning disability).
- :36 G1 from [25]: Conflicts with Lorenzo's December 8 decision (G1
  replaced by G29 on the page). "Most often identified in early elementary
  school" (G1b): [30] ⚠ only.
- :37 G2, :38 G3: Matches.
- :43 G4: Matches. :44 G5 [30] ⚠: "specifically a problem with the
  physical act of writing" Conflicts with G2 (transcription includes typing
  and spelling) and G29 (the IDA: handwriting affects spelling). "Often
  occur together": Partly (G33: "may occur alone, with dyslexia, or with
  OWL LD").
- :49–57 G6: Matches. Note: "writing grammatically correct sentences" sits
  uneasily with G2 (expressing thoughts in writing isn't formally part of
  dysgraphia); check against [26].
- :59 G8: [32] ⚠ only.
- :64 G9: Matches, but cited [25]; decided December 8 to cite [48].
- :65 G10: Matches (G21 repeats it).
- :72–75 G11, G12: Matches. :76 G13: [28] ⚠ only.
- :79 G14b [32] ⚠; G14 Matches.
- :81 G15: Conflicts: cited [25] and missing [48]'s limit "during the
  school age years" (decided December 8).
- Myth cards: card 1 (:87) uses G1 ([25]); the myth table now lists G29,
  G2, G4, G16, G18. Card 2 (:103) G9 cited [25] (should be [48]); G4
  Matches. Card 3 (:119) G11 Matches, G13 [28] ⚠. Card 4 (:135) G8 [32] ⚠.
  The approved "letters backwards" card (G32, December 8) isn't on the page.
- Not on the page: causes and diagnosis (G16–G39). Adding a section is a
  new section: ask Lorenzo.

speech-language.html (cites [34], [35], [36])
- :36 L1, :37 L2: Matches.
- :42 L3, L4: Matches.
- :43, :48, :52, :55 L5: Partly: the page drops the study names (Norbury et
  al., 2016; Wu et al., 2023; Calder et al., 2022), which the skill requires
  for single-study numbers.
- :57 L6: Matches (checked December 15, 2026 against the Chrome copy of [35]).
- :62 L7: Partly: drops "Adlof et al., 2017". Myth card 3 (:109) the same.
- :63 L10: Matches; the gloss "work out what isn't said directly" has no
  source (None).
- :64 L9, :65 L8, :70 L11: Matches. :71 L12: Matches ("Teenagers" for
  "Adolescents").
- Myth cards 1 and 2 (:77, :93): Matches (L1, L2; L3, L8).

processing-speed.html (cites [39]–[43])
- :26 eyebrow "Learning Challenge": None (facts.md's build note calls it "a
  challenge that often comes with ADHD", but no fact says so in those words).
- :36 P1, :37 P2 and P4, :42 P5, :47–54 P6, :56 P7, :57 P8, :62 P9, :63
  P10, :64 P11, :71–78 P12 and P13, :81 P14: Matches (P14 already says "One
  educator suggests", as [41] needs).
- Myth cards (:87, :103, :119): Matches (P5; P1 and P9; P14).

other-learning-differences.html (cites [25], [36], [39])
- :36 "one is a learning disability, one is about speech and language, and
  one is about how quickly a person takes in information": Partly. It
  follows facts.md's build note, not a fact. The note also calls DLD "a
  communication disorder"; no fact says that.
- :46 G1 ([25]): Conflicts (replaced by G29).
- :49 L1: Matches (cited [36] only; L1 is [36], [34]).
- :60 P1, P2: Matches.

### Batches
Each batch: save each source to docs/sources/ (plain download, or Claude in
Chrome where blocked), re-check its facts against the saved copy with the
fact-checker, and bring results to Lorenzo before the next batch. Nothing
on the pages changes.
- [x] Batch 1: dysgraphia, G1–G15 ([25], [26], [27], [48]). Save [48]
  through the browser. Confirm G9 and G15 against [48] and record [48]'s
  wording for the pages. For the ⚠ facts (G1b, G5, G8, G13, G14b),
  /research-facts a preferred source (IDA, ASHA, Understood); if none
  supports one, Lorenzo decides whether to keep the ⚠ source or drop it.
  Checked December 12, 2026: 10 confirmed, 3 corrected (G2, G9, G13r).
  Preferred replacements proposed for G5, G13, G14b ([106]–[108]); none
  found for G1b or G8. Waiting on Lorenzo for the ⚠ rows and the [106]/G2
  conflict. Page notes: dysgraphia.html:37 drops "though experts disagree
  about this" (not in [26]); :64 says schools aren't identifying children
  with dysgraphia and providing appropriate instruction (G9 as corrected).
  Decided (Lorenzo, December 15, 2026): use G5r, G13r, G14br; drop G1b and
  G8; G2 stays from [26] ([106]'s "express their ideas" and "physical act of
  writing" not used). Page changes: dysgraphia.html:36 drops G1b; :44 uses
  G5r ([106]) in place of G5; :59 G8 comes out; :76 G13r, presented as a
  general classroom approach (UDL), not dysgraphia advice; :79 G14br ([107]);
  the "If they can say it" card uses G40 ([26]) and G41 ([110], as one of
  NICHD's listed signs); the "laptop" card uses G11 and G13r; sources [28],
  [30], [32] come off the page.
- [x] Batch 2: dysgraphia causes and diagnosis, G16–G39 ([26], [46], [47],
  [48]). Re-check against saved copies; G19–G25 stay labeled as written
  expression disorder.
  Checked December 15, 2026 against saved copies: 20 confirmed, 3 corrected
  (G26: children and teens, ages 3–21; G27: "may" result in referral; G39:
  assessment tools for diagnosing dysgraphia). The page doesn't use G26, G27
  or G39 yet. Conflicts listed for Lorenzo in facts.md (motor vs orthographic
  coding, already decided December 8; G34 vs G3; how strongly it co-occurs).
  Decided (Lorenzo, December 15, 2026):
  - Wherever G3 and G34 appear together, add one line explaining the
    difference, built only from G3's and G34's wording: dysgraphia is no
    longer its own DSM diagnosis and falls under "specific learning
    disorder" (G3); the IDA says it can be diagnosed (G34).
  - Co-occurrence: credit each claim to its source at its own strength:
    "usually" for the IDA (G34), "often" for Understood (G10, G21), "may
    occur alone" for the IDA (G33). Never merge them into one claim.
- [x] Batch 3: speech and language, L1–L12 ([34], [36]) and L6 ([35]
  through the browser). Record the study names for L5 and L7.
  L1–L5, L7–L12 checked December 15, 2026 against saved copies: 7
  confirmed, 4 corrected (L3, L9, L11, L12); study names for L5 and L7 are
  in facts.md. L6 read in Chrome and checked December 15, 2026
  against the saved copy: confirmed, wording unchanged. Page notes for speech-language.html:
  :42 L3 credits the term to clinicians and researchers and says "spoken
  language disorder"; :64 L9 says "spoken language disorders" and "put down
  to the wrong cause" (not "blamed"); :70 L11 adds "developmental delay"
  (younger) and "specific learning disability" (older) and keeps "who have
  a speech or language impairment" in the 504 sentence; :71 L12 is about
  adolescents with spoken language disorders and doesn't say they "benefit"
  from strategy teaching. The "Kids grow out of it" card (L3, L8 don't
  really support it) is settled below.
  "Kids grow out of it" card (Lorenzo, December 15, 2026: present both
  sides, don't use L3): new facts L13 and L14 from [34], checked December
  15, 2026 (L13 confirmed, L14 corrected). Plan for the card: many late
  talkers reach the normal range by 3–5 (L13), but children with a spoken
  language disorder may make gains after intervention and still typically
  don't catch up (L14), and can seem to recover before difficulties come
  back as language demands grow ("illusory recovery"). L8 can support it.
  Keep the two groups apart (late talkers vs children with a disorder), keep
  "many" and "typically", and don't call L14 a DLD-only fact. Open for
  Lorenzo: [34]'s line that it is "essential to assess a child's language
  skills early" isn't a fact yet, so the card mustn't read as "wait and see".
  Decided (Lorenzo, December 15, 2026): added as L15 from [34], checked
  December 15, 2026 (corrected: "the risk that language disorders pose",
  credited to ASHA's guidance for clinicians, stages given as examples,
  "chronic otitis media" with no plain gloss unless a source for one is
  added). The card always pairs L13 with L15. "Early" means early within
  [34]'s ages 3–21, not before age 3.
- [x] Batch 4: slow processing speed, P1–P14 ([39]–[42]; [43] with
  tools/pdf-to-text).
  Checked December 15, 2026 against saved copies (all five by plain
  download, no bot check; [43] through tools/pdf-to-text, no run-together
  words): 9 confirmed, 4 corrected (P7, P11, P13, P14), 0 not confirmed.
  Source entries [39]–[43] now have author, reviewer and date. Page notes
  for processing-speed.html:
  - :56 P7: "When interacting with others", not "In conversation".
  - :64 P11: supports "can help make it less challenging", not just "can
    help" (it doesn't go away).
  - :77 P13: "Encourage the student to email questions or concerns later".
  - :81 P14: "instead" of a timer covers only predictable routines; short,
    simple directions are a separate tip. [41] also says a parent may use a
    timer to see how long homework takes, so no card should say timers are
    ruled out. The myth card at :119 keeps "some" and "many ... often".
  - :57 P8: keep [42]'s point that zoning out is about pace, not focus.
  "Not a diagnosis on its own" (Lorenzo, December 15, 2026): the saved
  copies of [39]–[43] were searched and no sentence says this directly.
  Both notes in facts.md (top of Other learning differences, and Claims to
  avoid) now say: don't present slow processing speed as a diagnosis on
  its own, don't state that it isn't one unless a checked fact says so; P4
  is the closest checked fact.
  Page-change notes (Lorenzo, December 15, 2026), for the rebuild:
  - processing-speed.html timer card (:119) and :81: keep "some" kids and
    "many ... often" anxious, as in P14. Don't say timers never help or
    that [41] rules them out.
  - processing-speed.html:57 P8: the child zones out because they can't
    keep up with the pace, not because of a focus problem. Keep that.
  - speech-language.html:57 L6 (and anywhere [35] is used): McGregor's
    review is "admittedly United States–centric, with some attention paid
    to the United Kingdom". Don't present her numbers on underserved
    children as worldwide.

### Decided (Lorenzo, December 12, 2026)
- Batch 1 looks for preferred sources for all five ⚠ dysgraphia facts
  (G1b, G5, G8, G13, G14b).
- L6 stays off the pages until [35] is read in Chrome in batch 3
  (speech-language.html:57 comes out when the pages are rebuilt).
  Update December 15, 2026: [35] was read in Chrome and L6 confirmed, so
  that condition is met; :57 can keep L6 when the pages are rebuilt.

## Simulations, reflections and the home page

Planned December 15, 2026 (plan only; nothing checked yet). Pages:
index.html, simulations.html, sim-adhd.html, sim-dyslexia.html,
sim-dyscalculia.html, reflection-adhd.html, reflection-dyslexia.html. None
of them cites a source. The simulation scripts (js/sim-*.js) hold task text
(word problems, notifications, book passages), not claims, so they aren't
listed claim by claim.

### Facts and their sources
Access checked December 15, 2026 with a plain request (no browser
identity). "Loads" means HTTP 200 with no bot-check text.
| Facts used below | Source | Access | Saved copy |
| --- | --- | --- | --- |
| D55 | [9] IDA Dyslexia Basics (Reading Rockets) | Loads | Yes |
| D63 | [82] Understood, 7 common myths about dyslexia | Loads | Yes |
| D64 | [83] Understood, vision therapy and dyslexia | Loads | Yes |
| D65 | [84] HealthyChildren.org (AAP) | Loads | Yes |
| D45 | [76] NICHD, What are reading disorders? | Loads | Yes |
| D49 | [1b] Catts et al. 2026, Annals of Dyslexia | Loads | Yes |
| D69, D11 | [1c] IDA, explanation of the 2025 definition; [1] IDA definition | 403 (both) | Yes |
| A4 | [6] CDC MMWR 73(40), adults | Loads | No |
| A29, A31 | [50] CDC About ADHD; [51] NIMH ADHD | Loads | No |
| A34 | [55] NIMH, What You Need to Know | Loads | No |
| A46 | [60] Understood, hyperfocus | Loads | No |
| A47 | [58] Understood, ADHD myths | Loads | No |
| A57, A59 | [64], [65] Understood, executive function | Loads | No |
| A62 | [66] Kofler et al. 2019 (PMC) | Loads (article text, no check page) | No |
| C10, C11, C12, C35 | [91] Understood, What is dyscalculia? | Loads | Yes |
| C35 | [21] Haberstroh & Schulte-Körne 2019 (PMC) | Loads (article text) | Yes |
| C5 | [23] Devine et al. 2018 (core.ac.uk PDF) | 403 with bot-check text | Abstract pasted by Lorenzo |

### Page claims
Key as in the other topics: Matches, Partly, Conflicts, None.

index.html
- :28 "built to build empathy": not a factual claim.
- :41 "three commonly misunderstood learning disabilities: ADHD, Dyslexia,
  and Dyscalculia": Conflicts for ADHD. A29 calls ADHD a neurodevelopmental
  disorder; A31 says it often co-occurs with learning disorders. "Commonly
  misunderstood": None. The site title "Understanding Learning
  Disabilities" (every page) has the same problem.
- :42 "help people experience what it's like to navigate the world with a
  learning disability": None, and against CLAUDE.md (simulations are
  approximations). Also uses "navigate" figuratively.
- :47 "Learning disabilities affect millions of people": None (A4 is US
  adults with ADHD only). "Assuming someone with ADHD is just 'not trying'"
  as a misconception: Matches (A47). "Dyslexia means reversed letters" as a
  misconception: Partly (D55 is about "read backwards"; G32 is dysgraphia).
- :48 "myth-busting quizzes": not a factual claim.
- :59 ADHD "three types", "attention, impulse control, and daily life":
  Partly (A34 "three types" from NIMH; A57 daily life). Use the CDC/NIMH
  names as already decided for the type pages.
- :63 dyslexia's "neurological roots": Partly (D45 brain differences;
  D18 no brain-based markers for diagnosis). "Spectrum": the dyslexia audit
  covers dyslexia-spectrum.html.
- :75 dyscalculia affects "number sense, math reasoning, and everyday
  tasks": Partly (C10).
- :79, :91, :95 descriptions of the other pages: Matches their content.
- :107 simulations "simulate what it's like to read, focus, or do math with
  each condition": Partly; "each condition" is wrong (three simulations,
  six topics) and "what it's like" overstates an approximation.

simulations.html
- :31 "designed to model how ADHD, Dyslexia, and Dyscalculia can affect
  learning": Partly (approximation wording is fine).
- :41 ADHD "distractions that mirror the cognitive challenges of ADHD, from
  fragmented working memory to competing impulses"; :43–45 tags: Partly.
  A62: earlier estimates put executive dysfunction at 33%–50% of children
  with ADHD; one 2019 study (55 children with ADHD) found 89% impaired on
  at least one executive function and 62% in working memory. Common, not
  universal, so "the cognitive challenges of ADHD" can't be working memory
  for everyone. (Corrected December 16, 2026: this note first said "only
  some".)
- :57 dyslexia "letters shift, crowd, and blur, simulating the visual
  instability many people with dyslexia experience"; :59–61 tags (visual
  crowding, letter movement, text distortion): Conflicts. D63–D65: dyslexia
  is not a vision problem; D64: it's a problem with language. D49: in
  alphabetic languages phonological deficits are more influential than
  visual ones. D69 lists visual processing only as one of a range of other
  difficulties that "can be associated" with dyslexia.
- :73 dyscalculia "the same hesitation many people with dyscalculia
  experience every day"; :75–77 tags: None for "the same ... every day";
  "quantity sense" Partly (C10).

sim-adhd.html
- :14 describes the activity: not a factual claim.
- :60 "challenges come from internal attention regulation differences and
  everyday environments": Partly. A46/A47: ADHD makes it hard to direct
  attention and comes from brain differences. "Regulate" vs "direct": the
  ADHD myth cards were already moved to "direct" (Then list). "Everyday
  environments" as a cause: None. Says it's a simplified representation:
  OK.

sim-dyslexia.html
- :14 "On the Strong setting, some letters are also swapped with their
  mirror images, b with d and p with q": Conflicts. It shows the misconception index.html:47
  calls a myth (D55). Book passages (js/sim-dyslexia.js:22–46) are from
  Harry Potter, The House on Mango Street and Beloved: not a fact issue
  (see decisions).
- :53 "visual instability that some people with dyslexia experience";
  "difficulties with visual processing and letter recognition can make it
  seem inconsistent": Conflicts with D63–D65 and D49 as above; Partly with
  D69 (visual processing as one possible associated difficulty).

sim-dyscalculia.html
- :12 describes the activity (Roman numerals, changing symbols, drifting
  dots): not a factual claim.
- :38 "For many people with dyscalculia that is every math class, every
  bill to pay": None. "Builds into ... an anxiety around anything involving
  numbers, a fear of looking incompetent ..., an avoidance": Partly. C5:
  children with dyscalculia were twice as likely to have high math anxiety,
  but 77% of children with high math anxiety had typical math performance;
  fear of looking incompetent and avoidance: None. "Differences in how the
  brain processes numerical information": Partly (C11, C12). Says it's a
  simplified representation: OK.

reflection-adhd.html (the long version of sim-adhd.html:60)
- :28 "recreating the exhausting mental juggle that people with ADHD
  experience every day": Partly. A62: working memory trouble is common
  (62% in one study) but not universal, and children differ. "That is what people with ADHD experience for their
  whole lives": Conflicts. A4: ADHD "can last into adulthood"; no fact says
  it always lasts a lifetime. "Constantly distracted and forget important
  information": None at that strength (A40 symptom lists use "often").

reflection-dyslexia.html (the long version of sim-dyslexia.html:53)
- :29 "letters swapping places and words blurring together. People with
  dyslexia face these challenges every day": Conflicts (D55, D63–D65).
  "A nervousness ... around reading out loud, a fear of looking slow, an
  anxiety": None (D11's note mentions emotional problems; not this). "Can
  make it feel exactly like it does": Conflicts. Also uses "It is important
  to note" (banned phrase).

Not facts, but noted for the rebuild: the reflection pages speak for
everyone with the condition ("every day", "every book", "unlike you"),
which the site avoids elsewhere ("numbers describe groups, not
individuals"). The "Hear from people with ..." links go to Real Voices,
where the approval rules apply.

### Batches
Same process as the other topics: save each source to docs/sources/,
re-check the facts with the fact-checker, bring results to Lorenzo before
the next batch. Nothing on the pages changes.
- [x] Batch 1: dyslexia simulation framing (simulations.html:57–61,
  sim-dyslexia.html:14 and :53, reflection-dyslexia.html:29, index.html:47
  and :63). Facts D45, D49, D55, D63–D65, D69 already have saved copies and
  were checked December 10–11; confirm the page notes above against them.
  /research-facts on what reading is like for students with dyslexia
  (decoding, slow and effortful reading) from a preferred source, so the
  simulation has something accurate to stand on. Waits on decision 1.
  Done December 16, 2026.
  Part 1, page notes re-checked against D9, D11, D12, D18, D44, D45, D49,
  D55, D59, D63–D69 (saved copies; no fact changed). All 12 facts named in
  the notes still match their saved copies. Verdicts (details in
  docs/facts.md, "Dyslexia simulation page notes re-check"):
  - simulations.html:57–61: Conflicts stands. Drop D63 from the reasoning
    (not used on the site, Lorenzo, December 10, 2026); add D66 (2026
    meta-analysis: binocular and eye-movement differences that "may
    increase visual effort", no difference in sharpness; nothing about
    letters moving or blurring).
  - sim-dyslexia.html:14 (b/d, p/q mirror swaps): Partly, not Conflicts.
    D59 lists confusing letters that look similar (b, d, p, q) as a sign in
    kindergarten to grade 2. Showing letters visually mirrored has no
    support and goes against D64/D65.
  - sim-dyslexia.html:53: Partly, not Conflicts. It says "some people" and
    "visual processing" (D69, D66 at their strength); "visual instability"
    as an experience stays None.
  - reflection-dyslexia.html:29: letters swapping and blurring "every day":
    Conflicts stands (add D59 for the letter part). Feelings: "anxiety"
    Partly (D11 names anxiety, "may"); "nervousness around reading out
    loud" and "fear of looking slow" None (closest D12, feeling "dumb");
    "follows them into every classroom" Conflicts (D11 isn't everyone).
    "Exactly like it does": Conflicts (D64–D66, D69).
  - index.html:47 reversed letters as a misconception: Partly stands (D55,
    D59). index.html:63 "neurological roots": Partly; D9 (causes) and D44
    (neurodevelopmental) fit better than D45 (reading disorders).
  The dyslexia simulation is being rebuilt (decision 1), so these notes
  matter mainly for the reflection rewrite and index.html.
  Part 2, research for the decoding simulation: [113] Understood, What is
  decoding?; [114] Understood, Why doesn't dyslexia go away (Bob
  Cunningham); [115] Understood, 8 reasons kids might read slowly
  (Cunningham); all saved by plain download. New facts D73–D78 (checked: 4
  confirmed, 2 corrected: D75 keeps "may be seeing signs ... if kids
  often"; D76 keeps "may continue" and "for many kids") and D79 from [80]
  (adults: decoding may take a lot more time, attention and energy;
  exhaustion after reading; checked: corrected, wording only).
  What the simulation can stand on: written language is a code of letters
  for sounds (D74, all readers); decoding means knowing letter sounds,
  splitting and blending them (D74); slow reading because blending takes
  a long time, and trouble understanding or remembering because each word
  takes time and effort (D75, trouble with decoding in general); for many
  kids with dyslexia reading stays more mechanical, less automatic and
  slower, and they may miss some meaning (D76); familiar words come to be
  recognized at a glance (D74). Not: letters moving, blurring or flipping.
  Open for Lorenzo:
  1. Decision 1 and the roadmap name "D49, D63–D65" for the decoding
     simulation. D63 isn't used on the site (December 10). Use D49,
     D64–D66 and D73–D79 instead?
  2. D76's "kids with dyslexia make more mistakes when reading than other
     kids" sits against D1 (accuracy, speed or both) and D7 (speed more
     common than accuracy in consistent writing systems). Use D76's
     mistakes sentence only with that context, or not at all?
  3. Add [82] Myth #1 ("Some kids with dyslexia write letters backwards
     and some don't") as a fact for index.html:47?
  Decided (Lorenzo, December 16, 2026):
  1. The decoding simulation uses D49, D64–D66 and D73–D79, not D63
     (decision 1 and the roadmap updated).
  2. D76's "more mistakes" sentence stays out of the simulation; anywhere
     else it is used only alongside D1 (accuracy, speed or both).
  3. [82] Myth #1 drafted as D80, through the fact-checker, for
     index.html:47 and the reversal myth card. Checked December 16, 2026:
     confirmed, no changes. Page notes: D80 is about writing letters
     backwards only; pair it with D55 (IDA) for reading. It supports
     calling "reversals are the main sign" a myth, not saying people with
     dyslexia don't reverse letters. Don't write "reversals are not a
     sign" (D59 lists b/d/p/q confusion as a K–2 sign) or "normal until
     grade 2" (D80 draws the line at the end of first grade). The [82]
     copy is from December 10 and the article is from 2019.
  4. [80] re-saved December 16, 2026; author, reviewer and dates confirmed
     against its page metadata; D60 and D79 passages unchanged.
- [ ] Batch 2: ADHD simulation and reflection (simulations.html:41–45,
  sim-adhd.html:60, reflection-adhd.html:28, index.html:47 and :59). Save
  [6], [51], [55], [58], [60], [64], [65], [66] (all load) and re-check A4,
  A29, A31, A34, A46, A47, A57, A59, A62 against the saved copies.
  Checked December 16, 2026 against saved copies (ten sources, [8] and
  [50] added, all by plain download, no bot check): A4, A29, A31, A34, A39,
  A40, A46, A47, A57, A59, A62: 11 confirmed, 0 corrected. Source entries
  now point to the saved copies; [6] and [66] gained dates and details.
  Page notes for the rebuild:
  - reflection-adhd.html:28 "for their whole lives": no source says it.
    The sources say "can" ([6]), "often" ([50], [55]), "usually" ([51]) and
    "most" ([58], no study) last into adulthood. [55] adds that for some
    adults symptoms become less severe.
  - reflection-adhd.html:28 "constantly distracted and forget important
    information": stronger than A39's "often easily distracted" and "often
    forgetful in daily activities".
  - sim-adhd.html:60 "attention regulation": use A46's "hard to direct
    your attention". "Everyday environments" as a cause stays None.
  - index.html:47 "not trying" myth: Matches A47. index.html:59 "three
    types": Matches A34 (NIMH); use the CDC/NIMH names.
  - A62 if used: one study of 55 children with ADHD; the authors say "if
    replicated". [64] still says everyone with ADHD has executive function
    trouble; Lorenzo's December 9 decision ("many") stands.
  Open for Lorenzo: how strongly to say ADHD lasts into adulthood ("can"
  is safest; "often" has two government sources); what replaces "for their
  whole lives" and "constantly distracted"; whether A62's 89% carries the
  "if replicated" limit wherever it appears.
  Decided (Lorenzo, December 16, 2026):
  1. Pages say ADHD "often lasts into adulthood", credited to [50] and
     [55], paired where there's room with NIMH's point that for some adults
     symptoms become less severe ([55]). Not "can", not "whole lives".
  2. reflection-adhd.html:28: "for their whole lives" becomes "often lasts
     into adulthood"; "constantly distracted" becomes "often easily
     distracted". "Forget" stays only at A39's strength ("often forgetful
     in daily activities").
  3. A62: use the December 9 wording (Then list, executive-function.html:55
     item): a 2019 study using newer tests found it in most of the children
     with ADHD it looked at. If the 89% figure is ever used, it names one
     study of 55 children and the authors' "if replicated".
- [x] Batch 3: dyscalculia simulation and reflection (simulations.html:73–77,
  sim-dyscalculia.html:38, index.html:75). C5, C10–C12, C35 have saved
  copies. [23] blocks plain requests; only the pasted abstract is saved,
  so read the article in Chrome if C5's detail is needed. /research-facts
  for math anxiety and avoidance in dyscalculia if the reflection keeps
  them.
  Checked December 16, 2026 against saved copies (no new downloads needed:
  [91], [94], [21] and [88] were already saved; [23] is still the pasted
  abstract only). Re-check of C1, C5, C9–C12, C27, C28, C30–C33, C35, C38:
  13 confirmed, 1 corrected (C1: names the studies [21] cites for "often
  associated with impaired basic processing of numbers and quantities").
  New facts from [91] for the reflection: C44 (Ansari: frustration, low
  self-esteem, embarrassment; may start avoiding math), C45 (self-esteem
  issues, anxiety and depression common; most common co-occurring
  conditions include dyslexia, ADHD, anxiety, depression), C46 (can lower
  self-esteem and limit careers; many young adults avoid math-related
  education and jobs): 1 confirmed, 2 corrected (C44: the avoidance
  sentence is Understood's paraphrase of Ansari, credited as such; C45:
  "include", not a complete list).
  Page notes for the rebuild:
  - sim-dyscalculia.html:38 "for many people ... every math class, every
    bill to pay, every time someone asks them to split the check": no
    support for "many", "every" or "split the check". Use C33 ("may" have
    trouble with money, tips, time; adults who struggled as children) and
    C32 (high-school signs: change, tips).
  - :38 "an anxiety around anything involving numbers": not supported.
    C45's anxiety is a co-occurring condition, not math anxiety; C5 and C27
    say dyscalculia and math anxiety largely dissociate. Never merge the
    two kinds of anxiety or treat anxiety as a sign of dyscalculia.
  - :38 "a fear of looking incompetent": None; use embarrassment (C44,
    credited to Ansari).
  - :38 "avoidance of situations that most people never think twice
    about": Partly; use C31 (middle school: avoids situations that need
    numbers), C44 (may start avoiding math), C46 (young adults).
  - :38 "differences in how the brain processes numerical information can
    make them feel inconsistent": only "experts believe" it is a difference
    in how the brain develops (C11); brain studies are small (C12). Nothing
    supports numbers "feeling inconsistent".
  - :38 "cannot reset and try again", "constant numerical confusion builds
    into something heavier": None.
  - simulations.html:73 "hesitation many people ... experience every day":
    None. Tags: "Number instability" None; "Symbol confusion" only as
    trouble identifying math signs like + and − (C30); "Quantity sense"
    Matches (C10, C28).
  - index.html:75: "math reasoning" (C9), "number sense" (C8, C10),
    "everyday tasks" (C9, C33) Match; "that most people take for granted"
    None.
  Open for Lorenzo: (1) add C27's board-game example from [94] ("They
  might get upset or frustrated when playing board games")? (2) draft [21]'s
  "They need much more time than persons without dyscalculia to solve
  problems" as a fact, the nearest support for "hesitation"? (3) keep the
  C1 citation change? (4) most of sim-dyscalculia.html:38 and
  simulations.html:73 gets rewritten to the facts' strength or cut.
  Decided (Lorenzo, December 16, 2026):
  1. C27 gets the rest of [94]'s sentence ("They might get upset or
     frustrated when playing board games, for example"), through the
     fact-checker.
  2. [21]'s "They need much more time than persons without dyscalculia to
     solve problems" drafted as C47, credited on the page to "a 2019
     summary of the German clinical guideline", through the fact-checker.
  3. C1 keeps the study names (pages still credit [21]). When Lorenzo says
     not to change a fact, nobody changes it; problems are reported.
  4. Rebuild notes for sim-dyscalculia.html:38 and simulations.html:73:
     keep the check-splitting example at C33's strength ("may");
     embarrassment credited to Ansari (C44); avoidance at C31/C44/C46's
     strength. Cut "anxiety around anything involving numbers" (conflicts
     with C5, C27), "fear of looking incompetent" and every "every". Never
     merge dyscalculia with math anxiety. Tags: cut "Number instability";
     keep "Quantity sense" (C10, C28) and "Symbol confusion" only as
     trouble identifying signs like + and −. index.html:75: cut "that most
     people take for granted".
     Flag (Claude, December 16, 2026): C33 lists "figuring out tips", not
     splitting a check; no source read says "split the check". Waiting on
     Lorenzo: use "figuring out a tip" at C33's strength, or find a source
     for splitting a check.
- [x] Batch 4: home page framing (index.html:41, :42, :47, :107 and the
  site title). /research-facts for "learning disabilities affect millions"
  (a preferred source for a US count) or drop it. Waits on decision 2.
  Done December 16, 2026. Saved by plain download: [111] NCES Digest
  2023, Table 204.30, and [112] NICHD, About Learning Disabilities (last
  reviewed 2018). New facts S11 (about 2.4 million children and young
  people aged 3–21 in the 50 states and DC were served under IDEA, Part B,
  for a specific learning disability in 2022–23; 32.0% of all served; a
  number equal to 4.9% of public school enrollment) and S12 (NICHD: it is
  hard to estimate how many people have learning disabilities): 1
  confirmed (S12), 1 corrected (S11: scope is children served under IDEA,
  not "public school students"; children served for more than one
  disability are counted under "multiple disabilities"). Drafted as S10
  and S11, renumbered because S10 was taken.
  Page notes for the rebuild:
  - index.html:47 "Learning disabilities affect millions of people": no
    preferred source supports it as written (S11 is a narrower count; S12
    says a count of all people is hard to make). Per decision 6 it is cut.
    Option for Lorenzo: replace it with S11's number and its full scope.
  - Site title "Understanding Learning Disabilities" is in the <title> of
    14 pages and in index.html:27; it becomes "learning differences"
    (decision 2). Other "learning disability" uses (for example on
    dysgraphia.html) are checked one by one, not replaced wholesale.
  - index.html:41: "three commonly misunderstood learning disabilities:
    ADHD, Dyslexia, and Dyscalculia" is reworded (decision 2); "commonly
    misunderstood" has no source.
  - index.html:42 "experience what it's like to navigate the world with a
    learning disability" and :107 "simulate what it's like ... with each
    condition": say the simulations are approximations (CLAUDE.md), name
    the three conditions they cover, and drop figurative "navigate".
  - Don't set S11 beside the prevalence facts D5, C2 or S4; they measure
    different things.
  Decided (Lorenzo, December 16, 2026):
  1. sim-dyscalculia.html uses "figuring out a tip" (C33's wording) instead
     of splitting the check. No new source search. (Replaces the check-
     splitting part of batch 3 decision 4.)
  2. C47: "This describes the group, not every person" moved out of the
     fact into a note under it.
  3. index.html:47: the "millions" line is replaced by S11 (about 2.4
     million, ages 3–21, U.S. (50 states and DC), 2022–23, served under
     IDEA for a specific learning disability), followed by S12 (NICHD: hard
     to estimate). Keep S11's scope words; never call it "millions" or
     present it as everyone with a learning disability.
  4. The "don't change a fact" rule is in .claude/agents/fact-checker.md
     (commit de552f8).

### Open for Lorenzo
1. The dyslexia simulation shows visual instability and mirror-letter
   swaps, which checked facts call a misconception (D55, D63–D65). Rebuild
   it around reading and decoding (the roadmap already lists a "dyslexia
   decoding mode"), or keep it with a caveat that names the conflict?
   Changing a simulation is your call.
2. The site title and index.html:41 call ADHD a learning disability. A29
   and A31 say it is a neurodevelopmental disorder that often co-occurs with
   learning disorders. Rename or reword ("learning differences" is the
   wording other pages already use)?
3. Reflection pages: keep the second-person "imagine" paragraphs with
   softer, group-level wording, or cut them to the simulation's own short
   reflection? Most of their claims are None or Conflicts.
4. The dyslexia simulation quotes passages from Harry Potter, The House on
   Mango Street and Beloved (several sentences each). Not a fact issue,
   but worth deciding whether to switch to original or public-domain text.
5. reflection-adhd.html and reflection-dyslexia.html repeat the reflection
   on the simulation pages at greater length. Which one stays?

### Decided (Lorenzo, December 16, 2026)
1. Dyslexia simulation: rebuild it around decoding (slow, effortful reading
   with an unfamiliar letter-sound system), built from checked facts (D49,
   D64–D66 and D73–D79; changed December 16, 2026 from "D63–D65": D63
   isn't used on the site). The visual-instability and b/d p/q swap version goes. Moved
   to Phase 3 of docs/roadmap.md as a required fix. Design it with Lorenzo
   first; not built yet. Batch 1 still records the page notes; its
   /research-facts step serves the new design.
2. "Learning disabilities" becomes "learning differences" in the site title
   and index.html:41 when the pages are rebuilt. CLAUDE.md (Writing for the
   site) now says: never call ADHD a learning disability.
3. Reflection pages keep their "imagine" paragraphs, rewritten at group
   level (e.g. "some days", "it can last into adulthood"), with every claim
   matched to a checked fact.
4. The Harry Potter, The House on Mango Street and Beloved passages are
   replaced with original or public-domain text in the rebuild.
5. Each simulation page keeps a short reflection that links to the full
   reflection page. The full version lives only on the reflection page.
6. "Learning disabilities affect millions" (index.html:47): batch 4 looks
   for a preferred source; if none, it's cut.

## Then
- [ ] Audit dyslexia, dyscalculia, shared facts and the November 18 sections the same way.
- [ ] Build the topic-page skill and update the pages, ADHD first.
  - Laws (wherever S5 is used; Lorenzo, December 12, 2026): add a short
    note that the site isn't legal advice and that families should check
    with their school or a disability rights organization.
  - adhd-eval.html card 3 (cognitive testing): rewrite around A32.
  - adhd.html:71: name the three presentations without ranking them (drop
    "the most common type").
  - Type pages: use the CDC/NIMH names (A33/A34), keep "often" in symptom
    lists (A39/A40), cite only Understood for A43.
  - adhd.html:147 "Girls can have ADHD": the shared point is that girls show
    less hyperactivity (A49, A54). "Can be missed" is credited to each source
    at its own strength: Understood says less disruptive inattentive kids are
    more likely to go undiagnosed (A43); the AAP says less hyperactivity "may
    account for a portion" of the gap (A54). Name both sources for the
    disagreement on rates (A50 vs A54); don't present either as settled.
  - Myth cards 130, 164, 181: reword per the batch 4 Gaps notes ("direct" not
    "regulate" attention; no "significantly").
  - executive-function.html:55 (and anywhere ADHD and executive function are
    linked): close to "Many people with ADHD have trouble with executive
    function. Earlier studies found it in about a third to half of people with
    ADHD. A 2019 study using newer tests found it in most of the children with
    ADHD it looked at." (A62). Never "everyone" or an unqualified "most"; don't
    repeat A48's implication that all people with ADHD struggle with it.
  - Parenting line next to A28: parenting doesn't seem to cause ADHD but can
    shape its course (A51, A55, A56); never "parenting plays no role", and
    don't say it changes core symptoms.
  - dyslexia-eval.html: describe a general evaluation from checked facts
    (D17–D43), not one provider's process. Describe the first diagnosis the
    way IDA [74] does: it is tentative and is confirmed or refined by how the
    child responds to teaching (D39; Lorenzo, December 10, 2026). Don't use
    [72]'s "clearly stated diagnosis" wording for this.
  - dyslexia.html:70: the "gap between listening comprehension and word
    reading and spelling" isn't supported as the way dyslexia is diagnosed
    (batch 3 Gaps); D41 supports it only as a common pattern and a reason to
    evaluate.
  - dyslexia.html prevalence and sex (Shared facts batch S4; Lorenzo,
    December 12, 2026): replace :37's "7% of the population worldwide"
    with D5 (about 7% of primary-school children; estimates vary with how
    dyslexia is defined), credited to a 2022 meta-analysis. For boys and
    girls, D5 alone (9.22% vs 4.66%). May add, attributed to Catts, Haynes
    and Joshi (2026): some propose as many as one in five children have
    dyslexia, while many others estimate about 5–10% of students. Never
    the APA's 20% or "affects males and females equally", UFLI's "almost
    identical rates", Shah et al. 2019, or [12]'s "approximately 5%".
  - dyslexia.html:28–63 (what it is and causes): rewrite from D44–D52 and the
    batch 4 Gaps notes. "Neurodevelopmental" credited to the IDA; brain
    imaging only as group findings (D46); the 175-gene figure credited to
    Catts et al., not Dobrynin et al. (D47); "highly heritable" only with the
    40–70% range (D10); no "primarily", "disruptions" or "spectrum".
  - dyslexia-spectrum.html (Lorenzo, December 10, 2026): drop the
    mild/moderate/severe levels and the four profile types. Turn the profile
    cards into "common signs" without suggesting a person fits one type, and
    frame the page around the continuum: people with more and less severe
    word-reading problems "differ by degree" (D2, D62). Signs lists from
    D53–D61 at each source's strength and age group; drop the items the
    batch 5 Gaps list as unsupported.
  - All dyslexia pages: never present b/d confusion (or any letter
    confusion) as reading backwards (D55; Lorenzo, December 10, 2026).
  - dyslexia.html myth cards (Lorenzo, December 10, 2026):
    - Card 1 (vision): use the 2026 meta-analysis wording (D66): no
      significant difference in visual acuity (sharpness of vision, defined
      in [83]) or refractive error; consistent binocular and oculomotor
      differences, not shown to cause dyslexia. The fact-check found no
      source for plain-language glosses of "refractive error" ("need for
      glasses"), "binocular" or "oculomotor", and the abstract doesn't say
      the eye movements were measured during reading: find a source for the
      glosses before the page uses them. Don't use Understood's "no more likely to have eye and vision
      problems" (D63) or HealthyChildren's "reverses or inverts" line. Don't
      cite S1/[2] until the Shared facts step finds a current source.
      Shared facts batch S1 (Lorenzo, December 11, 2026): rely on D63
      (vision problems don't cause dyslexia) plus S1 (AAPOS [96]); don't
      use the AAO's copy of the retired 2009 statement. Don't use the words
      "binocular" and "oculomotor"; say "how the two eyes work together"
      (S9) and "how the eyes move" (S8), and describe D66's eye findings
      only in these general terms. Don't say people with dyslexia have no
      eye differences (S1 is about eye disease in learning disabilities;
      D66 found differences in how the eyes work together and move). Say
      there is no scientific evidence that vision training improves school
      performance (S1's wording and hedge; it doesn't name reading), not
      that eye exercises are useless (MedlinePlus [98] lists eye muscle
      exercises as a treatment for eye movement disorders). Explain
      "refractive error" with S6.
    - Card 2 (intelligence): intelligence "bears little relationship" to
      dyslexia (D67); dyslexia occurs in people with "high, average and low
      intelligence" (D3's wording, not "all IQ levels"); drop "has no
      connection" and the "highly
      successful people" line. The IDA's "intriguing but scant" point on a
      talent link may be used, credited to the IDA (D68).
    - Card 4 (more than reading): each area at its source's strength
      (D54, D69, D70).
    - Card 5 (lifelong): keep "lifelong" with D8; don't promise academic or
      professional success. For early help, use D16 (IDA 2025), not D72
      (IDA 2007), under the newer-version rule.
  - dyscalculia.html:37 and anywhere dyscalculia's prevalence appears
    (Lorenzo, December 10, 2026): give dyscalculia's prevalence range on
    its own (C2), with a note that estimates vary by definition. Don't
    compare it with dyslexia ("as common as dyslexia", C12). Don't say
    "worldwide".
  - dyscalculia-symptoms.html (Lorenzo, December 10, 2026): (1) replace
    the "What dyscalculia affects" chain with a plain list of supported
    skills (C1, C8, C28, C35), with no chain or sequence of steps;
    (2) remove the "visual processing" item ("the ability of your eyes to
    take in the whole equation"); (3) reorganize the signs by Understood's
    stages: preschool, grade school, middle school, high school, adults
    (C29–C33); (4) drop signs the batch 5 Gaps list as unsupported, unless
    batch 6 finds sources for them.
    Credit C35's "research shows" part to Understood on the page; the
    research behind it wasn't read (Lorenzo, December 11, 2026).
  - dyscalculia.html myth cards (Lorenzo, December 11, 2026):
    - Card 1 (math anxiety): C5 at its strength (one study; the problems
      "largely dissociate"), with C27.
    - Card 2 (can learn math): Understood's framing (C38: doesn't mean
      someone "can't ever learn", and it "doesn't just go away");
      accommodation examples from C38/C39. Specialist help showed
      benefits in studies (C40), without the effect size.
    - Card 3 (trying hard): only "not caused by laziness" (C36). Drop
      "trying as hard as they can" and "differences they can't control".
    - Card 4 (dyslexia with numbers): keep the comparison. Describe
      dyslexia with D1 (word reading and spelling) and dyscalculia with
      the C facts; use Ansari's "big differences" point (C41); say they
      often occur together, without an odds ratio. Drop the
      phonological-processing line. Don't present dyscalculia as an
      isolated math-only problem (C35, C41).
    - Card 5 (low IQ): only "not caused by low intelligence" (C36). No
      "no link", no IQ number, no arts or creativity line.
    - Wherever dyslexia and dyscalculia co-occurrence is given: S3,
      "about 30–40% of people with dyscalculia" also have a reading and/or
      spelling disorder, credited to "a 2019 summary of the German clinical
      guideline" ([21]). No "varies by definition" note; don't use 17–60%,
      "2 in 3" or 6% (Lorenzo, December 12, 2026).
  - dyscalculia.html causes section (Lorenzo, December 11, 2026): rewrite
    from C10–C18, dropping the batch 3 Gaps items ("spectrum",
    "primarily", the genetic mechanism, "systems for understanding
    numbers"). Keep each source's hedges.
  - dyscalculia.html diagnosis section (Lorenzo, December 11, 2026):
    rewrite from C19–C26. Replace "the two main criteria" with what C24
    supports, without counting criteria unless the source does. Drop
    "often the first to notice" unless rewritten to C20's wording.
  - dyscalculia-eval.html (Lorenzo, December 11, 2026): describe a general
    evaluation from C19–C26, like the dyslexia eval page. Drop "intake
    interview", "explains the cause" and "recommends supports".
