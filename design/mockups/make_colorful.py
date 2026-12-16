"""Build the colorful-direction mockups: d-home.html and d-adhd.html.

Usage: python3 design/mockups/make_colorful.py design/mockups

Text comes from index.html, adhd.html and simulations.html (December 16,
2026). Changes, all reported to Lorenzo:
- index.html: Lorenzo's batch 4 decisions (docs/audit-plan.md) are applied:
  "learning differences" instead of calling ADHD a learning disability; the
  "millions" line replaced by S11 then S12; no figurative "navigate";
  simulations called approximations. The reversed-letters misconception is
  worded at D80's strength.
- adhd.html: "Learning Disability" label dropped; "Click here to learn more"
  becomes link text naming the destination; "The most common type" dropped
  from the combined type (facts.md: not used); [7] dropped (404, no longer
  cited; A5 is supported by [5]).
- The dyslexia simulation description is a placeholder: the simulation is
  being rebuilt (roadmap Phase 3).
- The student / parent / teacher paths are new copy with no facts in them.
Facts are otherwise unchanged.
"""
import sys, pathlib

OUT = pathlib.Path(sys.argv[1])
R = "../../"  # mockups live in design/mockups/, real pages at the repo root

# ---------------------------------------------------------------- illustrations
# One style: objects only (no people), flat fills, 3px ink outline with round
# joins, the topic color (--c), its tint (--t), white, and amber for light.
O = 'stroke="#2D2520" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"'
C = 'style="fill:var(--c)"'
T = 'style="fill:var(--t)"'
W = 'fill="#ffffff"'
A = 'style="fill:var(--accent-warm)"'
K = 'fill="#2D2520"'
def line(color, w=4):
    return f'fill="none" style="stroke:{color}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"'

