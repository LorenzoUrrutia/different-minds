// NODE_PATH="$PWD/node_modules" node tools/check-page.js <topic> [cardNumber]
// Run from the project folder, with the server on http://127.0.0.1:4173/ already running. Checks one rebuilt page and takes its five screenshots.
const { chromium } = require('@playwright/test');
const AxeBuilder = require('@axe-core/playwright').default;
const fs = require('fs');
const base = 'http://127.0.0.1:4173/';
const topic = process.argv[2], card = Number(process.argv[3] || 1);
const file = `${topic}.html`, shot = `screenshots/${topic}-rebuilt`;
const problems = [];
const say = (ok, name, detail = '') => { console.log(ok ? 'ok  ' : 'FAIL', name, detail); if (!ok) problems.push(name); };

async function open(b, w, scale = 100) {
  const ctx = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => say(false, `script error at ${w}px`, e.message));
  p.on('response', (r) => { if (r.status() >= 400) say(false, 'failed request', r.url()); });
  await p.goto(base + file);
  await p.evaluate((s) => { if (s !== 100) document.documentElement.style.fontSize = s + '%'; return document.fonts.ready; }, scale);
  return p;
}
const axe = async (p, name) => {
  const r = await new AxeBuilder({ page: p }).analyze();
  say(!r.violations.length, `axe ${name}`, r.violations.map((v) => `${v.id}: ${v.nodes.map((n) => n.target).join(' ')}`).join('; '));
};
const goTo = async (p, n) => { for (let i = 1; i < n; i++) await p.locator('[data-step="1"]').click(); };

