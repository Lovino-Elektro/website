// Screenshots für Menschen (DPR 2, Lazy-Bilder geladen, Banner ausgeblendet): node tools/shots.js <url> <outprefix>
const { chromium } = require('playwright');
const [url, out] = process.argv.slice(2);
(async () => {
  const b = await chromium.launch();
  for (const [name, vp] of [['desktop', { width: 1440, height: 900 }], ['mobil', { width: 390, height: 844 }]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: 2 });
    await ctx.addInitScript(() => localStorage.setItem('lovino-consent', 'denied'));
    const p = await ctx.newPage(); await p.goto(url, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.querySelectorAll('img[loading=lazy]').forEach(i => i.loading = 'eager'));
    await p.waitForLoadState('networkidle'); await p.waitForTimeout(300);
    await p.screenshot({ path: `${out}-${name}-start.jpg`, type: 'jpeg', quality: 80 });
    await p.screenshot({ path: `${out}-${name}-ganz.jpg`, type: 'jpeg', quality: 70, fullPage: true });
    await ctx.close();
  }
  await b.close();
})();
