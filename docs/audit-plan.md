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

## Then
- [ ] Audit dyslexia, dyscalculia, shared facts and the November 18 sections the same way.
- [ ] Build the topic-page skill and update the pages, ADHD first.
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
