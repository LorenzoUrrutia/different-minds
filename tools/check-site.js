// node tools/check-site.js [page ...]        titles, descriptions, sharing tags, icon, weight and load time
// node tools/check-site.js --links [page ...] opens every outside link once and lists what to open by hand
// Pages are names without ".html"; none means all. Set BASE to check another address, such as the live site.
// Run from the project folder with NODE_PATH="$PWD/node_modules" and the server on port 4173.
const { chromium } = require('@playwright/test');
const fs = require('fs');
const base = process.env.BASE || 'http://127.0.0.1:4173/';
const args = process.argv.slice(2), links = args.includes('--links');
const named = args.filter((a) => !a.startsWith('--'));
const pages = named.length ? named : fs.readdirSync('.').filter((f) => f.endsWith('.html') && !/http-equiv="refresh"/.test(fs.readFileSync(f, 'utf8'))).map((f) => f.slice(0, -5));

async function details() {
  const b = await chromium.launch();
  const titles = new Map(); let problems = 0;
  // One page at a time, so the load times are fair.
  for (const name of pages) {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 } });
    const p = await ctx.newPage(); let bytes = 0; const sizes = [];
    p.on('requestfinished', (r) => sizes.push(r.sizes().then((s) => { bytes += s.responseBodySize + s.responseHeadersSize; }).catch(() => {})));
    await p.goto(`${base}${name}.html`, { waitUntil: 'networkidle' });
    await Promise.all(sizes);
    const d = await p.evaluate(() => {
      const meta = (q) => document.querySelector(q)?.getAttribute('content') || '';
      const n = performance.getEntriesByType('navigation')[0];
      return { title: document.title, description: meta('meta[name="description"]'), share: ['og:title', 'og:description', 'og:image'].filter((k) => !meta(`meta[property="${k}"]`)),
        icon: !!document.querySelector('link[rel~="icon"]'), load: Math.round(n.loadEventEnd), paint: Math.round(performance.getEntriesByName('first-contentful-paint')[0]?.startTime || 0) };
    });
    const missing = [!d.title && 'title', titles.has(d.title) && `own title (same as ${titles.get(d.title)})`, !d.description && 'description', ...d.share, !d.icon && 'icon'].filter(Boolean);
    titles.set(d.title, name); problems += missing.length;
    console.log(`${name}: ${Math.round(bytes / 1024)} KB, first paint ${d.paint} ms, loaded ${d.load} ms | "${d.title}"${missing.length ? ` | missing: ${missing.join(', ')}` : ''}`);
    await ctx.close();
  }
  await b.close();
  return problems;
}

async function outsideLinks() {
  const found = new Map();
  for (const name of pages)
    for (const m of fs.readFileSync(`${name}.html`, 'utf8').matchAll(/<a [^>]*href="(https?:[^"]+)"[^>]*>(.*?)<\/a>/gs)) {
      const url = m[1].replace(/&amp;/g, '&');
      if (!found.has(url)) found.set(url, { text: m[2].replace(/<[^>]+>/g, ''), pages: new Set() });
      found.get(url).pages.add(name);
    }
  const hosts = Map.groupBy([...found.keys()], (u) => new URL(u).host);
  const broken = [], byHand = [], check = [];
  const words = (s) => new Set(s.toLowerCase().replace(/&#?\w+;/g, ' ').match(/[a-z]{4,}/g) || []);
  // Different sites at the same time, one request at a time to each.
  await Promise.all([...hosts.values()].map(async (urls) => {
    for (const url of urls) {
      const { text, pages: on } = found.get(url), line = `${url}  "${text}"  (${[...on].join(', ')})`;
      try {
        const r = await fetch(url, { signal: AbortSignal.timeout(20000) });
        if ([404, 410].includes(r.status)) { broken.push(`${r.status} ${line}`); continue; }
        if (!r.ok) { byHand.push(`${r.status} ${line}`); continue; }
        if (!/html/.test(r.headers.get('content-type') || '')) { await r.body?.cancel(); continue; }
        const title = ((await r.text()).match(/<title[^>]*>(.*?)<\/title>/is) || [])[1]?.trim().replace(/\s+/g, ' ') || '';
        if (/checking your browser|client challenge|just a moment|captcha/i.test(title)) { byHand.push(`bot check ${line}`); continue; }
        const want = [...words(text)], got = words(title);
        const moved = new URL(r.url).pathname.replace(/\/$/, '') !== new URL(url).pathname.replace(/\/$/, '');
        if (moved || want.filter((w) => got.has(w)).length < want.length / 2) check.push(`${line}\n      opened "${title}"${moved ? ` at ${r.url}` : ''}`);
      } catch (e) { byHand.push(`${e.name} ${line}`); }
    }
  }));
  const show = (t, l) => console.log(`\n${t}: ${l.length}\n${l.sort().map((x) => `  ${x}`).join('\n')}`);
  console.log(`${found.size} outside links on ${pages.length} page(s)`);
  show('Broken', broken); show('Open by hand (blocked or no answer)', byHand); show('Opened, but the title or address differs from the link', check);
  return broken.length;
}
(links ? outsideLinks() : details()).then((n) => process.exit(n ? 1 : 0));
