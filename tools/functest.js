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
  // Zusammenfassung verschwindet, sobald alle Fehler korrigiert sind
  await p.fill('#f-name', 'Te'); await p.fill('#f-tel', '056 000 00 00'); await p.fill('#f-msg', 'Test Anliegen');
  R.summaryHiddenAfterFix = !(await p.isVisible('#sum'));
  // Markieren mit Loslassen ausserhalb schliesst den Dialog nicht
  const ta = await p.$eval('#f-msg', e => { const r = e.getBoundingClientRect(); return { x: r.left + 20, y: r.top + 10 }; });
  await p.mouse.move(ta.x, ta.y); await p.mouse.down(); await p.mouse.move(5, 5); await p.mouse.up();
  R.dialogOpenAfterDrag = await p.evaluate(() => document.getElementById('req').open);
  // Doppeltes Enter löst nur einen Versand aus
  // Zählung in der Capture-Phase, also vor dem Handler der Seite: Versand nur, wenn der Knopf noch nicht busy ist
  await p.evaluate(() => { window.__submits = 0; window.__sent = 0; document.addEventListener('submit', () => { window.__submits++; if (document.getElementById('req-send').getAttribute('aria-busy') !== 'true') window.__sent++; }, true); });
  await p.fill('#f-name', 'Test Person'); await p.fill('#f-tel', '056 000 00 00'); await p.fill('#f-msg', 'Alarmanlage für Einfamilienhaus');
  await p.focus('#f-name'); await p.keyboard.press('Enter'); await p.keyboard.press('Enter');
  R.busyLabel = await p.textContent('#req-send');
  await p.waitForTimeout(900);
  R.doubleEnter = await p.evaluate(() => ({ submits: window.__submits, versendet: window.__sent }));
  R.focusOnDoneTitle = await p.evaluate(() => document.activeElement.id);
  R.doneShown = await p.isVisible('#req-done');
  R.inputsKept = await p.inputValue('#f-name');
  await p.click('#req-again'); R.dialogClosed = !(await p.evaluate(() => document.getElementById('req').open));
  R.focusReturned = await p.evaluate(() => document.activeElement.className);
  await p.click('.svc[data-req="Service"]'); await p.waitForTimeout(300);
  R.formResetAfterSuccess = (await p.inputValue('#f-name')) === '';
  await p.keyboard.press('Escape');
  R.teamPrevDisabledAtStart = await p.$eval('#prev', e => e.disabled);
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
  R.menuFocusFirstLink = await m.evaluate(() => document.activeElement.getAttribute('href'));
  await m.keyboard.press('Escape'); R.menuEsc = await m.getAttribute('.menu-btn', 'aria-expanded');
  R.mbarVisible = await m.isVisible('.mbar');
  R.errors = errors; console.log(JSON.stringify(R, null, 1)); await b.close();
})();