SYMBOLS = {
 "lamp": f"""<path d="M64 52 L42 110 L110 110 L86 42 Z" {T}/>
  <rect x="10" y="102" width="46" height="10" rx="5" {C} {O}/>
  <path d="M33 102 L22 66 L44 36" fill="none" stroke="#2D2520" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="22" cy="66" r="6" {W} {O}/>
  <path d="M38 34 Q44 14 64 18 L96 40 L70 62 Z" {C} {O}/>
  <circle cx="84" cy="52" r="7" {A} {O}/>""",
 "book": f"""<path d="M8 44 V102 Q34 94 60 106 Q86 94 112 102 V44 Z" {C} {O}/>
  <path d="M14 32 Q38 24 60 36 V98 Q38 86 14 94 Z" {W} {O}/>
  <path d="M106 32 Q82 24 60 36 V98 Q82 86 106 94 Z" {W} {O}/>
  """ + "".join(f'<path d="M22 {y} Q36 {y-4} 52 {y+3}" {line("var(--c)")}/><path d="M68 {y+3} Q84 {y-4} 98 {y}" {line("var(--c)")}/>' for y in (48, 59, 70, 81)),
 "blocks": f"""<rect x="12" y="64" width="44" height="44" rx="6" {C} {O}/>
  <rect x="62" y="64" width="44" height="44" rx="6" {T} {O}/>
  <rect x="37" y="18" width="44" height="44" rx="6" {W} {O}/>
  <circle cx="59" cy="40" r="6" {K}/>
  <circle cx="26" cy="78" r="5.5" {W}/><circle cx="42" cy="94" r="5.5" {W}/>
  <circle cx="74" cy="76" r="5.5" {K}/><circle cx="84" cy="86" r="5.5" {K}/><circle cx="94" cy="96" r="5.5" {K}/>""",
 "pencil": f"""<rect x="12" y="12" width="70" height="94" rx="6" {W} {O} transform="rotate(-6 47 59)"/>
  <path d="M22 38 q6 -8 12 0 t12 0 t12 0 t10 0" {line("var(--c)")}/>
  <path d="M24 56 q6 -8 12 0 t12 0 t12 0" {line("var(--c)")}/>
  <path d="M26 74 q6 -8 12 0 t10 0" {line("var(--c)")}/>
  <g transform="rotate(-42 74 82)">
    <rect x="58" y="74" width="46" height="16" {C} {O}/>
    <rect x="104" y="74" width="12" height="16" rx="3" {T} {O}/>
    <path d="M58 74 L40 82 L58 90 Z" {W} {O}/>
    <path d="M46 79.3 L40 82 L46 84.7 Z" {K}/>
  </g>""",
 "speech": f"""<path d="M24 14 H72 Q86 14 86 28 V46 Q86 60 72 60 H40 L22 76 L27 60 H24 Q10 60 10 46 V28 Q10 14 24 14 Z" {C} {O}/>
  <path d="M24 30 H70 M24 44 H54" {line("#ffffff", 5)}/>
  <path d="M50 54 H96 Q110 54 110 68 V86 Q110 100 96 100 H93 L98 114 L80 100 H50 Q36 100 36 86 V68 Q36 54 50 54 Z" {W} {O}/>
  <circle cx="58" cy="77" r="5" {K}/><circle cx="73" cy="77" r="5" {K}/><circle cx="88" cy="77" r="5" {K}/>""",
 "stopwatch": f"""<rect x="52" y="6" width="16" height="12" rx="3" {C} {O}/>
  <rect x="56" y="17" width="8" height="8" {W} {O}/>
  <rect x="88" y="22" width="14" height="10" rx="3" transform="rotate(40 95 27)" {C} {O}/>
  <circle cx="60" cy="68" r="44" {C} {O}/>
  <circle cx="60" cy="68" r="34" {W} {O}/>
  <path d="M60 68 V34 A34 34 0 0 1 89.4 51 Z" {T}/>
  <path d="M60 39 V45 M89 68 H83 M60 97 V91 M31 68 H37" {line("#2D2520", 3)}/>
  <path d="M60 68 L86 53" {line("#2D2520", 4)}/>
  <circle cx="60" cy="68" r="4.5" {K}/>""",
 "list": f"""<rect x="18" y="10" width="84" height="100" rx="8" {W} {O}/>
  <rect x="44" y="4" width="32" height="14" rx="5" {C} {O}/>
  """ + "".join(f'<rect x="30" y="{y}" width="16" height="16" rx="3" {W} {O}/><path d="M54 {y+8} H90" {line("var(--c)", 5)}/>' for y in (30, 56, 82))
  + f'<path d="M32 38 l5 5 l10 -12 M32 64 l5 5 l10 -12" {line("#2D2520", 4)}/>',
 "backpack": f"""<path d="M44 28 Q44 10 60 10 Q76 10 76 28" fill="none" stroke="#2D2520" stroke-width="6" stroke-linecap="round"/>
  <rect x="22" y="24" width="76" height="88" rx="24" {C} {O}/>
  <path d="M24 52 H96" {line("#2D2520", 3)}/>
  <rect x="36" y="66" width="48" height="34" rx="10" {A} {O}/>
  <path d="M48 78 H72" {line("#2D2520", 3)}/>""",
 "house": f"""<rect x="24" y="54" width="72" height="56" {W} {O}/>
  <path d="M10 60 L60 16 L110 60 Z" {A} {O}/>
  <rect x="50" y="76" width="20" height="34" rx="3" {C} {O}/>
  <rect x="30" y="66" width="14" height="14" {T} {O}/><rect x="76" y="66" width="14" height="14" {T} {O}/>""",
 "board": f"""<path d="M32 108 L42 82 M88 108 L78 82" {line("#2D2520", 4)}/>
  <rect x="8" y="14" width="104" height="70" rx="6" {C} {O}/>
  <path d="M22 34 H70 M22 50 H56 M22 66 H62" {line("#ffffff", 4)}/>
  <path d="M78 50 l8 8 l16 -20" {line("var(--accent-warm)", 6)}/>
  <rect x="20" y="84" width="80" height="7" rx="3" {W} {O}/>""",
 "bulb": f"""<circle cx="60" cy="50" r="34" {A} {O}/>
  <path d="M48 58 Q60 40 72 58" {line("#2D2520", 3)}/>
  <rect x="44" y="82" width="32" height="24" rx="6" {W} {O}/>
  <path d="M46 92 H74" {line("#2D2520", 3)}/>""",
}

