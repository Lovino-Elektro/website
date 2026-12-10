// Misst Seiten bei 1440x900: Höhe, DOM, Anfragen, Bytes, Canvas/Video, H1, Schriften, Buttons, reduced-motion-Regeln.
// Aufruf: node tools/measure.js out.json url1 url2 ...
const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const [out, ...urls] = process.argv.slice(2);
  const b = await chromium.launch();
  const res = [];
  for (const url of urls) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    let req = 0, bytes = 0, failed = 0; const hosts = new Set();
    p.on('request', r => { req++; try { hosts.add(new URL(r.url()).host) } catch (e) {} });
    p.on('requestfailed', () => failed++);
    p.on('response', async r => { try { const h = await r.headerValue('content-length'); if (h) bytes += +h; else { const bd = await r.body().catch(() => null); if (bd) bytes += bd.length; } } catch (e) {} });
    const t0 = Date.now();
    try { await p.goto(url, { waitUntil: 'networkidle', timeout: 45000 }); } catch (e) { try { await p.waitForTimeout(3000) } catch (_) {} }
    const loadMs = Date.now() - t0;
    await p.waitForTimeout(1500);
    const initial = { req, bytes };
    await p.evaluate(async () => { for (let y = 0; y < document.body.scrollHeight; y += 700) { scrollTo(0, y); await new Promise(r => setTimeout(r, 80)); } scrollTo(0, 0); }).catch(() => {});
    await p.waitForTimeout(1200);
    const m = await p.evaluate(() => {
      const cs = el => el ? getComputedStyle(el) : null;
      const h1 = document.querySelector('h1');
      const btn = [...document.querySelectorAll('a,button')].find(e => { const s = getComputedStyle(e); const bg = s.backgroundColor; return e.offsetHeight > 28 && e.offsetHeight < 70 && bg && bg !== 'rgba(0, 0, 0, 0)' && bg !== 'transparent' && e.getBoundingClientRect().top < 900; });
      let rm = 0, rmRules = [];
      for (const sh of document.styleSheets) { try { for (const r of sh.cssRules) { if (r.media && /prefers-reduced-motion/.test(r.media.mediaText)) { rm++; if (rmRules.length < 3) rmRules.push(r.media.mediaText); } } } catch (e) {} }
      const fonts = [...new Set([...document.querySelectorAll('h1,h2,p,a,button,body')].map(e => getComputedStyle(e).fontFamily.split(',')[0].replace(/["']/g, '').trim()))].slice(0, 5);
      const bs = cs(btn);
      return {
        height: document.documentElement.scrollHeight, dom: document.getElementsByTagName('*').length,
        canvas: document.querySelectorAll('canvas').length, video: document.querySelectorAll('video').length, iframes: document.querySelectorAll('iframe').length,
        h1: h1 ? { px: parseFloat(cs(h1).fontSize), weight: cs(h1).fontWeight, font: cs(h1).fontFamily.split(',')[0].replace(/["']/g, ''), text: h1.textContent.trim().slice(0, 70) } : null,
        fonts, button: bs ? { text: btn.textContent.trim().slice(0, 30), h: Math.round(btn.getBoundingClientRect().height), radius: bs.borderRadius, bg: bs.backgroundColor, color: bs.color, weight: bs.fontWeight, size: bs.fontSize } : null,
        reducedMotionRules: rm, scripts: document.scripts.length,
        motionSafe: [...document.querySelectorAll('[class*="motion-safe"],[class*="motion-reduce"]')].length
      };
    }).catch(e => ({ error: e.message }));
    res.push({ url, loadMs, initialRequests: initial.req, initialKB: Math.round(initial.bytes / 1024), totalRequests: req, totalKB: Math.round(bytes / 1024), failed, hosts: hosts.size, ...m });
    await p.screenshot({ path: `/tmp/claude-0/s/511588303345/scratchpad/ref-${new URL(url.startsWith('file') ? 'http://local/' + url.split('/').slice(-2).join('-') : url).host || 'local'}.png` }).catch(() => {});
    console.log(JSON.stringify(res[res.length - 1]));
    await ctx.close();
  }
  fs.writeFileSync(out, JSON.stringify(res, null, 2));
  await b.close();
})();
