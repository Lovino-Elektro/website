/* Lovino Elektro: Menü, Anfrage-Dialog, Filter, Team, Video, Cookie-Einwilligung */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var MAIL = 'info@lovino-elektro.ch';
  var ADS_ID = 'AW-311068879';
  var CONV = { tel: '', form: '' }; // Conversion-Labels aus Google Ads eintragen

  /* Menü */
  var menuBtn = $('.menu-btn'), nav = $('#nav');
  function closeMenu() { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); }
  menuBtn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
  });

  /* Aktiver Abschnitt in der Navigation */
  var links = $$('a[href^="#"]', nav);
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (en) {
        if (!en.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    links.forEach(function (a) { var t = document.querySelector(a.getAttribute('href')); if (t) io.observe(t); });
  }

  /* Anfrage-Dialog */
  var dlg = $('#req'), form = $('#req-form'), done = $('#req-done'), sum = $('#sum'), sumList = $('#sum-list'), send = $('#req-send');
  var opener = null;
  function openReq(area) {
    opener = document.activeElement;
    form.hidden = false; done.hidden = true;
    if (area) { var r = $('input[name="bereich"][value="' + area + '"]', form); if (r) r.checked = true; }
    dlg.showModal();
    $('#f-name').focus();
  }
  function closeReq() { dlg.close(); }
  dlg.addEventListener('close', function () { if (opener && opener.focus) opener.focus(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeReq(); });
  $$('[data-req]').forEach(function (b) { b.addEventListener('click', function () { openReq(b.getAttribute('data-req')); }); });
  $('#req-close').addEventListener('click', closeReq);
  $('#req-again').addEventListener('click', closeReq);

  var rules = [
    { id: 'f-name', ok: function (v) { return v.trim().length > 1; } },
    { id: 'f-tel', ok: function (v) { return v.replace(/\D/g, '').length >= 9; } },
    { id: 'f-msg', ok: function (v) { return v.trim().length > 4; } }
  ];
  function check(rule) {
    var el = document.getElementById(rule.id), good = rule.ok(el.value);
    el.setAttribute('aria-invalid', good ? 'false' : 'true');
    // Fehlertext nur verknüpfen, solange der Fehler besteht
    if (good) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', 'e-' + rule.id.slice(2));
    el.closest('.field').classList.toggle('invalid', !good);
    return good;
  }
  rules.forEach(function (r) {
    var el = document.getElementById(r.id);
    el.addEventListener('blur', function () { if (el.value) check(r); });
    el.addEventListener('input', function () { if (el.getAttribute('aria-invalid') === 'true') check(r); });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var bad = rules.filter(function (r) { return !check(r); });
    sumList.textContent = '';
    if (bad.length) {
      bad.forEach(function (r) {
        var li = document.createElement('li'), a = document.createElement('a');
        a.href = '#' + r.id;
        a.textContent = document.getElementById('e-' + r.id.slice(2)).textContent;
        a.addEventListener('click', function (ev) { ev.preventDefault(); document.getElementById(r.id).focus(); });
        li.appendChild(a); sumList.appendChild(li);
      });
      sum.classList.add('show'); sum.focus();
      return;
    }
    sum.classList.remove('show');
    send.setAttribute('aria-busy', 'true');
    var d = new FormData(form);
    var subject = 'Anfrage ' + d.get('bereich') + ' von ' + d.get('name');
    var body = 'Bereich: ' + d.get('bereich') + '\nName: ' + d.get('name') + '\nTelefon: ' + d.get('tel') +
      '\nOrt: ' + (d.get('ort') || '-') + '\n\nAnliegen:\n' + d.get('msg') + '\n';
    track('form');
    window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
    setTimeout(function () {
      send.removeAttribute('aria-busy');
      form.hidden = true; done.hidden = false; done.focus();
    }, 600);
  });

  /* Referenzen filtern */
  var count = $('#count'), items = $$('#mosaic li'), fbtns = $$('.filters button');
  fbtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-f'), n = 0;
      fbtns.forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      items.forEach(function (li) {
        var show = f === 'alle' || li.getAttribute('data-c').split(' ').indexOf(f) > -1;
        li.hidden = !show; if (show) n++;
      });
      count.textContent = n === 1 ? '1 Projekt' : n + ' Projekte';
    });
  });

  /* Team blättern */
  var team = $('#teamlist');
  function step(dir) {
    var card = team.querySelector('li');
    var w = card ? card.getBoundingClientRect().width + 16 : 300;
    var smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
    team.scrollBy({ left: dir * w, behavior: smooth ? 'smooth' : 'auto' });
  }
  $('#prev').addEventListener('click', function () { step(-1); });
  $('#next').addEventListener('click', function () { step(1); });

  /* Video erst nach Klick */
  var play = $('[data-video]');
  play.addEventListener('click', function () {
    var src = play.getAttribute('data-video');
    if (!src) { play.querySelector('small').textContent = 'Das Video folgt in Kürze.'; return; }
    var v = document.createElement('video');
    v.src = src; v.controls = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('aria-label', 'Video: So arbeitet das Lovino-Team');
    $('#stage').replaceChildren(v); v.focus();
  });

  /* Cookie-Einwilligung: Google Ads lädt erst nach Zustimmung */
  var KEY = 'lovino-consent', banner = $('#cookie');
  function getConsent() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function loadAds() {
    if (window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', ADS_ID);
    var s = document.createElement('script');
    s.async = true; s.src = 'https://www.googletagmanager.com/gtag/js?id=' + ADS_ID;
    document.head.appendChild(s);
  }
  function track(kind) {
    if (getConsent() === 'granted' && window.gtag && CONV[kind]) {
      window.gtag('event', 'conversion', { send_to: ADS_ID + '/' + CONV[kind] });
    }
  }
  $$('a[href^="tel:"]').forEach(function (a) { a.addEventListener('click', function () { track('tel'); }); });
  var stored = getConsent();
  if (stored === 'granted') loadAds();
  else if (!stored) banner.hidden = false;
  $$('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-consent');
      try { localStorage.setItem(KEY, v); } catch (e) {}
      banner.hidden = true;
      if (v === 'granted') loadAds();
      else if (window.gtag) location.reload();
    });
  });
  $('#cookie-open').addEventListener('click', function () { banner.hidden = false; $('[data-consent="denied"]', banner).focus(); });
})();