SPRITE = ('<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false">\n'
          + "".join(f'<symbol id="i-{k}" viewBox="0 0 120 120">{v}</symbol>\n' for k, v in SYMBOLS.items())
          + "</svg>")

def ratio(filled, total):
    """A row of squares for "about N in M": a visual for the number in the text
    (accessibility-review, dyscalculia). Hidden from screen readers; the text says it."""
    sq = "".join(f'<span class="sq{" on" if i < filled else ""}"></span>' for i in range(total))
    return f'<span class="ratio t-adhd" aria-hidden="true">{sq}</span>'

def icon(name, cls="", extra=""):
    """A decorative illustration. The text next to it always carries the meaning."""
    return f'<svg class="{cls}" viewBox="0 0 120 120" aria-hidden="true" focusable="false"{extra}><use href="#i-{name}"/></svg>'

DESK = '''<rect x="10" y="250" width="500" height="18" rx="6" fill="#ffffff" stroke="#2D2520" stroke-width="3"/>
  <rect x="40" y="268" width="16" height="64" fill="#ffffff" stroke="#2D2520" stroke-width="3"/>
  <rect x="464" y="268" width="16" height="64" fill="#ffffff" stroke="#2D2520" stroke-width="3"/>'''

def place(name, topic, x, y, size):
    return f'<g class="t-{topic}"><use href="#i-{name}" x="{x}" y="{y}" width="{size}" height="{size}"/></g>'

HOME_ART = f'''<svg class="hero-art" viewBox="0 0 520 340" aria-hidden="true" focusable="false">
  {DESK}
  {place("speech", "speech-language", 200, 6, 120)}
  {place("pencil", "dysgraphia", 360, 0, 120)}
  {place("lamp", "adhd", 14, 100, 150)}
  {place("book", "dyslexia", 150, 132, 122)}
  {place("blocks", "dyscalculia", 272, 142, 112)}
  {place("stopwatch", "processing-speed", 388, 136, 116)}
</svg>'''

ADHD_ART = f'''<svg class="hero-art" viewBox="0 0 520 340" aria-hidden="true" focusable="false">
  <g class="t-adhd">{DESK.replace('fill="#ffffff"', 'fill="#ffffff"')}</g>
  {place("lamp", "adhd", 30, 40, 220)}
  {place("list", "adhd", 270, 92, 160)}
</svg>'''

# ---------------------------------------------------------------- shared chrome
NAV_ITEMS = [("index.html", "About"), ("adhd.html", "ADHD"), ("dyslexia.html", "Dyslexia"),
             ("dyscalculia.html", "Dyscalculia"), ("other-learning-differences.html", "Other differences"),
             ("simulations.html", "Simulations"), ("real-voices.html", "Real Voices")]

def nav(current):
    links = "".join(f'<a href="{R}{h}"{" aria-current=\"page\"" if h == current else ""}>{t}</a>\n    ' for h, t in NAV_ITEMS)
    return f'<header class="site-head">\n  <nav class="topnav" aria-label="Main">\n    {links}</nav>\n</header>'

