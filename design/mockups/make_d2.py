"""Build the second-round mockups (December 16, 2026).

Usage: python3 design/mockups/make_d2.py design/mockups

Writes:
  d2-palettes.html     palettes A, B, C on the home hero and the six topic tiles
  d2-buttons.html      three button and card styles side by side
  d2-hero.html         the redesigned home hero: real simulation screenshot / illustration
  d2-adhd.html         ADHD page in the new look, Read more at the end (current place)
  d2-adhd-sidebar.html same page, Read more as a sidebar beside the article

Text: from round one (make_colorful.py), with unchecked phrases replaced by
[bracketed placeholders]: "spectrum", "neurological roots", "take for
granted" and "digits feel unstable" (Lorenzo, December 16, 2026).
"""
import sys, pathlib

OUT = pathlib.Path(sys.argv[1])
R = "../../"

# ------------------------------------------------------------- spot illustrations
# Marks in currentColor with varied line weight; fills in --spot-fill. No
# outlines, no badges, no people. Each one is a classroom mark, not an object
# portrait: a highlighter over text, syllable scoops, a ten-frame, a written
# line, overlapping speech shapes, a dotted trail.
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

def spot(key, cls="spot"):
    return f'<svg class="{cls}" viewBox="0 0 80 80" aria-hidden="true" focusable="false">{SPOTS[key]}</svg>'

# ------------------------------------------------------------- hero illustration
# A desk seen from above: a notebook page with a highlighted line, syllable
# scoops and a handwritten line; a ten-frame card; a pencil; a speech-shaped
# sticky note; a dotted trail. Topic colors come from the palette.
def v(t):
    return f"var(--{t})"
def ln(t):
    return f"var(--{t}-line)"

def word_line(y, spans, color="var(--ink)", op="0.8"):
    return "".join(f'<rect x="{a}" y="{y}" width="{b-a}" height="9" rx="4.5" fill="{color}" opacity="{op}"/>' for a, b in spans)

HERO_ART = f'''<svg viewBox="0 0 1100 440" aria-hidden="true" focusable="false">
  <rect width="1100" height="440" rx="10" fill="var(--main-tint)"/>
  <g transform="rotate(-3 360 230)">
    <rect x="120" y="44" width="470" height="350" rx="6" fill="#ffffff"/>
    {"".join(f'<path d="M120 {y} H590" stroke="{ln("dyslexia")}" stroke-width="1.2" opacity="0.45"/>' for y in range(104, 390, 36))}
    <path d="M182 44 V394" stroke="{ln("dysgraphia")}" stroke-width="2" opacity="0.8"/>
    <path d="M204 92 c10 -26 22 -26 20 -6 c-2 16 12 16 18 -2 c6 -18 18 -14 17 0 c-1 14 13 14 20 -6 c4 -12 12 -10 14 2 c3 12 14 10 20 -4 c5 -12 14 -8 15 4" fill="none" stroke="var(--ink)" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect x="196" y="116" width="330" height="24" rx="3" fill="{v("adhd")}" opacity="0.85"/>
    {word_line(124, [(204, 270), (282, 330), (342, 420), (432, 500)])}
    {word_line(160, [(204, 250), (262, 340), (352, 400), (412, 520)])}
    {word_line(196, [(204, 300), (312, 360), (372, 410)])}
    <path d="M206 214 q12 14 24 0 M234 214 q16 14 32 0 M270 214 q14 14 28 0" fill="none" stroke="{ln("dyslexia")}" stroke-width="2.6" stroke-linecap="round"/>
    {word_line(268, [(204, 290), (302, 380), (392, 470)], op="0.55")}
    {word_line(304, [(204, 260), (272, 350)], op="0.55")}
  </g>
  <g transform="rotate(4 790 140)">
    <rect x="650" y="62" width="280" height="140" rx="8" fill="#ffffff"/>
    <path d="M670 132 H910 M718 84 V180 M766 84 V180 M814 84 V180 M862 84 V180" stroke="var(--ink)" stroke-width="1.4" opacity="0.6"/>
    <rect x="670" y="84" width="240" height="96" rx="3" fill="none" stroke="var(--ink)" stroke-width="2.4"/>
    {"".join(f'<circle cx="{694 + 48*i}" cy="{108 if r == 0 else 156}" r="15" fill="{v("dyscalculia")}"/>' for r, n in ((0, 5), (1, 2)) for i in range(n))}
  </g>
  <g transform="rotate(-24 800 330)">
    <rect x="640" y="314" width="300" height="30" rx="3" fill="{v("dysgraphia")}"/>
    <path d="M640 324 H940 M640 334 H940" stroke="var(--ink)" stroke-width="0.8" opacity="0.25"/>
    <path d="M640 314 L596 329 L640 344 Z" fill="#ffffff"/>
    <path d="M608 325 L596 329 L608 333 Z" fill="var(--ink)"/>
    <rect x="940" y="314" width="22" height="30" fill="var(--ink)" opacity="0.7"/>
    <rect x="962" y="314" width="30" height="30" rx="6" fill="{v("speech-language")}"/>
  </g>
  <g transform="rotate(6 990 300)">
    <rect x="930" y="240" width="140" height="130" rx="4" fill="{v("speech-language")}"/>
    <path d="M952 268 H1020 Q1030 268 1030 278 V302 Q1030 312 1020 312 H984 L968 326 L970 312 H962 Q952 312 952 302 V278 Q952 268 962 268 Z" fill="#ffffff" opacity="0.9"/>
    <path d="M1038 276 q8 12 0 24" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linecap="round"/>
    <path d="M1046 268 q14 20 0 40" fill="none" stroke="var(--ink)" stroke-width="3.2" stroke-linecap="round"/>
  </g>
  <path d="M60 400 C 200 300, 520 470, 640 250" fill="none" stroke="{v("processing-speed")}" stroke-width="2" stroke-dasharray="2 10" stroke-linecap="round"/>
  {"".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="{v("processing-speed")}"/>' for x, y, r in ((60, 400, 5), (92, 380, 7), (130, 362, 9)))}
  <g transform="rotate(14 120 120)">
    <rect x="30" y="100" width="150" height="34" rx="9" fill="{v("adhd")}"/>
    <rect x="170" y="102" width="52" height="30" rx="6" fill="var(--ink)" opacity="0.85"/>
    <path d="M30 108 L12 112 L12 122 L30 126 Z" fill="var(--ink)" opacity="0.85"/>
  </g>
</svg>'''

