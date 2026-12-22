"""Build the final design mockups (December 22, 2026).

Usage: python3 design/mockups/make_final.py design/mockups

Writes final-home.html, final-adhd.html and final-color-check.html.
Facts come from docs/facts.md; [n] matches the source numbers there.
"""
import math, sys, pathlib

OUT = pathlib.Path(sys.argv[1])
R = "../../"

# ------------------------------------------------------------- line illustrations
F = 'style="fill:var(--spot-fill)"'
CC = 'fill="currentColor"'
def S(w):
    return f'fill="none" stroke="currentColor" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"'

def blobs(y, spans, h=5):
    return "".join(f'<rect x="{a}" y="{y}" width="{b-a}" height="{h}" rx="2.5" {CC}/>' for a, b in spans)

SPOTS = {
 "adhd": f'<rect x="4" y="33" width="72" height="16" rx="3" {F}/>'
         + blobs(16, [(8, 30), (35, 70)]) + blobs(38, [(8, 24), (29, 62)]) + blobs(60, [(8, 44), (49, 64)]),
 "dyslexia": blobs(18, [(6, 26), (31, 74)]) + blobs(40, [(6, 30), (36, 52), (57, 74)])
         + f'<path d="M7 56 q7 9 14 0 M23 56 q4 6 7 0" {S(2.5)}/><path d="M37 56 q7 9 14 0" {S(2.5)}/><path d="M58 56 q8 9 16 0" {S(2.5)}/>'
         + f'<rect x="6" y="66" width="40" height="7" rx="3.5" {F}/>',
 "dyscalculia": f'<rect x="4" y="20" width="72" height="34" rx="3" {F}/>'
         + f'<path d="M4 37 H76 M18.4 20 V54 M32.8 20 V54 M47.2 20 V54 M61.6 20 V54" {S(1.5)}/>'
         + f'<rect x="4" y="20" width="72" height="34" rx="3" {S(2.5)}/>'
         + "".join(f'<circle cx="{11.2 + 14.4*i}" cy="{28.5 if r == 0 else 45.5}" r="5" {CC}/>' for r, n in ((0, 5), (1, 2)) for i in range(n))
         + f'<path d="M6 66 H74" {S(2)}/>' + "".join(f'<path d="M{x} 62 V70" {S(1.5)}/>' for x in range(6, 76, 17)),
 "dysgraphia": f'<path d="M2 26 H78 M2 50 H78" {S(1)} opacity="0.55"/><rect x="2" y="56" width="76" height="14" rx="3" {F}/>'
         + f'<path d="M6 48 c6 -24 16 -24 13 -6 c-2 14 9 14 13 -2 c4 -16 13 -11 12 1 c-1 12 10 12 15 -5 c3 -10 9 -8 11 2" {S(3.5)}/>'
         + f'<path d="M8 63 H44" {S(2)}/>',
 "speech-language": f'<path d="M6 14 H46 Q54 14 54 22 V40 Q54 48 46 48 H24 L14 58 L16 48 H14 Q6 48 6 40 V22 Q6 14 14 14 Z" {F}/>'
         + blobs(24, [(13, 40)], 4) + blobs(34, [(13, 30)], 4)
         + f'<path d="M60 24 q6 8 0 16" {S(2)}/><path d="M66 18 q10 14 0 28" {S(3)}/><path d="M72 12 q13 20 0 40" {S(4)}/>',
 "processing-speed": f'<path d="M8 66 C 20 20, 50 70, 72 18" {S(1.2)} stroke-dasharray="2 5" opacity="0.7"/>'
         + "".join(f'<circle cx="{x}" cy="{y}" r="{r}" {CC}/>' for x, y, r in ((8, 66, 2.5), (20, 46, 3.5), (36, 44, 4.5), (52, 46, 5.5)))
         + f'<circle cx="70" cy="22" r="9" {F}/><circle cx="70" cy="22" r="4" {CC}/>',
}

# ------------------------------------------------------------- ADHD types and causes
def box(x, y, w, h, extra="", r=3):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" {extra}/>'
FILLED = F + ' stroke="currentColor" stroke-width="2.5" stroke-linejoin="round"'
DASH = 'stroke-dasharray="2 5"'