const jobs = {
  async axeAndShots(b) {
    await Promise.all([1440, 390].map(async (w) => {
      const p = await open(b, w);
      await axe(p, `${w}px`);
      await p.screenshot({ path: `${shot}-${w}.png`, fullPage: true });
      if (!await p.locator('.deck').count()) return;
      await goTo(p, card);
      await p.locator('.flip:not([hidden]) [data-choice="fact"]').click();
      await axe(p, `${w}px after answering card ${card}`);
      await p.locator('.deck').screenshot({ path: `${shot}-card${card}-answer-${w}.png` });
    }));
  },
  async layout(b) {
    await Promise.all([[360, 100], [360, 200], [390, 200], [1440, 200]].map(async ([w, s]) => {
      const p = await open(b, w, s);
      const over = await p.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
      say(over <= 0, `no sideways scroll at ${w}px, ${s}% text`, over > 0 ? `${over}px` : '');
      // Words that sit on two lines without a hyphen of their own (a visible hyphen may still be there: look).
      const split = await p.evaluate(() => {
        const found = new Set(), walk = document.createTreeWalker(document.querySelector('main'), NodeFilter.SHOW_TEXT);
        for (let n; (n = walk.nextNode());) {
          if (!n.parentElement.checkVisibility({ visibilityProperty: true })) continue;
          for (const m of n.data.matchAll(/[\p{L}\d]+/gu)) {
            const r = document.createRange(); r.setStart(n, m.index); r.setEnd(n, m.index + m[0].length);
            if (new Set([...r.getClientRects()].map((x) => Math.round(x.top))).size > 1) found.add(`${m[0]} (${n.parentElement.closest('[id]')?.id || ''})`);
          }
        }
        return [...found];
      });
      console.log('info', `words split across lines at ${w}px, ${s}% text:`, split.join(', ') || 'none');
      if (w === 390) await p.screenshot({ path: `${shot}-390-200text.png`, fullPage: true });
    }));
  },
  async keyboard(b) {
    const p = await open(b, 1440);
    const n = await p.locator('a[href]:visible, button:visible').count();
    const bad = []; let stops = 0;
    for (let i = 0; i < n + 5; i++) {
      await p.keyboard.press('Tab');
      const s = await p.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        const c = getComputedStyle(e.closest('.tile') || e); /* a tile draws its link's outline */ return { name: e.textContent.trim().slice(0, 40), ok: c.outlineStyle !== 'none' && parseFloat(c.outlineWidth) >= 2 };
      });
      if (!s) break; stops++; if (!s.ok) bad.push(s.name);
    }
    // A simulation opens on its start card, which keeps Tab inside: only its few buttons count.
    say(!bad.length && stops > (await p.locator('#simWarning').count() ? 1 : 10), `visible focus on ${stops} tab stops`, bad.join('; '));
  },
  async linksAndSources(b) {
    const p = await open(b, 1440);
    const d = await p.evaluate(() => ({
      hrefs: [...new Set([...document.querySelectorAll('a[href]')].map((a) => a.getAttribute('href')))],
      ids: [...document.querySelectorAll('[id]')].map((e) => e.id),
      cited: [...new Set([...document.querySelectorAll('a.cite')].map((a) => a.getAttribute('href').replace('#source-', '')))],
      badCite: [...document.querySelectorAll('a.cite')].filter((a) => { const x = a.getAttribute('href').replace('#source-', ''); return a.getAttribute('aria-label') !== `Source ${x}` || a.textContent !== `[${x}]`; }).map((a) => a.outerHTML),
      listed: [...document.querySelectorAll('.reads.sources-list > li.read')].map((l) => l.id.replace('source-', '')),
      headings: [...document.querySelectorAll('main :is(h1,h2,h3,h4)')].map((h) => h.tagName + ' ' + h.textContent),
      title: document.title, unlabelled: [...document.querySelectorAll('main section')].filter((s) => !document.getElementById(s.getAttribute('aria-labelledby'))).length,
      cards: [...document.querySelectorAll('.face.back > p[id]')].map((e) => e.textContent.replace(/\[\d+[a-z]?\]/g, '').trim().split(/\s+/).length),
    }));
    const bad = [];
    for (const h of d.hrefs.filter((x) => !/^https?:/.test(x))) {
      const [address, id] = h.split('#'), f = address.split('?')[0];
      if (!f) { if (!d.ids.includes(id)) bad.push(h); continue; }
      if (!fs.existsSync(f)) { bad.push(h); continue; }
      if (id && !fs.readFileSync(f, 'utf8').includes(`id="${id}"`)) bad.push(h);
    }
    for (const f of fs.readdirSync('.').filter((x) => x.endsWith('.html')))
      for (const m of fs.readFileSync(f, 'utf8').matchAll(new RegExp(`href="${topic}\\.html#([^"]+)"`, 'g'))) if (!d.ids.includes(m[1])) bad.push(`${f} -> #${m[1]}`);
    say(!bad.length, 'links in and out land', bad.join(', '));
    say(new Set(d.ids).size === d.ids.length, 'ids are unique');
    say(!d.badCite.length, 'citations match their labels', d.badCite.join(' '));
    const order = (x) => [parseInt(x, 10), x.replace(/\d+/, '')];
    const sorted = [...d.listed].sort((x, y) => { const [a, c] = order(x), [e, f] = order(y); return a - e || c.localeCompare(f); });
    say(d.listed.join() === sorted.join() && [...d.cited].sort().join() === [...d.listed].sort().join(), 'Read more lists exactly the cited sources, in order', `cited ${d.cited.join()} | listed ${d.listed.join()}`);
    say(!d.unlabelled, 'every section is named by its heading');
    say(/ \| Different Minds$|^Different Minds: /.test(d.title), 'title', d.title);
    console.log('info words per card explanation:', d.cards.join(', '), '\ninfo headings:\n  ' + d.headings.join('\n  '));
  },
};
(async () => {
  const b = await chromium.launch();
  await Promise.all(Object.entries(jobs).map(([k, f]) => f(b).catch((e) => say(false, `${k} crashed`, e.message))));
  await b.close();
  console.log(problems.length ? `\n${problems.length} problem(s)` : '\nall checks passed');
  process.exit(problems.length ? 1 : 0);
})();
