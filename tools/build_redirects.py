"""Erzeugt projekt/redirects.csv: alte URL -> neue URL, mit Bereich-Zuordnung für die Referenzen."""
import json, csv, sys
inv = json.load(open(sys.argv[1]))
new = {  # alter Slug: (neuer Slug, neuer Bereich)
 'spezial-anfertigung-holz-krohnleuchter-2': ('zentrales-notlichtsystem', 'Alarm'),
 'spezial-anfertigung-holz-krohnleuchter': ('holz-kronleuchter-spezialanfertigung', 'Umbau'),
 'neubau-mehrfamilienhaus': ('neubau-mehrfamilienhaus', 'Neubau'),
 'led-beleuchtung-rgb-garage': ('led-beleuchtung-rgb-garage', 'Umbau'),
 'led-beleuchtung-dachgeschoss-greuter-leuchten': ('led-beleuchtung-dachgeschoss', 'Umbau'),
 'ersetzen-verteilungen-privat-und-industrie': ('verteilungen-ersetzen', 'Umbau'),
 'autoladestationen-2': ('efh-japanischer-garten-beleuchtung', 'Umbau'),
 'autoladestationen': ('ladestationen', 'Umbau'),
 'videoueberwachnungs-projekte': ('videoueberwachung', 'Alarm'),
 'legionaerspfad-koenigsfelden': ('legionaerspfad-koenigsfelden', 'Umbau'),
 'wohnbaugenossenschaft-kornfeldstrasse-22-24-windisch': ('wohnbaugenossenschaft-kornfeldstrasse-windisch', 'Umbau'),
 'efh-muelligen': ('efh-muelligen', 'Umbau'),
 'sanierung-buerogebaeude-windisch': ('sanierung-buerogebaeude-windisch', 'Umbau'),
 'sanierung-efh-remigen': ('sanierung-efh-remigen', 'Umbau'),
 'neubau-terrassenhaeuser-niederrohrdorf': ('neubau-terrassenhaeuser-niederrohrdorf', 'Neubau'),
 'neubau-efh-langnau-am-albis': ('neubau-efh-langnau-am-albis', 'Neubau'),
 'efh-oberrohrdorf': ('efh-oberrohrdorf', 'Umbau'),
 'raiffeisen-bank-windisch': ('raiffeisen-bank-windisch', 'Neubau'),
}
rows = [('/', '/', '200', 'Start bleibt', ''), ('/impressum/', '/impressum/', '200', 'bleibt', ''),
        ('/datenschutzerklaerung/', '/datenschutz/', '301', 'neu nach revDSG', '')]
for c in ('autoladestation','beleuchtung','kommunikation','neubau','sanierungen','sicherheit','uncategorized'):
    tgt = {'sicherheit':'/alarm/','sanierungen':'/umbau/','autoladestation':'/umbau/e-mobilitaet/','beleuchtung':'/umbau/beleuchtung/','neubau':'/weitere-leistungen/','kommunikation':'/weitere-leistungen/'}.get(c,'/referenzen/')
    rows.append((f'/category/{c}/', tgt, '301', 'Kategorie', ''))
for p in inv['projects']:
    s, b = new[p['slug']]
    rows.append((f"/{p['slug']}/", f'/referenzen/{s}/', '301', p['title'], b))
rows += [('/wp-content/uploads/2019/03/Stelleninserat_LovinoElektro_2019.pdf', '/karriere/', '301', 'altes PDF', ''),
         ('/feed/', '/', '301', 'RSS', ''), ('/author/*', '/ueber-uns/', '301', 'Autor', '')]
w = csv.writer(open(sys.argv[2], 'w', newline=''))
w.writerow(['alt', 'neu', 'status', 'notiz', 'bereich_neu']); w.writerows(rows)
print(len(rows), 'Zeilen')