def helix():
    y = lambda x, sign: 40 + sign * 20 * math.sin(2 * math.pi * (x - 8) / 64)
    strand = lambda sign: "M" + " L".join(f"{x} {y(x, sign):.1f}" for x in range(4, 77, 2))
    rungs = "".join(f"M{x} {y(x, 1):.1f} L{x} {y(x, -1):.1f} " for x in (16, 24, 32, 48, 56, 64))
    dots = "".join(f'<circle cx="{x}" cy="{y(x, sign):.1f}" r="4.5" {CC}/>'
                   for x, sign in ((16, 1), (24, -1), (32, 1), (48, -1), (56, 1), (64, -1)))
    return (f'<rect x="4" y="30" width="72" height="20" rx="3" {F}/><path d="{rungs}" {S(1.5)}/>'
            f'<path d="{strand(1)}" {S(2.5)}/><path d="{strand(-1)}" {S(2.5)}/>{dots}')

SPOTS.update({
 # a list with the last task not finished
 "inattentive": box(4, 53, 72, 20, F)
     + "".join(box(8, y - 7, 14, 14, S(2.5)) for y in (16, 39, 63))
     + f'<path d="M11 16 l3 4 l6 -8 M11 39 l3 4 l6 -8" {S(2.5)}/>'
     + blobs(14, [(30, 72)]) + blobs(37, [(30, 66)]) + blobs(61, [(30, 44)])
     + "".join(f'<circle cx="{x}" cy="63.5" r="{r}" {CC}/>' for x, r in ((51, 2.5), (59, 2), (66, 1.5))),
 # a second speech bubble that starts on top of the first
 "hyperactive": f'<path d="M8 6 H46 Q52 6 52 12 V32 Q52 38 46 38 H22 L12 47 L14 38 H8 Q2 38 2 32 V12 Q2 6 8 6 Z" {S(2.5)}/>'
     + blobs(14, [(10, 42)]) + blobs(24, [(10, 26)])
     + f'<path d="M34 25 H72 Q78 25 78 31 V60 Q78 66 72 66 H68 L70 76 L58 66 H34 Q28 66 28 60 V31 Q28 25 34 25 Z" {FILLED}/>'
     + blobs(33, [(36, 70)]) + blobs(43, [(36, 66)]) + blobs(53, [(36, 56)]),
 # half a checklist and half a pair of bubbles, the same size
 "combined": box(2, 45, 36, 19, F)
     + box(5, 19, 13, 13, S(2.5)) + box(5, 48, 13, 13, S(2.5))
     + f'<path d="M8 25.5 l2.5 3 l5 -6.5" {S(2.5)}/>' + blobs(23, [(23, 36)]) + blobs(52, [(23, 30)])
     + box(42, 17, 26, 20, S(2.5), 4)
     + f'<path d="M54 30 H74 Q78 30 78 34 V54 Q78 58 74 58 H73 L75 66 L65 58 H54 Q50 58 50 54 V34 Q50 30 54 30 Z" {FILLED}/>'
     + blobs(37, [(55, 73)], 4) + blobs(46, [(55, 67)], 4),
 # many small marks along a strand of DNA
 "genes": helix(),
 # two matching winding paths; the marker on the top one is further along
 "development": "".join(
       f'<path d="M7 {y} C17 {y-16} 29 {y-16} 40 {y} S63 {y+16} 73 {y}" fill="none" stroke-width="11" stroke-linecap="round" style="stroke:var(--spot-fill)"/>'
       f'<path d="M7 {y} C17 {y-16} 29 {y-16} 40 {y} S63 {y+16} 73 {y}" {S(2.5)}/>' for y in (20, 60))
     + f'<circle cx="57.6" cy="32" r="7.5" {CC}/><circle cx="22.4" cy="48" r="7.5" {CC}/>',
 # four different things, joined by dashed lines to a dashed box
 "risks": "".join(f'<path d="M22 {y} L54 40" {S(1.5)} {DASH}/>' for y in (10, 30, 50, 70))
     + box(6, 4, 12, 12, CC, 2) + f'<path d="M12 23 L19 36 H5 Z" {CC}/><path d="M12 42 L20 50 L12 58 L4 50 Z" {CC}/>'
     + f'<path d="M8 63 H16 L20 70 L16 77 H8 L4 70 Z" {CC}/>' + box(54, 29, 22, 22, FILLED + " " + DASH, 4),
})

def spot(key):
    return f'<svg class="spot" viewBox="0 0 80 80" aria-hidden="true" focusable="false">{SPOTS[key]}</svg>'

# ADHD hero strip: lines of text with a highlighter that lands on different words.
def word_line(y, spans, op):
    return "".join(f'<rect x="{a}" y="{y}" width="{b-a}" height="9" rx="4.5" style="fill:var(--topic-on)" opacity="{op}"/>' for a, b in spans)

