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

  // Tastatur: Desktop und Mobil, Cookie-Banner sichtbar wie beim ersten Besuch
  R.keyboard = {};
  for (const [vname, vp] of [['1440', { width: 1440, height: 900 }], ['390', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp });
    const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle' });
    const stops = []; const seen = new Set();
    for (let i = 0; i < 250; i++) {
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
        const inView = r.bottom > 0 && r.top < innerHeight && r.width > 0 && r.height > 0;
        // verdeckt = ein festes oder klebendes Element ohne den Fokus überlappt das fokussierte Element (streng, auch teilweise)
        const by = [];
        for (const f of document.querySelectorAll('body *')) {
          const fs = getComputedStyle(f);
          if ((fs.position !== 'fixed' && fs.position !== 'sticky') || f.contains(e) || e.contains(f) || fs.visibility === 'hidden' || fs.display === 'none') continue;
          if (f.closest('dialog:not([open])') || f.hidden) continue;
          const fr = f.getBoundingClientRect(); if (!fr.width || !fr.height) continue;
          const ov = Math.min(r.bottom, fr.bottom) - Math.max(r.top, fr.top) > 1 && Math.min(r.right, fr.right) - Math.max(r.left, fr.left) > 1;
          if (ov) {
            // liegt das fokussierte Element in der Überlappung oben (z. B. Skip-Link über dem Header), zählt es nicht als verdeckt
            const ox = (Math.max(r.left, fr.left) + Math.min(r.right, fr.right)) / 2, oy = (Math.max(r.top, fr.top) + Math.min(r.bottom, fr.bottom)) / 2;
            const hit = document.elementFromPoint(Math.min(Math.max(ox, 0), innerWidth - 1), Math.min(Math.max(oy, 0), innerHeight - 1));
            if (hit && (hit === e || e.contains(hit))) continue;
          }
          if (ov) by.push(f.tagName.toLowerCase() + (f.className ? '.' + String(f.className).split(' ')[0] : ''));
        }
        return { key: (e.id || e.tagName) + ':' + (e.textContent || e.getAttribute('aria-label') || '').trim().slice(0, 30) + '@' + Math.round(r.top + scrollY) + ',' + Math.round(r.left), ring, inView, obscured: by.length > 0, by: by.join(','), w: Math.round(r.width), h: Math.round(r.height) };
      });
      if (!s) continue; if (seen.has(s.key)) break; seen.add(s.key); stops.push(s);
    }
    R.keyboard[vname] = { stops: stops.length, noRing: stops.filter(s => !s.ring).map(s => s.key), notVisible: stops.filter(s => !s.inView).map(s => s.key), obscured: stops.filter(s => s.obscured).map(s => s.key + ' unter ' + s.by) };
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
  const sum = { axeNormal: R.axe.normal.length, axeReduced: R.axe.reduced.length, axeIds: [...new Set([...R.axe.normal, ...R.axe.reduced].map(v => `${v.id}(${v.n})`))], keyboard: Object.fromEntries(Object.entries(R.keyboard).map(([k, v]) => [k, { stops: v.stops, noRing: v.noRing.length, notVisible: v.notVisible.length, obscured: v.obscured.length }])), overflowWidths: R.widths.filter(x => x.over > 0).map(x => x.w), smallTargets: R.widths.reduce((a, x) => Math.max(a, x.smallTargets), 0) };
  console.log(JSON.stringify(sum));
  await b.close();
})();
