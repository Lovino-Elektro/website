# Analyse: lovinoelektro.ch

Stand: 10.12.2026 · Quelle: Crawl der Live-Seite, WordPress-REST-API, Screenshots

## Ergebnis in Kürze

Die heutige Seite ist ein One-Pager aus 2018/19 mit 18 Referenzprojekten. Inhaltlich trägt sie: echtes Team mit Fotos, zwei Standorte, klare Kontaktdaten. Für Service, Umbau und Alarm fehlt fast alles: Es gibt keine eigene Seite pro Leistung, die Projektseiten haben keinen Text, und Alarm/Sicherheit kommt nur als Kategorie-Name vor. Die neue Seite muss deshalb Inhalte neu schreiben, bestehende Bilder und Teamtexte lassen sich übernehmen.

## Technik

| Punkt | Befund |
|---|---|
| CMS | WordPress, Elementor Pro 4.3, Theme mit Elementor-Header/Footer |
| SEO-Plugin | All in One SEO 5.0.2, Sitemap vorhanden |
| Tracking | Google Ads-Tag (AW-311068879), reCAPTCHA im Formular |
| Schriften | Barlow (Titel), Lato (Text), lokal über Elementor geladen |
| Formular | Elementor-Popup «Service Anfrage»: Name*, Telefon*, E-Mail, Nachricht*, bis 5 Fotos, Datenschutz-Checkbox |
| Seiten | Home (One-Pager), Impressum, Datenschutzerklärung |
| Beiträge | 18 Referenzprojekte (2018–2022), 6 Kategorien |
| Medien | 99 Dateien in der Mediathek + 12 weitere direkt eingebunden (Logo, Teamfotos, PDF) |

## Inhalte

**Startseite (949 Wörter):** Claim «persönlich, sympathisch, elektrisch», Text «Individuallösungen», Team (6 Personen + offene Stelle), Projekt-Raster mit Filter, Karriere (1 Stelle, 2 Lehrstellen, PDF-Inserat von 2019), Houzy-Partner, Öffnungszeiten, zwei Standorte.

**Referenzprojekte:** 18 Beiträge, praktisch nur Bildgalerien (0–15 Wörter Text). Kategorien: Beleuchtung (11), Sanierungen (7), Neubau (5), Sicherheit (3), Kommunikation (1), Autoladestation (1).

**Rechtliches:** Impressum ohne E-Mail und ohne UID. Datenschutzerklärung vom Februar 2019, also vor dem revidierten DSG (gültig seit 1.9.2023). Google Ads, reCAPTCHA und Formular-Upload sind darin nicht erwähnt.

Vollständige Texte: `content/pages/*.md`, `content/projects/*.md`, Inventar: `content/inventory.json`.

## Befunde

**Stärken**
- Echte Menschen: professionelle Porträts von 5 Teammitgliedern, persönliche Texte.
- Klare Kontaktdaten, Telefon im Header, Service-Anfrage mit Foto-Upload (gute Idee, bleibt).
- Referenzbilder aus echten Projekten, z. B. Verteilungen, Notlicht, Videoüberwachung.
- Marke mit Wiedererkennung: Orange-Grau-Logo mit Blitz.

**Schwächen**
- Kein Fokus: Service, Umbau und Alarm haben keine eigenen Seiten. Google findet für «Elektriker Störung Brugg» oder «Alarmanlage Windisch» keine passende Landingpage.
- Projektseiten ohne Text: kein Mehrwert für Besucher und Suchmaschinen.
- Logo «30 Jahre» veraltet (Gründung 1988 = 38 Jahre).
- Boxed-Layout mit grauen Flächen, Weiss auf Orange mit 3.3:1 unter dem WCAG-Minimum.
- Bilder klein (Slider 1140×400 px), für grosse Bildschirme zu schwach.
- Inhalte veraltet: «30 Jahre Berufserfahrung», Stelleninserat-PDF 2019, neuester Beitrag 2022.
- Im Test-Crawl blieben das Projekt-Raster und der Öffnungszeiten-Block leer (Lazy-Loading/JS). Im Browser prüfen.
- Kein E-Mail-Kontakt sichtbar, keine strukturierten Daten für LocalBusiness/Electrician.

## Gesicherte Rohdaten

| Ordner | Inhalt |
|---|---|
| `archive/mirror/` | Komplette Kopie: 21 Seiten, 551 Dateien, 50 MB (HTML, CSS, JS, Schriften, Bilder), offline lauffähig |
| `archive/api/` | Rohdaten aus der WP-REST-API (Seiten, Beiträge, Medien, Kategorien) |
| `archive/media/` | Alle 99 Originale der Mediathek in voller Auflösung |
| `archive/screenshots/` | Desktop- und Mobile-Screenshots von Start- und Projektseite |
| `content/` | Bereinigte Texte als Markdown + Inventar als JSON |