FOOTER_GROUPS = [
    ("Learning differences", [
        ("ADHD", [("adhd.html", "ADHD overview"), ("adhd-inattentive.html", "Predominantly inattentive type"),
                  ("adhd-hyperactive-impulsive.html", "Predominantly hyperactive-impulsive type"),
                  ("adhd-combined.html", "Combined type"), ("adhd-eval.html", "ADHD evaluation")]),
        ("Dyslexia", [("dyslexia.html", "Dyslexia overview"), ("dyslexia-spectrum.html", "Dyslexia spectrum and symptoms"),
                      ("dyslexia-eval.html", "Dyslexia evaluation")]),
        ("Dyscalculia", [("dyscalculia.html", "Dyscalculia overview"), ("dyscalculia-symptoms.html", "Dyscalculia symptoms"),
                         ("dyscalculia-eval.html", "Dyscalculia evaluation")]),
    ]),
    ("More learning differences", [
        ("", [("other-learning-differences.html", "Other learning differences"), ("dysgraphia.html", "Dysgraphia"),
              ("speech-language.html", "Speech and language disorders"), ("processing-speed.html", "Slow processing speed")]),
        ("Related skills", [("executive-function.html", "Executive function")]),
    ]),
    ("Simulations", [
        ("", [("simulations.html", "All simulations"), ("sim-adhd.html", "ADHD simulation"),
              ("sim-dyslexia.html", "Dyslexia simulation"), ("sim-dyscalculia.html", "Dyscalculia simulation")]),
        ("After a simulation", [("reflection-adhd.html", "ADHD reflection"), ("reflection-dyslexia.html", "Dyslexia reflection")]),
    ]),
    ("About the site", [
        ("", [("index.html", "About this project"), ("real-voices.html", "Real Voices")]),
    ]),
]

def footer():
    cols = []
    for title, subs in FOOTER_GROUPS:
        body = ""
        for sub, links in subs:
            if sub:
                body += f"<h3>{sub}</h3>"
            body += "<ul>" + "".join(f'<li><a href="{R}{h}">{t}</a></li>' for h, t in links) + "</ul>"
        cols.append(f"<div><h2>{title}</h2>{body}</div>")
    return ('<footer class="site-foot">\n  <div class="wrap">\n    <nav aria-label="Every page on this site" class="foot-grid">\n      '
            + "\n      ".join(cols) + "\n    </nav>\n"
            '    <p class="foot-note">Different Minds is a student capstone project. Simulations are approximations, not a diagnosis or the real experience.</p>\n'
            "  </div>\n</footer>")