ADHD_STRIP = ('<svg class="hero-strip" viewBox="0 0 1100 120" aria-hidden="true" focusable="false">'
  + "".join(f'<rect x="{x-6}" y="{y-8}" width="{w+12}" height="30" rx="3" fill="#ffffff" opacity="0.6"/>' for x, y, w in ((150, 26, 120), (600, 26, 90), (380, 78, 140), (930, 78, 110)))
  + word_line(30, [(0, 70), (84, 136), (150, 270), (284, 340), (354, 460), (474, 586), (600, 690), (704, 800), (814, 900), (914, 1100)], "0.85")
  + word_line(82, [(0, 110), (124, 210), (224, 366), (380, 520), (534, 600), (614, 740), (754, 916), (930, 1040)], "0.6")
  + "</svg>")

# ------------------------------------------------------------- shared chrome
NAV = [("index.html", "About"), ("adhd.html", "ADHD"), ("dyslexia.html", "Dyslexia"), ("dyscalculia.html", "Dyscalculia"),
       ("other-learning-differences.html", "Other differences"), ("simulations.html", "Simulations"), ("real-voices.html", "Real Voices")]

NAV_JS = """<script>
// On phones the links sit behind a Menu button. Without JavaScript they just show.
(function () {
  var nav = document.querySelector('.topnav'), btn = nav.querySelector('.menu-btn'), list = nav.querySelector('.nav-links');
  function set(open) { btn.setAttribute('aria-expanded', open); list.classList.toggle('is-open', open); }
  nav.classList.add('has-menu'); btn.hidden = false;
  btn.addEventListener('click', function () { set(btn.getAttribute('aria-expanded') !== 'true'); });
  nav.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { set(false); btn.focus(); }
  });
})();
</script>"""

def nav(current):
    links = "".join(f'<a href="{R}{h}"{" aria-current=\"page\"" if h == current else ""}>{t}</a>' for h, t in NAV)
    return (f'<header class="site-head"><nav class="topnav" aria-label="Main"><a class="brand" href="{R}index.html">Different Minds</a>'
            f'<button type="button" class="btn btn--soft menu-btn" aria-expanded="false" aria-controls="menu" hidden>Menu</button>'
            f'<div class="nav-links" id="menu">{links}</div></nav></header>')

