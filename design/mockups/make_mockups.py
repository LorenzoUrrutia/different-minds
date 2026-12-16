"""Build the adhd.html design-direction mockups from one shared content block.

Content is copied from adhd.html (December 16, 2026). Only two kinds of
wording change: "Click here to learn more →" becomes link text naming the
destination, and the "Learning Disability" label is dropped (CLAUDE.md:
never call ADHD a learning disability). Facts and citations are unchanged.
"""
import sys, pathlib

OUT = pathlib.Path(sys.argv[1])
R = "../../"  # mockups live in design/mockups/, real pages at the repo root

TOPICS = [
    ("adhd.html", "ADHD", "adhd"),
    ("dyslexia.html", "Dyslexia", "dyslexia"),
    ("dyscalculia.html", "Dyscalculia", "dyscalculia"),
    ("dysgraphia.html", "Dysgraphia", "dysgraphia"),
    ("speech-language.html", "Speech and language", "speech-language"),
    ("processing-speed.html", "Processing speed", "processing-speed"),
]

SECTIONS = [("what-is", "What is ADHD?"), ("types", "Types of ADHD"),
            ("causes", "Causes of ADHD"), ("diagnosis", "Diagnosis of ADHD"),
            ("quiz", "Myth or fact"), ("sources", "Sources")]

NAV = f"""<header class="site-head">
  <nav class="topnav" aria-label="Main">
    <a href="{R}index.html">About</a>
    <a href="{R}adhd.html" aria-current="page">ADHD</a>
    <a href="{R}dyslexia.html">Dyslexia</a>
    <a href="{R}dyscalculia.html">Dyscalculia</a>
    <a href="{R}other-learning-differences.html">Other differences</a>
    <a href="{R}simulations.html">Simulations</a>
    <a href="{R}real-voices.html">Real Voices</a>
  </nav>
</header>"""

TOPIC_NAV = "<nav class=\"topic-nav\" aria-label=\"Learning differences\">\n  <ul>\n" + "".join(
    f'    <li class="t-{key}"><a href="{R}{href}"{" aria-current=\"page\"" if key == "adhd" else ""}>{name}</a></li>\n'
    for href, name, key in TOPICS) + "  </ul>\n</nav>"

ON_THIS_PAGE = "<nav class=\"on-page\" aria-labelledby=\"on-page-h\">\n  <h2 id=\"on-page-h\">On this page</h2>\n  <ul>\n" + "".join(
    f'    <li><a href="#{i}">{t}</a></li>\n' for i, t in SECTIONS) + "  </ul>\n</nav>"

TITLE = """<h1>ADHD</h1>
<p class="lede">Attention Deficit Hyperactivity Disorder: a neurodevelopmental condition affecting focus, impulse control, and daily functioning.</p>"""

TYPES = [
    ("adhd-inattentive.html", "Inattentive type", "Symptoms are mainly related to inattention, such as difficulty focusing, staying on task, and being organized."),
    ("adhd-hyperactive-impulsive.html", "Hyperactive-impulsive type", "Symptoms are mainly related to hyperactivity and impulsivity, such as fidgeting, excessive talking, or interrupting others."),
    ("adhd-combined.html", "Combined type", "The most common type, combining symptoms of both inattention and hyperactivity-impulsivity."),
]

def types_block():
    return '<ul class="types">\n' + "".join(
        f'  <li><h3><a href="{R}{h}">{n}</a></h3><p>{d}</p></li>\n' for h, n, d in TYPES) + "</ul>"