def page(title, current, banner, body, script=""):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="d-colorful.css">
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<p class="mock-banner">{banner}</p>
{SPRITE}
{nav(current)}
{body}
{footer()}
{script}
</body>
</html>
"""

# ---------------------------------------------------------------- home
TILES = [
    ("adhd", "adhd.html", "ADHD", "lamp", "Learn what ADHD is, explore its three types, and understand how it affects attention, impulse control, and daily life."),
    ("dyslexia", "dyslexia.html", "Dyslexia", "book", "Explore the spectrum of dyslexia, its neurological roots, and the real challenges it presents for reading and language."),
    ("dyscalculia", "dyscalculia.html", "Dyscalculia", "blocks", "Discover how dyscalculia affects number sense, math reasoning, and everyday tasks that most people take for granted."),
    ("dysgraphia", "dysgraphia.html", "Dysgraphia", "pencil", "Learn what dysgraphia is, how to spot it, and what helps in class and at home."),
    ("speech-language", "speech-language.html", "Speech and language disorders", "speech", "Learn the difference between speech and language, and what developmental language disorder looks like in school."),
    ("processing-speed", "processing-speed.html", "Slow processing speed", "stopwatch", "Learn what slow processing speed is, how it shows up, and what helps."),
]

SIMS = [
    ("adhd", "sim-adhd.html", "ADHD", "lamp", "Read word problems while distractions compete for your attention. Turn distractions on or off and change the intensity to see how each one affects you."),
    ("dyslexia", "sim-dyslexia.html", "Dyslexia", "book", "[Description pending: this simulation is being rebuilt around slow, effortful decoding.]"),
    ("dyscalculia", "sim-dyscalculia.html", "Dyscalculia", "blocks", "Complete short number tasks where digits and symbols feel slightly unstable."),
]

PATHS = [
    ("backpack", "I'm a student", "Try a simulation first, then see if you can spot the myths about ADHD.",
     [("simulations.html", "Try the simulations"), ("adhd.html#quiz", "ADHD myth or fact cards"), ("real-voices.html", "Real Voices")]),
    ("house", "I'm a parent", "Start with the learning difference you want to understand, then read how an evaluation works.",
     [("adhd-eval.html", "How an ADHD evaluation works"), ("dyslexia-eval.html", "How a dyslexia evaluation works"), ("dyscalculia-eval.html", "How a dyscalculia evaluation works")]),
    ("board", "I'm a teacher", "Read what each learning difference can look like at school, and try a simulation before you plan a lesson.",
     [("other-learning-differences.html", "Other learning differences"), ("dysgraphia.html", "Dysgraphia: what helps in class"), ("simulations.html", "Try the simulations")]),
]

def tiles():
    return '<ul class="tiles">' + "".join(f"""
  <li class="tile t-{k}">
    {icon(ic, "tile-art")}
    <h3><a href="{R}{h}">{n}</a></h3>
    <p>{d}</p>
  </li>""" for k, h, n, ic, d in TILES) + "\n</ul>"

def sims():
    return '<ul class="sims">' + "".join(f"""
  <li class="sim t-{k}">
    {icon(ic)}
    <h3>{n} simulation</h3>
    <p>{d}</p>
    <a class="button" href="{R}{h}">Open the {n if n == "ADHD" else n.lower()} simulation</a>
  </li>""" for k, h, n, ic, d in SIMS) + "\n</ul>"

def paths():
    out = '<ul class="paths">'
    for ic, title, text, links in PATHS:
        out += f"""
  <li class="path t-navy">
    {icon(ic)}
    <h3>{title}</h3>
    <p>{text}</p>
    <ul>{"".join(f'<li><a href="{R}{h}">{t}</a></li>' for h, t in links)}</ul>
  </li>"""
    return out + "\n</ul>"

HOME = f"""<main id="main">
<section class="hero hero--home" aria-labelledby="home-h">
  <div class="wrap">
    <div>
      <h1 id="home-h">Understanding learning differences</h1>
      <p class="lede">An interactive guide to ADHD, dyslexia and dyscalculia, built to build empathy.</p>
      <div class="button-row">
        <a class="button button--solid" href="#topics">Choose a learning difference</a>
        <a class="button" href="#sims">Try a simulation</a>
      </div>
    </div>
    {HOME_ART}
  </div>
</section>

<section class="band" aria-labelledby="about-h">
  <div class="wrap">
    <h2 id="about-h">About this project</h2>
    <div class="two-col">
      <div>
        <p>This website builds empathy and understanding around three commonly misunderstood learning differences: ADHD, dyslexia and dyscalculia.</p>
        <p>Through information pages and interactive simulations, it gives people a rough idea of what reading, focusing or doing math can be like with a learning difference, so they come away with more awareness and compassion.</p>
      </div>
      <div>
        <h3>Why this matters</h3>
        <p>In the 2022–23 school year, about 2.4 million children and young people aged 3–21 in the U.S. (the 50 states and DC) were served under the federal special education law, IDEA, for a specific learning disability. <a class="cite" href="#source-111">[111]</a> The NICHD says it is hard to estimate how many people have learning disabilities, because there are many types and some people have more than one. <a class="cite" href="#source-112">[112]</a></p>
        <p>Misconceptions, like assuming someone with ADHD is just "not trying" or that reversed letters are the main sign of dyslexia, can lead to stigma and inadequate support.</p>
      </div>
    </div>
  </div>
</section>

<section class="band band--tint t-navy" id="topics" aria-labelledby="topics-h">
  <div class="wrap">
    <h2 id="topics-h">Choose a learning difference</h2>
    <p>Each one has its own color across the site, so you always know which page you're on.</p>
    {tiles()}
  </div>
</section>

<section class="band" id="sims" aria-labelledby="sims-h">
  <div class="wrap">
    <h2 id="sims-h">Try a simulation</h2>
    <p>Each simulation gives you a short task to try with one learning difference in mind.</p>
    {sims()}
    <p class="note">Simulations are approximations. They give a rough idea, not the real experience of any one person.</p>
  </div>
