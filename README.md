# Lovino Elektro – Website-Relaunch

Neue Website für die Lovino Elektro GmbH mit Fokus auf Service, Umbau und Alarm.

## Inhalt

| Ordner | Zweck |
|---|---|
| `archive/` | Sicherung der alten Seite lovinoelektro.ch (Mirror, WP-API-Rohdaten, Original-Bilder, Screenshots) |
| `content/` | Extrahierte Texte als Markdown, `inventory.json` mit allen Seiten, Projekten und Medien |
| `docs/` | Analyse, Style Guide, Struktur, Migrationsplan, Weiterleitungen |
| `site/` | **Mockup der neuen Seite** (freigegebene Variante V3): `index.html`, `assets/site.css`, `assets/site.js`, Schriften, Bilder, robots.txt, llms.txt, sitemap.xml. Kein Build-Schritt, direkt auf GitHub Pages lauffähig |
| `prototype/` | Entscheidungsübersicht (`index.html`), drei Startseiten-Varianten (`v1`–`v3`), Design-Tokens |
| `tools/` | Skripte für Extraktion, Redirects, Bilder (`build_images.py`), Logo (`trace_logo.py`), Messung (`measure.js`), Prüfung (`audit.js`, `functest.js`), Screenshots (`shots.js`), gzip-Server (`serve-gzip.js`) |

## Hosting

GitHub Pages, gratis bei öffentlichem Repo. Der Workflow `.github/workflows/pages.yml` veröffentlicht bei jedem Push auf `main` nur den Ordner `site/`. Einmalig nötig: Settings → Pages → Source «GitHub Actions», danach Custom domain `lovinoelektro.ch` eintragen und «Enforce HTTPS» aktivieren.

Alte WordPress-Adressen leiten über Weiterleitungsseiten in `site/` weiter (`python3 tools/build_redirects_html.py`, Quelle `docs/redirects.csv`).

## Mockup ansehen

```bash
node tools/serve-gzip.js site 8080
```

Dann http://127.0.0.1:8080 öffnen. Prüfbericht: `docs/audit/ui-bibliotheken.md`.

## Prüfungen ausführen

axe-core muss lokal installiert sein (`npm i axe-core`), der Pfad zu `axe.min.js` geht als Variable `AXE` mit.

```bash
AXE=node_modules/axe-core/axe.min.js node tools/audit.js http://127.0.0.1:8080/index.html docs/audit/screens/site-final
```

```bash
AXE=node_modules/axe-core/axe.min.js node tools/functest.js http://127.0.0.1:8080/index.html
```

```bash
node tools/measure.js docs/audit/messwerte-site-gzip.json http://127.0.0.1:8080/index.html
```

## Prototyp ansehen

```bash
cd prototype && python3 -m http.server 8080
```

Dann http://localhost:8080 öffnen.

## Inhalte neu extrahieren

```bash
python3 tools/extract_content.py archive content
python3 tools/build_redirects.py content/inventory.json docs/redirects.csv
```