BODY = f"""
<section id="what-is" aria-labelledby="what-is-h">
  <h2 id="what-is-h">What is ADHD?</h2>
  <p>ADHD stands for Attention Deficit Hyperactivity Disorder. It is a neurodevelopmental condition. In 2022, about 1 in 9 US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. <a class="cite" href="#source-5" aria-label="Source 5">[5]</a> It impacts how the brain functions, particularly in areas related to attention, impulse control, and hyperactivity.</p>
  <p>People with ADHD have trouble with a group of key skills known as <strong>executive function</strong>. That creates challenges in many areas of life, from school to work to everyday living.</p>
  <p class="more"><a href="{R}executive-function.html">Read about executive function</a></p>
</section>

<section id="types" aria-labelledby="types-h">
  <h2 id="types-h">Types of ADHD</h2>
  {types_block()}
</section>

<section id="causes" aria-labelledby="causes-h">
  <h2 id="causes-h">Causes of ADHD</h2>
  <p>ADHD's exact cause is not fully understood, but strong evidence shows it is primarily influenced by genetic and neurodevelopmental factors.</p>
  <dl class="causes">
    <dt>Genetics</dt>
    <dd>ADHD is highly heritable and often runs in families. Many genes each contribute small effects to how attention and impulse control develop.</dd>
    <dt>Brain development and chemistry</dt>
    <dd>Differences in brain networks involved in attention and self-regulation, along with neurotransmitters like dopamine and norepinephrine, affect focus, motivation, and impulse control.</dd>
    <dt>Early-life risk factors</dt>
    <dd>Factors such as premature birth, low birth weight, or prenatal exposure to substances like lead can increase risk, but they do not cause ADHD on their own.</dd>
  </dl>
</section>

<section id="diagnosis" aria-labelledby="diagnosis-h">
  <h2 id="diagnosis-h">Diagnosis of ADHD</h2>
  <p>ADHD is diagnosed by a trained healthcare professional, such as a pediatrician, psychologist, or psychiatrist. There is no single test for ADHD; diagnosis is based on patterns of behavior over time.</p>
  <p>Clinicians gather information from multiple sources, including interviews with the individual and caregivers, teacher reports or school records, and a review of medical, developmental, and educational history.</p>
  <p>If screening suggests possible ADHD, a comprehensive evaluation is needed to confirm the diagnosis and guide support.</p>
  <p class="more"><a href="{R}adhd-eval.html">Read about the evaluation process</a></p>
</section>

<section id="quiz" aria-labelledby="quiz-h">
  <h2 id="quiz-h">Myth or fact</h2>
  <div class="myth">
    <p class="myth-count">Statement 1 of 5</p>
    <p class="myth-statement">ADHD is overdiagnosed</p>
    <div class="myth-choices" role="group" aria-label="Your answer">
      <button type="button">Myth</button>
      <button type="button">Fact</button>
      <button type="button">It's complicated</button>
    </div>
    <p class="mock-note">In this mockup the buttons don't do anything.</p>
  </div>
</section>

<section id="sources" aria-labelledby="sources-h">
  <h2 id="sources-h">Sources</h2>
  <ul class="sources">
    <li id="source-5">[5] Danielson et al. (CDC), <a href="https://stacks.cdc.gov/view/cdc/160350">ADHD Prevalence Among U.S. Children and Adolescents in 2022</a>, J Clin Child Adolesc Psychol, 2024.</li>
    <li id="source-7">[7] <a href="https://apsard.org/cdc-releases-new-adhd-prevalence-paper/">APSARD summary of the CDC 2022 data</a>.</li>
    <li id="source-11">[11] Kazda et al., <a href="https://ses.library.usyd.edu.au/handle/2123/24983">Overdiagnosis of ADHD in Children and Adolescents</a>, JAMA Network Open 4(4), 2021.</li>
    <li id="source-11b">[11b] <a href="https://www1.racgp.org.au/newsgp/clinical/research-finds-adhd-is-overdiagnosed-but-experts-r">Expert responses to Kazda et al.</a>, newsGP (RACGP).</li>
  </ul>
</section>
"""

def page(title, css, body_class, banner, inner):
    return f"""<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width,initial-scale=1">
  <title>{title}</title>
  <link rel="stylesheet" href="{css}">
</head>
<body class="{body_class}">
<p class="mock-banner">{banner} Design mockup only, not part of the site. Text copied from adhd.html; not yet rewritten or re-checked.</p>
{inner}
</body>
</html>
"""

# Direction A: one reading column. Same layout in Georgia and in a system sans-serif.
a_inner = f"""{NAV}
<main class="column">
  <div class="title">{TITLE}</div>
  {ON_THIS_PAGE}
  {BODY}
</main>"""
for font, label in (("georgia", "Georgia"), ("sans", "system sans-serif")):
    (OUT / f"a-reading-column-{font}.html").write_text(page(
        f"Mockup A ({label}): ADHD", "a-reading-column.css", f"font-{font}",
        f"Direction A, reading column, in {label}.", a_inner))

# Direction B: keep your place. Sticky contents list beside the text.
b_inner = f"""{NAV}
<div class="layout">
  <aside class="side">{ON_THIS_PAGE}</aside>
  <main>
    <div class="title">{TITLE}</div>
    {BODY}
  </main>
</div>"""
(OUT / "b-keep-your-place.html").write_text(page(
    "Mockup B: ADHD", "b-keep-your-place.css", "", "Direction B, keep your place.", b_inner))

# Direction C: topic color as wayfinding.
c_inner = f"""{NAV}
{TOPIC_NAV}
<div class="hero"><div class="hero-inner">{TITLE}</div></div>
<main class="column">
  {BODY}
</main>"""
(OUT / "c-topic-colors.html").write_text(page(
    "Mockup C: ADHD", "c-topic-colors.css", "", "Direction C, topic colors as signposts.", c_inner))
print("written to", OUT)