</section>

<section class="band band--tint t-navy" aria-labelledby="paths-h">
  <div class="wrap">
    <h2 id="paths-h">Where to start</h2>
    {paths()}
  </div>
</section>

<section class="band" aria-labelledby="src-h">
  <div class="wrap">
    <h2 id="src-h">Sources</h2>
    <ul class="reads">
      <li class="read" id="source-111"><p class="num">[111]</p><p class="who">National Center for Education Statistics, 2023</p><p><a href="https://nces.ed.gov/programs/digest/d23/tables/dt23_204.30.asp">Digest of Education Statistics, Table 204.30: children 3 to 21 served under IDEA, Part B, by type of disability</a></p></li>
      <li class="read" id="source-112"><p class="num">[112]</p><p class="who">NICHD (NIH), last reviewed 2018</p><p><a href="https://www.nichd.nih.gov/health/topics/learning/conditioninfo">About learning disabilities</a></p></li>
    </ul>
  </div>
</section>
</main>"""

# ---------------------------------------------------------------- ADHD
MYTHS = [
    ("complicated", "ADHD is overdiagnosed", True,
     'Both overdiagnosis and underdiagnosis happen, in different groups. A 2021 review of 334 studies found evidence that ADHD is overdiagnosed in children and teens, especially in milder cases. <a class="cite" href="#source-11">[11]</a> Other experts disagree and say ADHD is still underdiagnosed in many groups. <a class="cite" href="#source-11b">[11b]</a> And about one-third of US children with ADHD got no ADHD-specific treatment in 2022. <a class="cite" href="#source-5">[5]</a>'),
    ("myth", "Kids with ADHD can't focus on anything for a long time", False,
     "Kids with ADHD can sustain attention, especially when interested. The core issue is regulating attention consistently across tasks."),
    ("fact", "Girls can have ADHD", False,
     "Girls can have ADHD, but they are often underdiagnosed because inattentive symptoms may be less disruptive and therefore less visible."),
    ("myth", "People with ADHD are just lazy", False,
     "ADHD is a neurodevelopmental condition that affects executive functioning, not a character flaw like laziness."),
    ("myth", "Everyone has a little ADHD", False,
     "Occasional distraction is normal, but ADHD is a clinical diagnosis with persistent symptoms that significantly impact daily functioning."),
]
LABEL = {"myth": "Myth", "fact": "Fact", "complicated": "It's complicated"}
VERDICT = {"myth": "It's a myth.", "fact": "It's a fact.", "complicated": "It's complicated."}

def flips():
    out = '<ul class="flips">'
    for i, (correct, statement, three, expl) in enumerate(MYTHS, 1):
        choices = ["myth", "fact"] + (["complicated"] if three else [])
        btns = "".join(f'<button type="button" data-choice="{c}">{LABEL[c]}</button>' for c in choices)
        out += f"""
  <li class="flip t-adhd" data-correct="{correct}">
    <div class="flip-inner">
      <div class="face front">
        <p class="statement" id="m{i}">{statement}</p>
        <p class="ask">Myth or fact?</p>
        <div class="choices" role="group" aria-labelledby="m{i}">{btns}</div>
      </div>
      <div class="face back">
        <p class="verdict" tabindex="-1">{VERDICT[correct]}</p>
        <p class="picked"></p>
        <p>{expl}</p>
        <button type="button" class="again">Try this card again</button>
      </div>
    </div>
  </li>"""
    return out + "\n</ul>"

FLIP_JS = """<script>
// Flip a myth card when a choice is made; move focus to the answer so
// keyboard and screen reader users land on it. The hidden face is
// visibility: hidden, so only one face is ever read or tabbable.
document.querySelectorAll('.flip').forEach(function (card) {
  var verdict = card.querySelector('.verdict');
  var picked = card.querySelector('.picked');
  card.querySelectorAll('[data-choice]').forEach(function (b) {
    b.addEventListener('click', function () {
      picked.textContent = 'You chose: ' + b.textContent + '.';
      card.classList.add('is-flipped');
      verdict.focus();
    });
  });
  card.querySelector('.again').addEventListener('click', function () {
    card.classList.remove('is-flipped');
    card.querySelector('[data-choice]').focus();
  });
});
</script>"""

SECTIONS = [("what-is", "What is ADHD?"), ("types", "Types"), ("causes", "Causes"),
            ("diagnosis", "Diagnosis"), ("quiz", "Myth or fact"), ("sim", "Simulation"), ("sources", "Read more")]

ADHD = f"""<main id="main">
<section class="hero hero--topic t-adhd" aria-labelledby="adhd-h">
  <div class="wrap">
    <div>
      <h1 id="adhd-h">ADHD</h1>
      <p class="lede">Attention Deficit Hyperactivity Disorder: a neurodevelopmental condition affecting focus, impulse control, and daily functioning.</p>
      <nav aria-label="On this page"><ul class="chips">{"".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in SECTIONS)}</ul></nav>
    </div>
    {ADHD_ART}
  </div>
