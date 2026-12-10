"""Erzeugt Weiterleitungsseiten für alte WordPress-Adressen in docs/ (GitHub Pages kennt keine Server-Weiterleitungen).
Ziele zeigen auf die heutige Startseite mit Anker; sobald Unterseiten existieren, hier die Zuordnung anpassen."""
import csv, pathlib, html
SITE = pathlib.Path('docs'); BASE = 'https://lovinoelektro.ch'
def target(neu, bereich):
    if neu.startswith('/impressum'): return '/impressum.html'
    if neu.startswith('/datenschutz'): return '/datenschutz.html'
    if neu.startswith('/karriere'): return '/#karriere'
    if neu.startswith('/ueber-uns'): return '/#team'
    if neu.startswith('/referenzen'): return '/#referenzen'
    if neu.startswith('/alarm'): return '/#alarm'
    if neu.startswith('/umbau'): return '/#umbau'
    if neu.startswith('/weitere-leistungen'): return '/#service'
    return '/'
n = 0; skipped = []
for r in csv.DictReader(open('projekt/redirects.csv', encoding='utf-8')):
    alt = r['alt']
    if r['status'] != '301' or '*' in alt or not alt.endswith('/') or alt == '/':
        if r['status'] == '301': skipped.append(alt)
        continue
    to = target(r['neu'], r['bereich_neu'])
    d = SITE / alt.strip('/'); d.mkdir(parents=True, exist_ok=True)
    url = html.escape(BASE + to)
    (d / 'index.html').write_text(f'''<!DOCTYPE html>
<html lang="de-CH"><head><meta charset="utf-8"><title>Weiterleitung | Lovino Elektro</title>
<meta name="robots" content="noindex"><link rel="canonical" href="{url}">
<meta http-equiv="refresh" content="0; url={html.escape(to)}"></head>
<body><p>Diese Seite ist umgezogen: <a href="{html.escape(to)}">{url}</a></p></body></html>
''', encoding='utf-8'); n += 1
print(n, 'Weiterleitungen; nicht abbildbar:', skipped)
