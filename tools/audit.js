// Prüft eine Seite: axe (normal + reduzierte Bewegung), Tastatur-Durchgang, 11 Breiten, Zielgrössen, Screenshots.
// Aufruf: AXE=/pfad/axe.min.js node tools/audit.js <url> <out-prefix>
const { chromium } = require('playwright');
const fs = require('fs');
const AXE = fs.readFileSync(process.env.AXE, 'utf8');
const WIDTHS = [320, 360, 390, 414, 480, 600, 768, 1024, 1280, 1440, 1920];
(async () => {
  const [url, out] = process.argv.slice(2);
  const b = await chromium.launch();
  const R = { url, axe: {}, keyboard: {}, widths: [], targets: {} };

  async function axeRun(motion) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: motion });
    const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle' }); await p.waitForTimeout(600);
    await p.addScriptTag({ content: AXE });
    const r = await p.evaluate(async () => { const x = await axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'] }); return x.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, sample: v.nodes[0]?.target?.join(' ') })); });
    await ctx.close(); return r;
  }
  R.axe.normal = await axeRun('no-preference');
  R.axe.reduced = await axeRun('reduce');

  // Tastatur
  {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle' });
    const stops = []; const seen = new Set();
    for (let i = 0; i < 200; i++) {
      await p.keyboard.press('Tab');
      // sanftes Scrollen abwarten: Fokus im Bild und Scrollposition 150 ms stabil
      for (let k = 0, last = -1; k < 20; k++) {
        await p.waitForTimeout(150);
        const st = await p.evaluate(() => { const b = document.activeElement.getBoundingClientRect(); return { y: scrollY, in: b.bottom > 0 && b.top < innerHeight }; });
        if (st.in && st.y === last) break; last = st.y;
      }
      const s = await p.evaluate(() => {
        const e = document.activeElement; if (!e || e === document.body) return null;
        const cs = getComputedStyle(e); const r = e.getBoundingClientRect();
        const ring = (cs.outlineStyle !== 'none' && parseFloat(cs.outlineWidth) > 0) || (cs.boxShadow && cs.boxShadow !== 'none');
        let headerBottom = 0;
        for (const h of document.querySelectorAll('header,[data-sticky]')) { const hs = getComputedStyle(h); if (hs.position === 'fixed' || hs.position === 'sticky') { const hr = h.getBoundingClientRect(); if (hr.top <= 0 && !h.contains(e)) headerBottom = Math.max(headerBottom, hr.bottom); } }
        const inView = r.bottom > 0 && r.top < innerHeight && r.width > 0 && r.height > 0;
        const cx = Math.min(Math.max(r.left + r.width / 2, 0), innerWidth - 1), cy = Math.min(Math.max(r.top + Math.min(r.height / 2, 12), 0), innerHeight - 1);
        const hit = document.elementFromPoint(cx, cy);
        const obscured = r.top < headerBottom - 1 && !(hit && (e === hit || e.contains(hit)));
        return { key: (e.id || e.tagName) + ':' + (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30) + '@' + Math.round(r.top + scrollY) + ',' + Math.round(r.left), ring, inView, obscured, w: Math.round(r.width), h: Math.round(r.height) };
      });
      if (!s) continue; if (seen.has(s.key)) break; seen.add(s.key); stops.push(s);
    }
    R.keyboard = { stops: stops.length, noRing: stops.filter(s => !s.ring).map(s => s.key), notVisible: stops.filter(s => !s.inView).map(s => s.key), obscured: stops.filter(s => s.obscured).map(s => s.key) };
    await ctx.close();
  }

  // Breiten + Zielgrössen
  for (const w of WIDTHS) {
    const ctx = await b.newContext({ viewport: { width: w, height: 900 } });
    const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle' });
    const r = await p.evaluate(() => {
      const over = document.documentElement.scrollWidth - innerWidth;
      const small = [...document.querySelectorAll('a[href],button,input:not([type=hidden]),select,textarea,summary')].filter(e => { const r = e.getBoundingClientRect(); if (!r.width || getComputedStyle(e).visibility === 'hidden') return false; const inline = e.tagName === 'A' && getComputedStyle(e).display === 'inline' && e.closest('p,li,td'); return !inline && (r.width < 24 || r.height < 24); }).map(e => (e.id || e.tagName) + ':' + (e.textContent || e.getAttribute('aria-label') || e.type || '').trim().slice(0, 25) + ` ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
      return { over, small };
    });
    R.widths.push({ w, over: r.over, smallTargets: r.small.length, small: r.small.slice(0, 5) });
    if (w === 1440 || w === 390) await p.screenshot({ path: `${out}-${w}.jpg`, type: "jpeg", quality: 75, fullPage: true });
    await ctx.close();
  }
  fs.writeFileSync(`${out}.json`, JSON.stringify(R, null, 2));
  const sum = { axeNormal: R.axe.normal.length, axeReduced: R.axe.reduced.length, axeIds: [...new Set([...R.axe.normal, ...R.axe.reduced].map(v => `${v.id}(${v.n})`))], tabStops: R.keyboard.stops, noRing: R.keyboard.noRing.length, notVisible: R.keyboard.notVisible.length, obscured: R.keyboard.obscured.length, overflowWidths: R.widths.filter(x => x.over > 0).map(x => x.w), smallTargets: R.widths.reduce((a, x) => Math.max(a, x.smallTargets), 0) };
  console.log(JSON.stringify(sum));
  await b.close();
})();