</section>

<section class="band t-adhd" id="what-is" aria-labelledby="what-is-h">
  <div class="wrap">
    <h2 id="what-is-h">What is ADHD?</h2>
    <p>ADHD stands for Attention Deficit Hyperactivity Disorder. It is a neurodevelopmental condition. It impacts how the brain functions, particularly in areas related to attention, impulse control, and hyperactivity.</p>
    <aside class="dyk" aria-labelledby="dyk1-h">
      {icon("bulb")}
      <div><h3 id="dyk1-h">Did you know?</h3>
      <p>In 2022, about 1 in 9 US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. <a class="cite" href="#source-5">[5]</a></p>
      {ratio(1, 9)}</div>
    </aside>
    <p>People with ADHD have trouble with a group of key skills known as executive function. That creates challenges in many areas of life, from school to work to everyday living.</p>
    <div class="link-card">
      {icon("list")}
      <p><a href="{R}executive-function.html">Learn about executive function</a></p>
    </div>
  </div>
</section>

<section class="band band--tint t-adhd" id="types" aria-labelledby="types-h">
  <div class="wrap">
    <h2 id="types-h">Types of ADHD</h2>
    <ul class="types">
      <li><h3><a href="{R}adhd-inattentive.html">Inattentive type</a></h3><p>Symptoms are mainly related to inattention, such as difficulty focusing, staying on task, and being organized.</p></li>
      <li><h3><a href="{R}adhd-hyperactive-impulsive.html">Hyperactive-impulsive type</a></h3><p>Symptoms are mainly related to hyperactivity and impulsivity, such as fidgeting, excessive talking, or interrupting others.</p></li>
      <li><h3><a href="{R}adhd-combined.html">Combined type</a></h3><p>Combines symptoms of both inattention and hyperactivity-impulsivity.</p></li>
    </ul>
  </div>
</section>

<section class="band t-adhd" id="causes" aria-labelledby="causes-h">
  <div class="wrap">
    <h2 id="causes-h">Causes of ADHD</h2>
    <p>ADHD's exact cause is not fully understood, but strong evidence shows it is primarily influenced by genetic and neurodevelopmental factors.</p>
    <dl class="causes">
      <div><dt>Genetics</dt><dd>ADHD is highly heritable and often runs in families. Many genes each contribute small effects to how attention and impulse control develop.</dd></div>
      <div><dt>Brain development and chemistry</dt><dd>Differences in brain networks involved in attention and self-regulation, along with neurotransmitters like dopamine and norepinephrine, affect focus, motivation, and impulse control.</dd></div>
      <div><dt>Early-life risk factors</dt><dd>Factors such as premature birth, low birth weight, or prenatal exposure to substances like lead can increase risk, but they do not cause ADHD on their own.</dd></div>
    </dl>
  </div>
