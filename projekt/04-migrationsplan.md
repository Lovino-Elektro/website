# Migrationsplan: alte Seite → neue Seite

Stand: 10.12.2026 · Entwurf zur Freigabe

## Ergebnis

Die neue Seite wird rein KI-gebaut und flach: fertige HTML-Dateien und eine CSS-Datei aus diesem Repository, ohne Framework und ohne Build, Hosting in der Schweiz. Claude pflegt sie direkt. Bilder und Teamtexte übernehmen wir, Leistungstexte schreiben wir neu. Alle 31 alten URLs leiten per 301 auf die neue Struktur um. Aufwand bis Livegang: rund 4–6 Wochen, abhängig von Fotos und Textfreigaben.

## Was wir übernehmen

| Inhalt | Umgang | Ziel |
|---|---|---|
| Teamtexte und Porträts (5 Personen) | übernehmen, Texte kürzen und aktualisieren | /ueber-uns/, Startseite |
| Kontakt, Standorte, Öffnungszeiten | übernehmen | Header, /kontakt/, Footer |
| Service-Anfrage mit Foto-Upload | übernehmen, Feld «Anliegen» ergänzen | /kontakt/, /service/stoerung/ |
| Text «Individuallösungen» | Inhalt verteilen auf Service/Umbau | /service/, /umbau/ |
| Karriere (Stelle + 2 Lehrstellen) | übernehmen, PDF 2019 ersetzen durch Webseite | /karriere/ |
| 18 Referenzprojekte | übernehmen, je 60–120 Wörter Text ergänzen, neu Bereichen zuordnen | /referenzen/ |
| 99 + 12 Bilder | auswählen, als WebP/AVIF in 3 Grössen | überall |
| Houzy-Partner | übernehmen als Vertrauenselement | Vertrauensleiste |
| Impressum | übernehmen, E-Mail info@lovino-elektro.ch und UID ergänzen | /impressum/ |
| Datenschutzerklärung (2019) | neu schreiben nach revDSG | /datenschutz/ |
| Claim «persönlich, sympathisch, elektrisch» | behalten als Markenzeile im Footer/Über uns | – |

## Was neu entsteht

- 3 Bereichsseiten Service, Umbau, Alarm mit je 2–3 Leistungsseiten (ca. 12 neue Texte).
- Referenztexte: Ausgangslage, Lösung, Ort, Jahr.
- FAQ pro Bereich (z. B. «Was kostet ein Tableau-Ersatz?», «Brauche ich einen Sicherheitsnachweis?»).
- Strukturierte Daten `Electrician`/`LocalBusiness` für beide Standorte.
- Logo als SVG ohne «30 Jahre».

## Referenzen neu zugeordnet

| Bereich | Projekte |
|---|---|
| Umbau | Verteilungen ersetzen, LED Dachgeschoss, LED RGB Garage, Holz-Kronleuchter, EFH japanischer Garten, Ladestationen, Legionärspfad, WBG Kornfeldstrasse, Bürogebäude Windisch, EFH Remigen, EFH Mülligen, EFH Oberrohrdorf |
| Alarm | Zentrales Notlichtsystem, Videoüberwachung |
| Neubau | Mehrfamilienhaus, Terrassenhäuser Niederrohrdorf, EFH Langnau am Albis, Raiffeisen Windisch |
| Service | noch keine → 3–5 typische Serviceeinsätze dokumentieren |

Vollständige Liste mit alten und neuen URLs: `projekt/redirects.csv`.

## Ablauf

| Phase | Inhalt | Dauer | Ergebnis |
|---|---|---|---|
| 1 Freigabe | Variante, Style Guide, Sitemap entscheiden | 1 Woche | freigegebene Richtung |
| 2 Inhalte | Leistungstexte, Referenztexte, Fotoshooting | 2–3 Wochen | Texte + Bilder |
| 3 Bau | Statische HTML-Seiten, site.css, JSON-LD, sitemap.xml, llms.txt, Formular | 1–2 Wochen | Staging-Seite |
| 4 Prüfung | Inhalte, Mobile, Barrierefreiheit, Lighthouse ≥ 95, Formular-Test | 3–5 Tage | Abnahme |
| 5 Livegang | DNS, Redirects, Search Console, alte Seite archivieren | 1 Tag | neue Seite live |
| 6 Nachlauf | 404 beobachten, Rankings prüfen, Google-Profil anpassen | 4 Wochen | stabile Rankings |

## Technik-Optionen

| Option | Pflege | Vorteile | Nachteile |
|---|---|---|---|
| **A Flaches HTML, KI-gepflegt (entschieden)** | Claude ändert die HTML-Dateien im Repository | kein Build, keine Abhängigkeiten, kaum Unterhalt, maximal lesbar für Crawler | Header/Footer in jeder Datei, Änderungen laufen über Claude |
| A2 Astro statisch | Git/Claude | Komponenten für Wiederholtes | Build-Kette und Abhängigkeiten zu pflegen |
| B WordPress neu (Block-Theme, ohne Elementor) | gewohntes Backend | Team kennt WordPress | Updates, Plugins, Sicherheit, langsamer |
| C Baukasten (Webflow o. ä.) | visueller Editor | einfach | Abo-Kosten, Hosting ausserhalb CH, Lock-in |

## SEO beim Umzug

- 301-Weiterleitungen für alle alten URLs inkl. Kategorien.
- Titel/Beschreibungen pro Seite mit Ort und Leistung, z. B. «Elektriker Störung Windisch und Brugg | Lovino Elektro».
- Google-Unternehmensprofil (beide Standorte) mit neuer Struktur abgleichen.
- Sitemap in der Search Console neu einreichen.

## SEO und GEO

Konzept, Vorlagen und Checkliste: `05-seo-geo.md`, `06-seo-geo-checkliste.md`, `seo/`.

## Risiken

- Bildqualität: vorhandene Fotos sind klein. Ohne Shooting wirkt die neue Seite schwächer.
- Textfreigaben: 12+ neue Texte brauchen Inputs von Daniele Lovino.
- Erreichbarkeit: Es gibt keinen Notdienst. Die Seite verspricht nur Erreichbarkeit während der Bürozeiten.
- Google Ads: Konversions-Tracking nach dem Umzug neu einrichten, mit Cookie-Hinweis.
