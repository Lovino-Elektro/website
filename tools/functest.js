// Funktionstest der Startseite: node tools/functest.js <url>  (AXE=<pfad zu axe.min.js>)
const { chromium } = require('playwright'); const fs = require('fs');
const url = process.argv[2]; const axeSrc = fs.readFileSync(process.env.AXE, 'utf8');
(async () => {
  const b = await chromium.launch(); const R = {};
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage(); const errors = []; p.on('pageerror', e => errors.push(e.message)); p.on('console', m => m.type() === 'error' && errors.push(m.text()));
  const gReq = []; p.on('request', r => /google/.test(r.url()) && gReq.push(r.url()));
  await p.goto(url, { waitUntil: 'networkidle' });
  R.bannerVisible = await p.isVisible('#cookie');
  R.googleBeforeConsent = gReq.length;
  // Dialog über Alarm-Kachel
  await p.click('.svc[data-req="Alarm"]');
  await p.waitForTimeout(400);
  R.dialogOpen = await p.evaluate(() => document.getElementById('req').open);
  R.preselected = await p.evaluate(() => document.querySelector('input[name=bereich]:checked').value);
  R.focusInDialog = await p.evaluate(() => document.getElementById('req').contains(document.activeElement) && document.activeElement.id);
  await p.addScriptTag({ content: axeSrc });
  R.axeDialog = await p.evaluate(async () => (await axe.run(document.getElementById('req'), { runOnly: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] })).violations.map(v => v.id));
  // leeres Absenden
  await p.click('#req-send');
  R.summaryShown = await p.isVisible('#sum'); R.summaryItems = await p.$$eval('#sum-list li', l => l.length);
  R.invalidFields = await p.$$eval('[aria-invalid=true]', l => l.map(e => e.id));
  R.axeErrors = await p.evaluate(async () => (await axe.run(document.getElementById('req'), { runOnly: ['wcag2a', 'wcag2aa'] })).violations.map(v => v.id));
  // gültig ausfüllen, mailto abfangen
  await p.fill('#f-name', 'Test Person'); await p.fill('#f-tel', '056 000 00 00'); await p.fill('#f-msg', 'Alarmanlage für Einfamilienhaus');
  await p.click('#req-send');
  await p.waitForTimeout(900);
  R.doneShown = await p.isVisible('#req-done');
  R.inputsKept = await p.inputValue('#f-name');
  await p.click('#req-again'); R.dialogClosed = !(await p.evaluate(() => document.getElementById('req').open));
  R.focusReturned = await p.evaluate(() => document.activeElement.className);
  // Filter
  await p.click('.filters [data-f="alarm"]');
  R.filterAlarm = { count: await p.textContent('#count'), visible: await p.$$eval('#mosaic li:not([hidden])', l => l.length), pressed: await p.getAttribute('.filters [data-f="alarm"]', 'aria-pressed') };
  // Team blättern
  const x0 = await p.$eval('#teamlist', e => e.scrollLeft); await p.click('#next'); await p.waitForTimeout(700); R.teamScrolled = (await p.$eval('#teamlist', e => e.scrollLeft)) > x0;
  // Video
  await p.click('[data-video]'); R.videoMsg = await p.textContent('.play small');
  // Cookie ablehnen, dann akzeptieren
  await p.click('[data-consent="denied"]'); R.bannerAfterDeny = await p.isVisible('#cookie'); R.googleAfterDeny = gReq.length;
  await p.click('#cookie-open'); R.bannerReopened = await p.isVisible('#cookie');
  await p.click('[data-consent="granted"]'); await p.waitForTimeout(1500); R.googleAfterAccept = gReq.length;
  // Mobilmenü
  const m = await b.newPage({ viewport: { width: 390, height: 844 } }); await m.goto(url);
  await m.click('.menu-btn'); R.mobileMenu = { expanded: await m.getAttribute('.menu-btn', 'aria-expanded'), visible: await m.isVisible('#nav a[href="#alarm"]') };
  await m.keyboard.press('Escape'); R.menuEsc = await m.getAttribute('.menu-btn', 'aria-expanded');
  R.mbarVisible = await m.isVisible('.mbar');
  R.errors = errors; console.log(JSON.stringify(R, null, 1)); await b.close();
})();