# ADHD page header strip: one long line of text with a highlighter that keeps
# moving to a different word, as marks only.
ADHD_STRIP = f'''<svg class="hero-strip" viewBox="0 0 1100 120" aria-hidden="true" focusable="false">
  {"".join(f'<rect x="{x-6}" y="{y-8}" width="{w+12}" height="30" rx="3" fill="#ffffff" opacity="0.55"/>' for x, y, w in ((150, 26, 120), (600, 26, 90), (380, 78, 140), (930, 78, 110)))}
  {word_line(30, [(0, 70), (84, 136), (150, 270), (284, 340), (354, 460), (474, 586), (600, 690), (704, 800), (814, 900), (914, 1100)], "var(--c-on)", "0.85")}
  {word_line(82, [(0, 110), (124, 210), (224, 366), (380, 520), (534, 600), (614, 740), (754, 916), (930, 1040)], "var(--c-on)", "0.6")}
</svg>'''

# ------------------------------------------------------------- shared chrome
NAV = [("index.html", "About"), ("adhd.html", "ADHD"), ("dyslexia.html", "Dyslexia"), ("dyscalculia.html", "Dyscalculia"),
       ("other-learning-differences.html", "Other differences"), ("simulations.html", "Simulations"), ("real-voices.html", "Real Voices")]

def nav(current):
    links = "".join(f'<a href="{R}{h}"{" aria-current=\"page\"" if h == current else ""}>{t}</a>' for h, t in NAV)
    return f'<header class="site-head"><nav class="topnav" aria-label="Main"><a class="brand" href="{R}index.html">Different Minds</a>{links}</nav></header>'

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

def page(title, banner, body, pal="pal-c", script="", chrome=True, current=""):
    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{title}</title>
