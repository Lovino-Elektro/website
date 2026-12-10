/* Lovino Elektro: Menü, Anfrage-Dialog, Filter, Team, Video, Cookie-Einwilligung.
   Jeder Teil prüft, ob seine Elemente auf der Seite stehen; die Datei läuft so auch auf Impressum und Datenschutz. */
(function () {
  'use strict';
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var MAIL = 'info@lovino-elektro.ch';
  var ADS_ID = 'AW-311068879';
  var CONV = { tel: '', form: '' }; // Conversion-Labels aus Google Ads eintragen

  /* Cookie-Einwilligung: Google Ads lädt erst nach Zustimmung */
  var KEY = 'lovino-consent', consent = null;
  try { consent = localStorage.getItem(KEY); } catch (e) {}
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
  function dropGoogleCookies() {
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (/^(_gcl|_ga|_gid)/.test(name)) {
        [location.hostname, '.' + location.hostname.replace(/^www\./, '')].forEach(function (d) {
          document.cookie = name + '=; Max-Age=0; path=/; domain=' + d;
        });
        document.cookie = name + '=; Max-Age=0; path=/';
      }
    });
  }
  function track(kind) {
    if (consent === 'granted' && window.gtag && CONV[kind]) {
      window.gtag('event', 'conversion', { send_to: ADS_ID + '/' + CONV[kind] });
    }
  }
  var banner = $('#cookie');
  // Fokus darf nicht unter Banner oder mobiler Leiste verschwinden
  function padBottom() {
    var bar = $('.mbar'), h = 0;
    if (bar && bar.offsetParent !== null) h += bar.offsetHeight;
    if (banner && !banner.hidden) h = Math.max(h, window.innerHeight - banner.getBoundingClientRect().top);
    document.documentElement.style.scrollPaddingBottom = h ? (h + 16) + 'px' : '';
    // am Seitenende Platz schaffen, damit der Footer über dem Banner stehen kann
    document.body.style.paddingBottom = banner && !banner.hidden ? (h + 16) + 'px' : '';
  }
  function showBanner(show) { if (banner) { banner.hidden = !show; padBottom(); } }
  if (consent === 'granted') loadAds();
  else if (!consent) showBanner(true);
  $$('[data-consent]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-consent'), was = consent;
      consent = v;
      try { localStorage.setItem(KEY, v); } catch (e) {}
      showBanner(false);
      if (v === 'granted') loadAds();
      else { dropGoogleCookies(); if (was === 'granted' && window.gtag) location.reload(); }
    });
  });
  $$('[data-cookie-open]').forEach(function (b) {
    b.addEventListener('click', function () { showBanner(true); $('[data-consent="denied"]', banner).focus(); });
  });
  window.addEventListener('resize', padBottom);
  padBottom();
  $$('a[href^="tel:"]').forEach(function (a) { a.addEventListener('click', function () { track('tel'); }); });

  /* Menü */
  var menuBtn = $('.menu-btn'), nav = $('#nav');
  if (menuBtn && nav) {
    var closeMenu = function () { nav.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); };
    menuBtn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', String(open));
      if (open) $('a', nav).focus();
    });
    $$('a', nav).forEach(function (a) { a.addEventListener('click', closeMenu); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menuBtn.focus(); }
    });
    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !menuBtn.contains(e.target)) closeMenu();
    });
    window.matchMedia('(min-width: 1081px)').addEventListener('change', function (m) { if (m.matches) closeMenu(); });

    /* Aktiver Abschnitt in der Navigation */
    var links = $$('a[href^="#"]', nav);
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (es) {
        es.forEach(function (en) {
          if (!en.isIntersecting) return;
          links.forEach(function (a) {
            if (a.getAttribute('href') === '#' + en.target.id) a.setAttribute('aria-current', 'location');
            else a.removeAttribute('aria-current');
          });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      links.forEach(function (a) { var t = $(a.getAttribute('href')); if (t) io.observe(t); });
      var start = $('#start'); if (start) io.observe(start); // Seitenanfang: keine Markierung
    }
  }

  /* Anfrage-Dialog */
  var dlg = $('#req');
  if (dlg) {
    var form = $('#req-form'), done = $('#req-done'), sum = $('#sum'), sumList = $('#sum-list'), send = $('#req-send');
    var sendLabel = send.lastChild.textContent, opener = null, sent = false;
    var openReq = function (area) {
      opener = document.activeElement;
      if (sent) { form.reset(); sent = false; }
      form.hidden = false; done.hidden = true; sum.classList.remove('show');
      if (area) { var r = $('input[name="bereich"][value="' + area + '"]', form); if (r) r.checked = true; }
      dlg.showModal();
      $('#f-name').focus();
    };
    var closeReq = function () { dlg.close(); };
    dlg.addEventListener('close', function () { if (opener && opener.focus) opener.focus(); });
    // Schliessen per Klick auf den Hintergrund nur, wenn Drücken und Loslassen dort stattfinden
    var downOnBackdrop = false;
    dlg.addEventListener('mousedown', function (e) { downOnBackdrop = e.target === dlg; });
    dlg.addEventListener('click', function (e) { if (downOnBackdrop && e.target === dlg) closeReq(); downOnBackdrop = false; });
    $$('[data-req]').forEach(function (b) { b.addEventListener('click', function () { openReq(b.getAttribute('data-req')); }); });
    $('#req-close').addEventListener('click', closeReq);
    $('#req-again').addEventListener('click', closeReq);

    var rules = [
      { id: 'f-name', ok: function (v) { return v.trim().length > 1; } },
      { id: 'f-tel', ok: function (v) { return v.replace(/\D/g, '').length >= 9; } },
      { id: 'f-msg', ok: function (v) { return v.trim().length > 4; } }
    ];
    var check = function (rule) {
      var el = document.getElementById(rule.id), good = rule.ok(el.value);
      el.setAttribute('aria-invalid', good ? 'false' : 'true');
      // Fehlertext nur verknüpfen, solange der Fehler besteht
      if (good) el.removeAttribute('aria-describedby'); else el.setAttribute('aria-describedby', 'e-' + rule.id.slice(2));
      el.closest('.field').classList.toggle('invalid', !good);
      return good;
    };
    rules.forEach(function (r) {
      var el = document.getElementById(r.id);
      el.addEventListener('blur', function () { if (el.value) check(r); });
      el.addEventListener('input', function () {
        if (el.getAttribute('aria-invalid') !== 'true') return;
        check(r);
        if (!$('[aria-invalid="true"]', form)) sum.classList.remove('show');
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (send.getAttribute('aria-busy') === 'true') return; // kein Doppelversand, auch per Enter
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
      send.lastChild.textContent = 'E-Mail wird vorbereitet …';
      var d = new FormData(form), nl = '\r\n';
      var subject = 'Anfrage ' + d.get('bereich') + ' von ' + d.get('name').trim();
      var body = 'Bereich: ' + d.get('bereich') + nl + 'Name: ' + d.get('name').trim() + nl + 'Telefon: ' + d.get('tel').trim() +
        nl + 'Ort: ' + (d.get('ort').trim() || '-') + nl + nl + 'Anliegen:' + nl + d.get('msg').trim() + nl;
      track('form');
      window.location.href = 'mailto:' + MAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
      setTimeout(function () {
        send.removeAttribute('aria-busy');
        send.lastChild.textContent = sendLabel;
        sent = true;
        form.hidden = true; done.hidden = false; $('#done-title').focus();
      }, 600);
    });
  }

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
  var team = $('#teamlist'), prev = $('#prev'), next = $('#next');
  if (team && prev && next) {
    var ends = function () {
      prev.disabled = team.scrollLeft <= 2;
      next.disabled = team.scrollLeft + team.clientWidth >= team.scrollWidth - 2;
    };
    var step = function (dir) {
      var card = team.querySelector('li');
      var w = card ? card.getBoundingClientRect().width + 16 : 300;
      var smooth = window.matchMedia('(prefers-reduced-motion: no-preference)').matches;
      team.scrollBy({ left: dir * w, behavior: smooth ? 'smooth' : 'auto' });
    };
    prev.addEventListener('click', function () { step(-1); });
    next.addEventListener('click', function () { step(1); });
    team.addEventListener('scroll', ends, { passive: true });
    window.addEventListener('resize', ends);
    ends();
  }

  /* Video erst nach Klick */
  var play = $('[data-video]');
  if (play) play.addEventListener('click', function () {
    var src = play.getAttribute('data-video');
    if (!src) { play.querySelector('small').textContent = 'Das Video folgt in Kürze.'; return; }
    var v = document.createElement('video');
    v.src = src; v.controls = true; v.autoplay = true; v.playsInline = true;
    v.setAttribute('aria-label', 'Video: So arbeitet das Lovino-Team');
    $('#stage').replaceChildren(v); v.focus();
  });
})();