</section>

<section class="band band--tint t-adhd" id="diagnosis" aria-labelledby="diagnosis-h">
  <div class="wrap">
    <h2 id="diagnosis-h">Diagnosis of ADHD</h2>
    <p>ADHD is diagnosed by a trained healthcare professional, such as a pediatrician, psychologist, or psychiatrist. There is no single test for ADHD; diagnosis is based on patterns of behavior over time.</p>
    <p>Clinicians gather information from multiple sources, including interviews with the individual and caregivers, teacher reports or school records, and a review of medical, developmental, and educational history.</p>
    <p>If screening suggests possible ADHD, a comprehensive evaluation is needed to confirm the diagnosis and guide support.</p>
    <div class="link-card">
      {icon("list")}
      <p><a href="{R}adhd-eval.html">How an ADHD evaluation works</a></p>
    </div>
    <aside class="dyk" aria-labelledby="dyk2-h">
      {icon("bulb")}
      <div><h3 id="dyk2-h">Did you know?</h3>
      <p>About one-third of US children with ADHD got no ADHD-specific treatment in 2022. <a class="cite" href="#source-5">[5]</a></p>
      {ratio(1, 3)}</div>
    </aside>
  </div>
</section>

<section class="band t-adhd" id="quiz" aria-labelledby="quiz-h">
  <div class="wrap">
    <h2 id="quiz-h">Myth or fact</h2>
    <p>Pick an answer to flip each card.</p>
    {flips()}
  </div>
</section>

<section class="band band--tint t-adhd" id="sim" aria-labelledby="sim-h">
  <div class="wrap">
    <div class="sim-banner">
      <div>
        <h2 id="sim-h">Try the ADHD simulation</h2>
        <p>Read word problems while distractions compete for your attention. Turn distractions on or off and change the intensity to see how each one affects you.</p>
        <p class="note">Simulations are approximations. They give a rough idea, not the real experience of any one person.</p>
        <a class="button button--solid" href="{R}sim-adhd.html">Open the ADHD simulation</a>
      </div>
      {icon("lamp")}
    </div>
  </div>
</section>

<section class="band t-adhd" id="sources" aria-labelledby="sources-h">
  <div class="wrap">
    <h2 id="sources-h">Read more</h2>
    <p>The sources behind the numbers and claims on this page.</p>
    <ul class="reads">
      <li class="read" id="source-5"><p class="num">[5]</p><p class="who">Danielson et al. (CDC), J Clin Child Adolesc Psychol, 2024</p><p><a href="https://stacks.cdc.gov/view/cdc/160350">ADHD prevalence among U.S. children and adolescents in 2022</a></p></li>
      <li class="read" id="source-11"><p class="num">[11]</p><p class="who">Kazda et al., JAMA Network Open 4(4), 2021</p><p><a href="https://ses.library.usyd.edu.au/handle/2123/24983">Overdiagnosis of ADHD in children and adolescents</a></p></li>
      <li class="read" id="source-11b"><p class="num">[11b]</p><p class="who">newsGP (RACGP)</p><p><a href="https://www1.racgp.org.au/newsgp/clinical/research-finds-adhd-is-overdiagnosed-but-experts-r">Expert responses to Kazda et al.</a></p></li>
    </ul>
  </div>
</section>
</main>"""

BANNER_HOME = 'Design mockup (colorful direction), not a site page. Text from index.html with Lorenzo\'s batch 4 decisions applied; the student, parent and teacher paths are new copy.'
BANNER_ADHD = 'Design mockup (colorful direction), not a site page. Text from adhd.html; see make_colorful.py for the few wording changes.'

(OUT / "d-home.html").write_text(page("Mockup: colorful home page", "index.html", BANNER_HOME, HOME))
(OUT / "d-adhd.html").write_text(page("Mockup: colorful ADHD page", "adhd.html", BANNER_ADHD, ADHD, FLIP_JS))
print("wrote d-home.html and d-adhd.html")