<link rel="stylesheet" href="d2.css">
</head>
<body class="{pal}">
<a class="skip" href="#main">Skip to main content</a>
<p class="mock-banner">{banner}</p>
{nav(current) if chrome else ""}
{body}
{footer() if chrome else ""}
{script}
</body>
</html>
"""

# ------------------------------------------------------------- home pieces
TILES = [
    ("adhd", "adhd.html", "ADHD", "Learn what ADHD is, explore its three types, and understand how it affects attention, impulse control, and daily life."),
    ("dyslexia", "dyslexia.html", "Dyslexia", "[Dyslexia page summary, written from checked facts]"),
    ("dyscalculia", "dyscalculia.html", "Dyscalculia", "[Dyscalculia page summary, written from checked facts]"),
    ("dysgraphia", "dysgraphia.html", "Dysgraphia", "Learn what dysgraphia is, how to spot it, and what helps in class and at home."),
    ("speech-language", "speech-language.html", "Speech and language disorders", "Learn the difference between speech and language, and what developmental language disorder looks like in school."),
    ("processing-speed", "processing-speed.html", "Slow processing speed", "Learn what slow processing speed is, how it shows up, and what helps."),
]

def tiles(heading_id):
    lis = "".join(f'<li class="tile tp-{k}">{spot(k)}<h3><a href="{R}{h}">{n}</a></h3><p>{d}</p></li>' for k, h, n, d in TILES)
    return f'''<section class="band band--tint" id="{heading_id}-sec" aria-labelledby="{heading_id}"><div class="wrap">
<h2 id="{heading_id}">Choose a learning difference</h2>
<p>Each one has its own color across the site, so you always know which page you're on.</p>
<ul class="tiles">{lis}</ul></div></section>'''

LEDE = "An interactive guide to ADHD, dyslexia and dyscalculia, built to build empathy."

def hero(image_html, heading_id, tiles_id="topics", tag="h1"):
    return f'''<section class="hero" aria-labelledby="{heading_id}"><div class="wrap">
<{tag} class="h1like" id="{heading_id}">Understanding learning differences</{tag}>
<p class="lede">{LEDE}</p>
<div class="hero-actions"><a class="btn btn--on-dark" href="#{tiles_id}-sec">Choose a learning difference</a><a class="textlink" href="{R}simulations.html">Try a simulation</a></div>
{image_html}
</div></section>'''

ILLUSTRATION = f'<figure class="hero-image">{HERO_ART}</figure>'
SCREENSHOT = ('<figure class="hero-image"><div class="shot"><img src="img/sim-adhd-strong.png" width="1280" height="800" '
              'alt="The ADHD simulation: a long word problem about a farmer named Birk, four answer choices, and two notification pop-ups in the top corner reading Calendar: Science test tomorrow, and Google Classroom: New assignment posted."></div>'
              '<figcaption>The ADHD simulation at strong intensity. Simulations are approximations.</figcaption></figure>')

# ------------------------------------------------------------- 1. palettes
PALETTES = [
    ("pal-a", "A. One main color, topic colors as small accents",
     "Deep blue-slate runs the site. Each topic shows up only as a short rule and its drawing; the tiles stay white.",
     [("Main", "#1E4A5F"), ("ADHD", "#A65E12"), ("Dyslexia", "#5A4FA0"), ("Dyscalculia", "#2C7564"), ("Dysgraphia", "#3A68A8"), ("Speech and language", "#A8455A"), ("Processing speed", "#5F7424")]),
    ("pal-b", "B. One main color with softer, natural topic colors",
     "Navy runs the site. Topics are soft natural fills (marigold, heather, clay, sky, rosehip, moss) with a deep shade of the same color for headings and drawings.",
     [("Main", "#2A3B57"), ("ADHD", "#F1DFA8"), ("Dyslexia", "#DED5EE"), ("Dyscalculia", "#EFCDB8"), ("Dysgraphia", "#D2E2EF"), ("Speech and language", "#F1D0D6"), ("Processing speed", "#D7E3C1")]),
    ("pal-c", "C. Classroom palette",
     "Chalkboard green runs the site. Topics take the colors of things on a school desk: pencil yellow, notebook blue, wooden ruler, red pen, eraser pink, globe teal. Light ones carry dark text.",
     [("Main: chalkboard", "#2E4A3E"), ("ADHD: pencil", "#F2C230"), ("Dyslexia: notebook", "#2F5E95"), ("Dyscalculia: ruler", "#C99054"), ("Dysgraphia: red pen", "#B4372D"), ("Speech and language: eraser", "#EAA5AB"), ("Processing speed: globe", "#2B716D")]),
]

def palettes():
    out = '<main id="main"><div class="sheet-label"><h1>Three palettes</h1><p>Each palette on the home hero and the six topic tiles. Every color pair passes WCAG AA; none is a Tailwind default.</p></div>'
    for i, (cls, title, why, sw) in enumerate(PALETTES):
        swl = "".join(f'<li><span class="sw" style="background:{c}"></span>{n} {c}</li>' for n, c in sw)
        out += f'''<div class="{cls}">
<div class="sheet-label"><h2>{title}</h2><p>{why}</p><ul class="swatches" aria-label="Colors in palette {cls[-1].upper()}">{swl}</ul></div>
{hero(ILLUSTRATION, f"h-{cls}", f"tiles-{cls}", "h2")}
{tiles(f"tiles-{cls}")}
</div><div class="sheet-gap"></div>'''
    return out + "</main>"

# ------------------------------------------------------------- 2. buttons and cards
def style_demo(n, title, why, primary, secondary, tile, sim, link, dyk):
    return f'''<div class="style-col s{n}"><h2>{title}</h2><p class="why">{why}</p><div class="demo">
<div class="btn-row">{primary}{secondary}</div>
{tile}{sim}{link}{dyk}</div></div>'''

def buttons():
    adhd_desc = TILES[0][3]
    s1 = style_demo(1, "1. Solid buttons, small corners",
        "Filled buttons with 6px corners. Cards are tinted panels with no border and no shadow.",
        '<a class="btn" href="#b">Try a simulation</a>', '<a class="btn btn--soft" href="#b">Read about ADHD</a>',
        f'<div class="tile tp-adhd" style="position:relative">{spot("adhd")}<h3><a href="{R}adhd.html">ADHD</a></h3><p>{adhd_desc}</p></div>',
        f'<div class="sim tp-adhd">{spot("adhd")}<h3>ADHD simulation</h3><p>Read word problems while distractions compete for your attention.</p><a class="btn" href="{R}sim-adhd.html">Open the ADHD simulation</a></div>',
        f'<div class="link-card tp-adhd">{spot("adhd")}<p><a href="{R}executive-function.html">Learn about executive function</a></p></div>',
        '<div class="dyk tp-adhd"><h3>Did you know?</h3><p>In 2022, about 1 in 9 US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. <a class="cite" href="#b">[5]</a></p></div>')
    s2 = style_demo(2, "2. Fewer boxes",
        "No cards. Spacing, a short rule in the topic color and a tinted block do the grouping. One solid button per section; the rest are text links.",
        '<a class="btn" href="#b">Try a simulation</a>', '<a class="btn btn--line" href="#b">Read about ADHD</a>',
        f'<div class="item tp-adhd"><h3><a href="{R}adhd.html">ADHD</a></h3><p>{adhd_desc}</p></div>',
        f'<div class="item tp-adhd"><h3>ADHD simulation</h3><p>Read word problems while distractions compete for your attention.</p><a class="textlink" href="{R}sim-adhd.html">Open the ADHD simulation</a></div>',
        f'<p class="tp-adhd"><a class="textlink" href="{R}executive-function.html">Learn about executive function</a></p>',
        '<div class="tintblock"><h3>Did you know?</h3><p>In 2022, about 1 in 9 US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. <a class="cite" href="#b">[5]</a></p></div>')
    s3 = style_demo(3, "3. School folders (my pick to try)",
        "Cards look like colored school folders: the tab carries the topic name, the body is a tint. Buttons have a darker bottom edge, like a key you press.",
        '<a class="btn btn--key" href="#b">Try a simulation</a>', '<a class="btn btn--soft btn--key" href="#b">Read about ADHD</a>',
        f'<div class="folder tp-adhd"><span class="tab">ADHD</span><div class="body"><h3><a href="{R}adhd.html">What ADHD is</a></h3><p>{adhd_desc}</p></div></div>',
        f'<div class="folder tp-adhd"><span class="tab">Simulation</span><div class="body"><h3>ADHD simulation</h3><p>Read word problems while distractions compete for your attention.</p><a class="btn btn--key" href="{R}sim-adhd.html">Open the ADHD simulation</a></div></div>',
        f'<div class="folder tp-adhd"><span class="tab">Related</span><div class="body"><p><a class="textlink" href="{R}executive-function.html">Learn about executive function</a></p></div></div>',
        '<div class="folder tp-adhd"><span class="tab">Did you know?</span><div class="body"><p>In 2022, about 1 in 9 US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. <a class="cite" href="#b">[5]</a></p></div></div>')
    return f'<main id="main"><div class="wrap band" id="b"><h1>Button and card styles</h1><p>All three use palette C.</p><div class="styles">{s1}{s2}{s3}</div></div></main>'

# ------------------------------------------------------------- 3. hero
def hero_sheet():
    return ('<main id="main">'
            '<div class="sheet-label"><h1>Home hero: two versions</h1></div><div class="sheet-label"><h2>Version 1: a real screenshot of the ADHD simulation</h2><p>Taken with Playwright after pressing Start, intensity set to strong.</p></div>'
            + hero(SCREENSHOT, "h-shot", "tiles-shot", "h2") + tiles("tiles-shot")
            + '<div class="sheet-gap"></div><div class="sheet-label"><h2>Version 2: a drawn desk</h2><p>A notebook page with a highlighted line, syllable scoops and handwriting; a ten-frame; a pencil; a speech-shaped sticky note; a dotted trail. Line weights vary from hairline rules to heavy pen.</p></div>'
            + hero(ILLUSTRATION, "h-ill", "tiles-ill", "h2") + tiles("tiles-ill")
            + '</main>')

# ------------------------------------------------------------- 4. ADHD page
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

def deck():
    cards = ""
    for i, (correct, st, three, expl) in enumerate(MYTHS):
        ch = ["myth", "fact"] + (["complicated"] if three else [])
        btns = "".join(f'<button type="button" data-choice="{c}">{LABEL[c]}</button>' for c in ch)
        cards += f'''<div class="flip" data-correct="{correct}"{" hidden" if i else ""}><div class="flip-inner">
<div class="face front"><p class="statement" id="m{i}">{st}</p><p class="ask">Myth or fact?</p><div class="choices" role="group" aria-labelledby="m{i}">{btns}</div></div>
<div class="face back" hidden><p class="verdict" tabindex="-1">{VERDICT[correct]}</p><p class="picked"></p><p>{expl}</p><button type="button" class="btn btn--soft again">Try this card again</button></div>
</div></div>'''
    return f'''<div class="deck"><p class="deck-count" aria-live="polite">Card 1 of {len(MYTHS)}</p>{cards}
<div class="deck-nav"><button type="button" class="btn btn--soft" data-step="-1">Previous card</button><button type="button" class="btn" data-step="1">Next card</button></div></div>'''

DECK_JS = """<script>
// One myth card at a time. Choosing an answer turns the card over and moves focus
// to the answer. Previous and Next show another card; the count is announced.
(function () {
  var cards = [].slice.call(document.querySelectorAll('.deck .flip'));
  var count = document.querySelector('.deck-count');
  var prev = document.querySelector('[data-step="-1"]'), next = document.querySelector('[data-step="1"]');
  var at = 0;
  function show(i) {
    cards[at].hidden = true; at = i; cards[at].hidden = false;
    count.textContent = 'Card ' + (at + 1) + ' of ' + cards.length;
    prev.disabled = at === 0; next.disabled = at === cards.length - 1;
  }
  prev.addEventListener('click', function () { if (at > 0) show(at - 1); });
  next.addEventListener('click', function () { if (at < cards.length - 1) show(at + 1); });
  var still = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Turn the card edge-on, swap sides, turn it back. Each side keeps its own
  // height, so a short statement doesn't sit in a box sized for a long answer.
  function turn(card, toBack, then) {
    var front = card.querySelector('.front'), back = card.querySelector('.back');
    function swap() { front.hidden = toBack; back.hidden = !toBack; card.classList.remove('is-turning'); then(); }
    if (still.matches) { swap(); return; }
    card.classList.add('is-turning'); setTimeout(swap, 180);
  }
  cards.forEach(function (card) {
    var verdict = card.querySelector('.verdict'), picked = card.querySelector('.picked');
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
  show(0);
})();
</script>"""

SECTIONS = [("what-is", "What is ADHD?"), ("types", "Types of ADHD"), ("causes", "Causes of ADHD"), ("diagnosis", "Diagnosis of ADHD"),
            ("quiz", "Myth or fact"), ("sim", "Try the simulation"), ("sources", "Read more")]

def ratio(filled, total):
    return '<span class="ratio" aria-hidden="true">' + "".join(f'<span class="sq{" on" if i < filled else ""}"></span>' for i in range(total)) + "</span>"

SOURCES = [
    ("5", "Danielson et al. (CDC), J Clin Child Adolesc Psychol, 2024", "https://stacks.cdc.gov/view/cdc/160350", "ADHD prevalence among U.S. children and adolescents in 2022"),
    ("11", "Kazda et al., JAMA Network Open 4(4), 2021", "https://ses.library.usyd.edu.au/handle/2123/24983", "Overdiagnosis of ADHD in children and adolescents"),
    ("11b", "newsGP (RACGP)", "https://www1.racgp.org.au/newsgp/clinical/research-finds-adhd-is-overdiagnosed-but-experts-r", "Expert responses to Kazda et al."),
]

def adhd_sections():
    return [
f'''<section class="band" id="what-is" aria-labelledby="what-is-h"><div class="wrap">
<h2 id="what-is-h">What is ADHD?</h2>
<p>ADHD stands for Attention Deficit Hyperactivity Disorder. It is a neurodevelopmental condition. It impacts how the brain functions, particularly in areas related to attention, impulse control, and hyperactivity.</p>
<aside class="dyk" aria-labelledby="dyk1"><h3 id="dyk1">Did you know?</h3><p>In 2022, about 1 in 9 US children ages 3 to 17 (11.4%) had ever been diagnosed with ADHD. <a class="cite" href="#source-5">[5]</a></p>{ratio(1, 9)}</aside>
<p>People with ADHD have trouble with a group of key skills known as executive function. That creates challenges in many areas of life, from school to work to everyday living.</p>
<div class="link-card">{spot("adhd")}<p><a href="{R}executive-function.html">Learn about executive function</a></p></div>
</div></section>''',
f'''<section class="band band--topic" id="types" aria-labelledby="types-h"><div class="wrap">
<h2 id="types-h">Types of ADHD</h2>
<ul class="types">
<li><h3><a href="{R}adhd-inattentive.html">Inattentive type</a></h3><p>Symptoms are mainly related to inattention, such as difficulty focusing, staying on task, and being organized.</p></li>
<li><h3><a href="{R}adhd-hyperactive-impulsive.html">Hyperactive-impulsive type</a></h3><p>Symptoms are mainly related to hyperactivity and impulsivity, such as fidgeting, excessive talking, or interrupting others.</p></li>
<li><h3><a href="{R}adhd-combined.html">Combined type</a></h3><p>Combines symptoms of both inattention and hyperactivity-impulsivity.</p></li>
</ul></div></section>''',
f'''<section class="band" id="causes" aria-labelledby="causes-h"><div class="wrap">
<h2 id="causes-h">Causes of ADHD</h2>
<p>ADHD's exact cause is not fully understood, but strong evidence shows it is primarily influenced by genetic and neurodevelopmental factors.</p>
<dl class="causes">
<div><dt>Genetics</dt><dd>ADHD is highly heritable and often runs in families. Many genes each contribute small effects to how attention and impulse control develop.</dd></div>
<div><dt>Brain development and chemistry</dt><dd>Differences in brain networks involved in attention and self-regulation, along with neurotransmitters like dopamine and norepinephrine, affect focus, motivation, and impulse control.</dd></div>
<div><dt>Early-life risk factors</dt><dd>Factors such as premature birth, low birth weight, or prenatal exposure to substances like lead can increase risk, but they do not cause ADHD on their own.</dd></div>
</dl></div></section>''',
f'''<section class="band band--topic" id="diagnosis" aria-labelledby="diagnosis-h"><div class="wrap">
<h2 id="diagnosis-h">Diagnosis of ADHD</h2>
<p>ADHD is diagnosed by a trained healthcare professional, such as a pediatrician, psychologist, or psychiatrist. There is no single test for ADHD; diagnosis is based on patterns of behavior over time.</p>
<p>Clinicians gather information from multiple sources, including interviews with the individual and caregivers, teacher reports or school records, and a review of medical, developmental, and educational history.</p>
<p>If screening suggests possible ADHD, a comprehensive evaluation is needed to confirm the diagnosis and guide support.</p>
<div class="link-card">{spot("adhd")}<p><a href="{R}adhd-eval.html">How an ADHD evaluation works</a></p></div>
<aside class="dyk" style="background:#ffffff" aria-labelledby="dyk2"><h3 id="dyk2">Did you know?</h3><p>About one-third of US children with ADHD got no ADHD-specific treatment in 2022. <a class="cite" href="#source-5">[5]</a></p>{ratio(1, 3)}</aside>
</div></section>''',
    ]

def adhd_tail(with_reads):
    reads = ""
    if with_reads:
        reads = ('<section class="band" id="sources" aria-labelledby="sources-h"><div class="wrap"><h2 id="sources-h">Read more</h2>'
                 '<p>The sources behind the numbers and claims on this page.</p><ul class="reads">'
                 + "".join(f'<li class="read" id="source-{n}"><p class="who">[{n}] {who}</p><p><a href="{u}">{t}</a></p></li>' for n, who, u, t in SOURCES)
                 + "</ul></div></section>")
    return f'''<section class="band" id="quiz" aria-labelledby="quiz-h"><div class="wrap">
<h2 id="quiz-h">Myth or fact</h2><p>Pick an answer to flip the card, then go to the next one.</p>{deck()}
</div></section>
<section class="band band--topic" id="sim" aria-labelledby="sim-h"><div class="wrap"><div class="sim-banner">
<div><h2 id="sim-h">Try the ADHD simulation</h2>
<p>Read word problems while distractions compete for your attention. Turn distractions on or off and change the intensity to see how each one affects you.</p>
<p class="note">Simulations are approximations. They give a rough idea, not the real experience of any one person.</p>
<a class="btn" href="{R}sim-adhd.html">Open the ADHD simulation</a></div>
<img src="img/sim-adhd-strong.png" width="1280" height="800" alt="">
</div></div></section>
{reads}'''

def adhd_page(sidebar):
    secs = SECTIONS if not sidebar else SECTIONS[:-1] + [("sources", "Read more")]
    head = f'''<section class="hero hero--topic" aria-labelledby="adhd-h"><div class="wrap">
<h1 id="adhd-h">ADHD</h1>
<p class="lede">Attention Deficit Hyperactivity Disorder: a neurodevelopmental condition affecting focus, impulse control, and daily functioning.</p>
<nav class="on-page" aria-labelledby="onpage-h"><h2 id="onpage-h">On this page</h2><ul>{"".join(f'<li><a href="#{i}">{t}</a></li>' for i, t in secs)}</ul></nav>
{ADHD_STRIP}
</div></section>'''
    body = "".join(adhd_sections())
    if sidebar:
        aside = ('<aside class="aside" id="sources" aria-labelledby="sources-h"><div class="aside-inner"><h2 id="sources-h">Read more</h2>'
                 '<p>The sources behind the numbers and claims on this page.</p><ul>'
                 + "".join(f'<li id="source-{n}"><a href="{u}">{t}</a><span class="who">[{n}] {who}</span></li>' for n, who, u, t in SOURCES)
                 + "</ul></div></aside>")
        body = f'<div class="with-aside">{body}{aside}</div>'
    return f'<main id="main" class="tp-adhd">{head}{body}{adhd_tail(not sidebar)}</main>'

B = "Design mockup, round two (not a site page)."
(OUT / "d2-palettes.html").write_text(page("Mockup: three palettes", B + " Three palettes on the home hero and topic tiles.", palettes(), pal="", chrome=False))
(OUT / "d2-buttons.html").write_text(page("Mockup: button and card styles", B + " Three button and card styles.", buttons(), chrome=False))
(OUT / "d2-hero.html").write_text(page("Mockup: home hero", B + " Two versions of the home hero, palette C.", hero_sheet(), chrome=False))
(OUT / "d2-adhd.html").write_text(page("Mockup: ADHD page, Read more at the end", B + " ADHD page, palette C, Read more at the end.", adhd_page(False), script=DECK_JS, current="adhd.html"))
(OUT / "d2-adhd-sidebar.html").write_text(page("Mockup: ADHD page, Read more sidebar", B + " ADHD page, palette C, Read more as a sidebar.", adhd_page(True), script=DECK_JS, current="adhd.html"))
print("wrote 5 files")