FOOTER_GROUPS = [
    ("Learning differences", [
        ("ADHD", [("adhd.html", "ADHD overview"), ("adhd-inattentive.html", "Predominantly inattentive type"),
                  ("adhd-hyperactive-impulsive.html", "Predominantly hyperactive-impulsive type"),
                  ("adhd-combined.html", "Combined type"), ("adhd-eval.html", "ADHD evaluation")]),
        ("Dyslexia", [("dyslexia.html", "Dyslexia overview"), ("dyslexia-spectrum.html", "Dyslexia: signs and symptoms"),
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
    ("About the site", [("", [("index.html", "About this project"), ("real-voices.html", "Real Voices")])]),
]

def footer():
    cols = ""
    for title, subs in FOOTER_GROUPS:
        body = "".join((f"<h3>{s}</h3>" if s else "") + "<ul>" + "".join(f'<li><a href="{R}{h}">{t}</a></li>' for h, t in links) + "</ul>" for s, links in subs)
        cols += f"<div><h2>{title}</h2>{body}</div>"
    return (f'<footer class="site-foot"><div class="wrap"><nav aria-label="Every page on this site" class="foot-grid">{cols}</nav>'
            '<p class="foot-note">Different Minds is a student capstone project. Simulations are approximations, not a diagnosis or the real experience.</p></div></footer>')

def page(title, banner, body, script="", chrome=True, current=""):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="final.css">
</head>
<body>
<a class="skip" href="#main">Skip to main content</a>
<aside class="mock-banner" aria-label="About this mockup">{banner}</aside>
{nav(current) if chrome else ""}
{body}
{footer() if chrome else ""}
{NAV_JS if chrome else ""}
{script}
</body>
</html>
"""

def cite(*nums):
    return " ".join(f'<a class="cite" href="#source-{n}">[{n}]</a>' for n in nums)

def reads(sources):
    return "".join(f'<li class="read" id="source-{n}"><p class="who"><span class="num">[{n}]</span> {who}</p><p><a href="{u}">{t}</a></p></li>' for n, who, u, t in sources)

# ------------------------------------------------------------- topics and tiles
TILES = [
    ("adhd", "adhd.html", "ADHD", "Learn what ADHD is, what its three types are, and how it affects daily life."),
    ("dyslexia", "dyslexia.html", "Dyslexia", "Learn what dyslexia is, what signs to look for in children and adults, and how it is diagnosed."),
    ("dyscalculia", "dyscalculia.html", "Dyscalculia", "Learn what dyscalculia is, what signs to look for at different ages, and how it is diagnosed."),
    ("dysgraphia", "dysgraphia.html", "Dysgraphia", "Learn what dysgraphia is, how to spot it, and what helps in class and at home."),
    ("speech-language", "speech-language.html", "Speech and language disorders", "Learn the difference between speech and language, and what developmental language disorder looks like in school."),
    ("processing-speed", "processing-speed.html", "Slow processing speed", "Learn what slow processing speed is, how it shows up, and what helps."),
]

def tile(k, h, n, d):
    return f'<li class="tile" data-topic="{k}">{spot(k)}<h3><a href="{R}{h}">{n}</a></h3><p>{d}</p></li>'

# ------------------------------------------------------------- home
HOME_SOURCES = [
    ("111", "National Center for Education Statistics, 2023", "https://nces.ed.gov/programs/digest/d23/tables/dt23_204.30.asp",
     "Digest of Education Statistics, Table 204.30: children 3 to 21 served under IDEA, Part B, by type of disability"),
    ("112", "NICHD (NIH), last reviewed 2018", "https://www.nichd.nih.gov/health/topics/learning/conditioninfo", "About learning disabilities"),
]

def home():
    return f'''<main id="main">
<section class="hero--home" aria-labelledby="home-h"><div class="wrap">
<h1 id="home-h">Understanding learning differences</h1>
<p class="lede">Learn about six learning differences, and try simulations of three of them.</p>
<div class="hero-actions"><a class="btn btn--white" href="#topics">Choose a learning difference</a><a href="#sims">Try a simulation</a></div>
</div></section>

<section class="band band--navy-tint" id="topics" aria-labelledby="topics-h"><div class="wrap">
<h2 id="topics-h">Choose a learning difference</h2>
<ul class="tiles">{"".join(tile(*t) for t in TILES)}</ul>
</div></section>

<section class="band" aria-labelledby="about-h"><div class="wrap">
<h2 id="about-h">About this project</h2>
<div class="two-col">
<div><p>Different Minds is for teachers, parents and classmates who want to understand learning differences.</p>
<p>Information pages explain each one. Simulations of ADHD, dyslexia and dyscalculia give a rough idea of what focusing, reading or doing math can be like.</p></div>
<div><h3>Why this matters</h3>
<p>In the 2022–23 school year, about 2.4 million children and young people aged 3–21 in the U.S. (the 50 states and DC) were served under the federal special education law, IDEA, for a specific learning disability. {cite(111)}</p>
<p>The NICHD says it is hard to estimate how many people have learning disabilities, because there are many types and some people have more than one. {cite(112)}</p></div>
</div></div></section>

<section class="band band--navy-tint" id="sims" aria-labelledby="sims-h"><div class="wrap">
<h2 id="sims-h">Try a simulation</h2>
<p>Each simulation gives you a short task. Simulations are approximations. They give a rough idea, not the real experience of any one person.</p>
<div class="sim-feature" data-topic="adhd">
<figure><img src="img/final-sim-adhd.png" width="1920" height="1520" alt="The ADHD simulation: a long word problem with four answer choices, and two notification pop-ups reading Class website: New assignment posted, and Notification: Yearbook order deadline Friday."></figure>
<div><h3>ADHD simulation</h3>
<p>Read word problems while distractions compete for your attention. Change the intensity to see how it affects you.</p>
<a class="btn" href="{R}sim-adhd.html">Open the ADHD simulation</a></div>
</div>
<ul class="sims">
<li class="sim" data-topic="dyslexia">{spot("dyslexia")}<h3>Dyslexia simulation</h3><p>[Description pending: this simulation is being rebuilt around slow, effortful reading.]</p><a class="btn" href="{R}sim-dyslexia.html">Open the dyslexia simulation</a></li>
<li class="sim" data-topic="dyscalculia">{spot("dyscalculia")}<h3>Dyscalculia simulation</h3><p>[Description pending, written from checked facts.]</p><a class="btn" href="{R}sim-dyscalculia.html">Open the dyscalculia simulation</a></li>
</ul>
</div></section>

<section class="band" aria-labelledby="paths-h"><div class="wrap">
<h2 id="paths-h">Where to start</h2>
<ul class="paths">
<li><h3>I'm a student</h3><p>Try a simulation first, then see if you can spot the myths about ADHD.</p>
<ul><li><a href="{R}simulations.html">Try the simulations</a></li><li><a href="{R}adhd.html#quiz">ADHD myth or fact cards</a></li><li><a href="{R}real-voices.html">Real Voices</a></li></ul></li>
<li><h3>I'm a parent</h3><p>Start with the learning difference you want to understand, then read how an evaluation works.</p>
<ul><li><a href="{R}adhd-eval.html">How an ADHD evaluation works</a></li><li><a href="{R}dyslexia-eval.html">How a dyslexia evaluation works</a></li><li><a href="{R}dyscalculia-eval.html">How a dyscalculia evaluation works</a></li></ul></li>
<li><h3>I'm a teacher</h3><p>Read what each learning difference can look like at school, and try a simulation before you plan a lesson.</p>
<ul><li><a href="{R}other-learning-differences.html">Other learning differences</a></li><li><a href="{R}dysgraphia.html">Dysgraphia: what helps in class</a></li><li><a href="{R}simulations.html">All simulations</a></li></ul></li>
</ul></div></section>

<section class="band band--navy-tint" aria-labelledby="src-h"><div class="wrap">
<h2 id="src-h">Sources</h2>
<ul class="reads">{reads(HOME_SOURCES)}</ul>
</div></section>
</main>'''

# ------------------------------------------------------------- myth cards
# (answer, statement, explanation). Every card offers all three answers.
MYTHS = [
    ("complicated", "ADHD is overdiagnosed",
     f'A review of 334 studies of children and teens found evidence that ADHD is overdiagnosed. {cite(11)} Not all experts agree. One who was asked about the review said ADHD "has been underdiagnosed previously, and possibly still is." {cite("11b")}'),
    ("myth", "Kids with ADHD can't focus on anything for a long time",
     f'People with ADHD usually have trouble focusing. But if they are very interested in something, they may focus on it intensely. This is called hyperfocus. {cite(58)} ADHD makes it hard to direct your attention. {cite(60)}'),
    ("fact", "Girls can have ADHD",
     f'Boys are diagnosed about twice as often as girls. Understood says girls are more likely to be overlooked. {cite(58)} The American Academy of Pediatrics says the main reason for the gap appears to be that ADHD is more common in boys. {cite("8b")} Both say girls tend to show less hyperactivity. {cite(58, "8b")}'),
    ("myth", "People with ADHD are just lazy",
     f'ADHD isn\'t a problem of motivation or laziness. People who have it are often trying as hard as they can to pay attention. {cite(58)}'),
    ("myth", "Everyone has a little ADHD",
     f'It is normal for children to have trouble focusing sometimes, but children with ADHD don\'t just grow out of it. {cite(54)} A diagnosis also needs symptoms that have lasted at least 6 months, show up in two or more settings and get in the way of daily life. {cite(8)}'),
]
LABEL = {"myth": "Myth", "fact": "Fact", "complicated": "It's complicated"}
VERDICT = {"myth": "It's a myth.", "fact": "It's a fact.", "complicated": "It's complicated."}

def choices(label_id):
    btns = "".join(f'<button type="button" data-choice="{c}">{LABEL[c]}</button>' for c in ("myth", "fact", "complicated"))
    return f'<div class="choices" role="group" aria-labelledby="{label_id}">{btns}</div>'

def deck():
    cards = ""
    for i, (correct, st, expl) in enumerate(MYTHS):
        cards += f'''<div class="flip"{" hidden" if i else ""}><div class="flip-inner">
<div class="face front"><p class="statement" id="m{i}">{st}</p>{choices(f"m{i}")}</div>
<div class="face back" hidden><div class="result"><p class="verdict" tabindex="-1" aria-describedby="p{i} e{i}">{VERDICT[correct]}</p><div class="picked"><p id="p{i}"></p><p class="sizer" aria-hidden="true">You chose: {LABEL["complicated"]}.</p></div></div><p id="e{i}">{expl}</p><button type="button" class="again">Try this card again</button></div>
</div></div>'''
    return f'''<div class="deck"><p class="deck-count">Card 1 of {len(MYTHS)}</p><div class="stack">{cards}</div>
<div class="deck-nav"><button type="button" class="btn btn--soft" data-step="-1" aria-disabled="true">Previous card</button><button type="button" class="btn" data-step="1">Next card</button></div>
<p class="visually-hidden" role="status"></p></div>'''

DECK_JS = """<script>
// One myth card at a time. An answer turns the card over and moves focus to the
// result. Previous and Next show another card and announce it.
(function () {
  var cards = [].slice.call(document.querySelectorAll('.deck .flip'));
  var count = document.querySelector('.deck-count'), status = document.querySelector('.deck [role="status"]');
  var prev = document.querySelector('[data-step="-1"]'), next = document.querySelector('[data-step="1"]');
  var at = 0;
  function show(i) {
    cards[at].hidden = true; at = i; cards[at].hidden = false;
    count.textContent = 'Card ' + (at + 1) + ' of ' + cards.length;
    // aria-disabled keeps focus on the button at either end of the deck.
    prev.setAttribute('aria-disabled', at === 0); next.setAttribute('aria-disabled', at === cards.length - 1);
  }
  function step(by) {
    var to = at + by;
    if (to < 0 || to >= cards.length) return;
    show(to);
    var side = cards[at].querySelector('.face:not([hidden])');
    status.textContent = count.textContent + '. ' + side.querySelector('.statement, .verdict').textContent;
  }
  prev.addEventListener('click', function () { step(-1); });
  next.addEventListener('click', function () { step(1); });
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  function turn(card, toBack, then) {
    var front = card.querySelector('.front'), back = card.querySelector('.back');
    function swap() { front.hidden = toBack; back.hidden = !toBack; card.classList.remove('is-turning'); then(); }
    if (still.matches) { swap(); return; }
    card.classList.add('is-turning'); setTimeout(swap, 180);
  }
  cards.forEach(function (card) {
    var verdict = card.querySelector('.verdict'), picked = card.querySelector('.picked p');
    card.querySelectorAll('[data-choice]').forEach(function (b) {
      b.addEventListener('click', function () {
        picked.textContent = 'You chose: ' + b.textContent + '.';
        turn(card, true, function () { verdict.focus(); });
      });
    });
    card.querySelector('.again').addEventListener('click', function () {
      turn(card, false, function () { card.querySelector('[data-choice]').focus(); });
    });
  });
})();
</script>"""

# ------------------------------------------------------------- ADHD page
ADHD_SOURCES = [
    ("5", "Danielson et al. (CDC), Journal of Clinical Child &amp; Adolescent Psychology, 2024", "https://stacks.cdc.gov/view/cdc/160350", "ADHD prevalence among U.S. children and adolescents in 2022"),
    ("8", "CDC, reviewed 2026", "https://www.cdc.gov/adhd/hcp/clinical-care/index.html", "Clinical care of ADHD in children"),
    ("8b", "American Academy of Pediatrics, 2019", "https://stacks.cdc.gov/view/cdc/85858/cdc_85858_DS5.pdf", "ADHD guideline, supplemental information"),
    ("10", "Faraone &amp; Larsson, Molecular Psychiatry, 2019", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6477889", "Genetics of ADHD"),
    ("11", "Kazda et al., JAMA Network Open, 2021", "https://pmc.ncbi.nlm.nih.gov/articles/PMC8042533", "Overdiagnosis of ADHD in children and adolescents"),
    ("11b", "newsGP (RACGP), 2021", "https://www1.racgp.org.au/newsgp/clinical/research-finds-adhd-is-overdiagnosed-but-experts-r", "Research finds ADHD is overdiagnosed, but experts remain unconvinced"),
    ("49", "CDC, reviewed 2026", "https://www.cdc.gov/adhd/diagnosis/index.html", "Diagnosing ADHD"),
    ("50", "CDC, reviewed 2026", "https://www.cdc.gov/adhd/about/index.html", "ADHD in children"),
    ("51", "National Institute of Mental Health, reviewed 2026", "https://www.nimh.nih.gov/health/topics/attention-deficit-hyperactivity-disorder-adhd", "Attention-deficit/hyperactivity disorder"),
    ("54", "CDC, reviewed 2026", "https://www.cdc.gov/adhd/signs-symptoms/index.html", "Symptoms of ADHD"),
    ("55", "National Institute of Mental Health, 2024", "https://www.nimh.nih.gov/health/publications/attention-deficit-hyperactivity-disorder-what-you-need-to-know", "ADHD: what you need to know"),
    ("58", "Understood, 2019", "https://www.understood.org/en/articles/common-myths-about-adhd", "8 common myths about ADHD"),
    ("59", "Understood, 2026", "https://www.understood.org/en/articles/what-causes-adhd", "What causes ADHD"),
    ("60", "Understood, 2026", "https://www.understood.org/en/articles/adhd-hyperfocus", "Understanding ADHD and hyperfocus"),
    ("64", "Understood, 2026", "https://www.understood.org/en/articles/what-is-executive-function", "What is executive function?"),
    ("66", "Kofler et al., Journal of Abnormal Child Psychology, 2019", "https://pmc.ncbi.nlm.nih.gov/articles/PMC6204311/", "Executive functioning heterogeneity in pediatric ADHD"),
]

SECTIONS = [("what-is", "What is ADHD?"), ("types", "Types of ADHD"), ("causes", "Causes of ADHD"), ("diagnosis", "Diagnosis of ADHD"),
            ("quiz", "Myth or fact"), ("sim", "Try the simulation"), ("sources", "Read more")]

def ratio(filled, total):
    return '<span class="ratio" aria-hidden="true">' + "".join(f'<span class="sq{" on" if i < filled else ""}"></span>' for i in range(total)) + "</span>"

def adhd():
    on_page = "".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in SECTIONS)
    return f'''<main id="main" data-topic="adhd">
<section class="hero--topic" aria-labelledby="adhd-h"><div class="wrap">
<h1 id="adhd-h">ADHD</h1>
<p class="lede">ADHD stands for attention-deficit/hyperactivity disorder. It is neurodevelopmental, which means it has to do with the way the brain grows and develops. {cite(50)}</p>
<nav class="on-page" aria-labelledby="onpage-h"><h2 id="onpage-h">On this page</h2><ul>{on_page}</ul></nav>
{ADHD_STRIP}
</div></section>

<section class="band" id="what-is" aria-labelledby="what-is-h"><div class="wrap">
<h2 id="what-is-h">What is ADHD?</h2>
<div class="split"><div class="split-main">
<p>ADHD is usually first diagnosed in childhood and often lasts into adulthood. {cite(50)} It often comes with other conditions, such as learning disorders, sleep problems, anxiety or depression. {cite(51)}</p>
<p>Many people with ADHD have trouble with executive function, a set of mental skills that includes working memory, flexible thinking and self-control. We use these skills every day to learn, work and manage daily life. {cite(64, 66)}</p>
<div class="link-card"><p><a href="{R}executive-function.html">Learn about executive function</a></p></div>
</div>
<div class="dyk"><h3>Did you know?</h3><p>In 2022, about <span class="big">1 in 9</span> US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. {cite(5)}</p>{ratio(1, 9)}</div>
</div>
</div></section>

<section class="band band--topic" id="types" aria-labelledby="types-h"><div class="wrap">
<h2 id="types-h">Types of ADHD</h2>
<p>The CDC calls these three presentations, and the National Institute of Mental Health calls them types. A person's symptoms can change over time, so their type can change too. {cite(54, 55)}</p>
<ul class="types">
<li>{spot("inattentive")}<h3><a href="{R}adhd-inattentive.html">Predominantly inattentive</a></h3><p>It is hard to organize or finish a task, pay attention to details, or follow instructions or conversations. The person is easily distracted or forgets details of daily routines. {cite(54)}</p></li>
<li>{spot("hyperactive")}<h3><a href="{R}adhd-hyperactive-impulsive.html">Predominantly hyperactive-impulsive</a></h3><p>The person fidgets and talks a lot, and it is hard to sit still for long. They may interrupt others or find it hard to wait their turn. {cite(54)}</p></li>
<li>{spot("combined")}<h3><a href="{R}adhd-combined.html">Combined</a></h3><p>Symptoms of the other two types are equally present in the person. {cite(54)}</p></li>
</ul></div></section>

<section class="band" id="causes" aria-labelledby="causes-h"><div class="wrap">
<h2 id="causes-h">Causes of ADHD</h2>
<p>The causes of ADHD are unknown, but scientists have found some possible risk factors. {cite(50)}</p>
<dl class="causes">
<div><dt>{spot("genes")}Genes</dt><dd><p>ADHD is strongly genetic. Many common gene variants each have a small effect, and no common variant causes ADHD on its own. {cite(10)}</p></dd></div>
<div><dt>{spot("development")}Brain development</dt><dd><p>Brain imaging studies show that the brain develops in a similar way in children with and without ADHD, but at a different rate. With ADHD, some areas used for executive function develop later. {cite(59)}</p></dd></div>
<div><dt>{spot("risks")}Other possible risks</dt><dd><p>The CDC lists exposure to lead and other environmental risks during pregnancy or at a young age, alcohol and tobacco use during pregnancy, head injuries, and parental mental health and family environment. {cite(50)}</p></dd></div>
</dl></div></section>

<section class="band band--topic" id="diagnosis" aria-labelledby="diagnosis-h"><div class="wrap">
<h2 id="diagnosis-h">Diagnosis of ADHD</h2>
<div class="split"><div class="split-main">
<p>There is no single test for ADHD. A mental health professional, such as a psychologist or psychiatrist, or a primary care provider, such as a pediatrician, can make the diagnosis. {cite(49)}</p>
<p>Symptoms must have lasted at least 6 months, and several must have started before age 12. Several must show up in two or more settings, such as home and school. They must be more than expected for the person's age and get in the way of school, work or social life. {cite(8)}</p>
<p>For children and teens ages 4 to 18, the CDC tells clinicians to collect reports from parents, school staff and mental health workers, get information from the child, and rule out other conditions with similar symptoms. {cite(8)}</p>
<div class="link-card"><p><a href="{R}adhd-eval.html">How an ADHD evaluation works</a></p></div>
</div>
<div class="dyk"><h3>Did you know?</h3><p><span class="big">Nearly <span class="whole">one-third</span></span> of US children with current ADHD got no ADHD-specific treatment in 2022. {cite(5)}</p>{ratio(1, 3)}</div>
</div>
</div></section>

<section class="band" id="quiz" aria-labelledby="quiz-h"><div class="wrap">
<h2 id="quiz-h">Myth or fact</h2><p>Pick an answer to flip the card.</p>{deck()}
</div></section>

<section class="band band--topic" id="sim" aria-labelledby="sim-h"><div class="wrap"><div class="sim-banner">
<div><h2 id="sim-h">Try the ADHD simulation</h2>
<p>Read word problems while distractions compete for your attention. Change the intensity to see how it affects you.</p>
<p class="note">Simulations are approximations. They give a rough idea, not the real experience of any one person.</p>
<a class="btn" href="{R}sim-adhd.html">Open the ADHD simulation</a></div>
<img src="img/final-sim-adhd.png" width="1920" height="1520" alt="">
</div></div></section>

<section class="band" id="sources" aria-labelledby="sources-h"><div class="wrap">
<h2 id="sources-h">Read more</h2>
<p>The sources behind the numbers and claims on this page.</p>
<ul class="reads">{reads(ADHD_SOURCES)}</ul>
</div></section>
</main>'''

# ------------------------------------------------------------- color check sheet
COLORS = {
    "adhd": ("#E2AE22", "#6B4C00", "#F9E8B4", "dark"),
    "dyslexia": ("#6B2D5C", "#54204A", "#F1DFEA", "white"),
    "dyscalculia": ("#BF4A17", "#8A3009", "#F9DCCB", "white"),
    "dysgraphia": ("#1D6C96", "#134F70", "#D6E9F2", "white"),
    "speech-language": ("#EB949B", "#8B2C3D", "#FBDFE1", "dark"),
    "processing-speed": ("#4A7332", "#345421", "#E0EBD3", "white"),
}

def color_check():
    out = ('<main id="main"><div class="band"><div class="wrap"><h1>Final color check</h1>'
           '<p>The page hero, home tile and myth card for each topic. The buttons on these cards don\'t respond; try them on the ADHD mockup.</p></div></div>')
    for k, h, name, desc in TILES:
        strong, dark, tint, on = COLORS[k]
        swatches = "".join(f'<li><span class="sw" style="background:{c}" aria-hidden="true"></span>{label} {c}</li>'
                           for label, c in (("Strong", strong), ("Dark", dark), ("Tint", tint)))
        statement = MYTHS[0][1] if k == "adhd" else "Sample statement"
        out += f'''<section data-topic="{k}" aria-labelledby="{k}-h">
<div class="hero--topic check-hero"><div class="wrap"><h2 id="{k}-h">{name}</h2><p>{desc}</p><p><a href="{R}{h}">Open the {name if k == "adhd" else name.lower()} page</a></p></div></div>
<div class="band band--topic"><div class="wrap"><div class="check-row">
<div><ul class="tiles">{tile(k, h, name, desc)}</ul>
<p style="margin-top:var(--s3)"><a style="color:var(--topic-dark)" href="{R}{h}">Link in the dark shade on the tint</a></p>
<ul class="swatches" aria-label="{name} colors">{swatches}<li>Text on strong: {on}</li></ul></div>
<div class="deck"><p class="deck-count">Card 1 of 5</p><div class="face"><p class="statement" id="s-{k}">{statement}</p>{choices(f"s-{k}")}</div>
<div class="deck-nav"><button type="button" class="btn btn--soft" aria-disabled="true">Previous card</button><button type="button" class="btn">Next card</button></div></div>
</div></div></div></section>'''
    return out + "</main>"

B = "Design mockup, final (not a site page)."
(OUT / "final-home.html").write_text(page("Mockup: home, final", B, home(), current="index.html"))
(OUT / "final-adhd.html").write_text(page("Mockup: ADHD page, final", B, adhd(), script=DECK_JS, current="adhd.html"))
(OUT / "final-color-check.html").write_text(page("Mockup: final color check", B, color_check(), chrome=False))
print("wrote 3 files")
