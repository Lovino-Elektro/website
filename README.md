# Lovino Elektro – Website-Relaunch

Neue Website für die Lovino Elektro GmbH mit Fokus auf Service, Umbau und Alarm.

## Inhalt

| Ordner | Zweck |
|---|---|
| `archive/` | Sicherung der alten Seite lovinoelektro.ch (Mirror, WP-API-Rohdaten, Original-Bilder, Screenshots) |
| `content/` | Extrahierte Texte als Markdown, `inventory.json` mit allen Seiten, Projekten und Medien |
| `projekt/` | Projektunterlagen: Analyse, Style Guide, Struktur, Migrationsplan, Weiterleitungen |
| `docs/` | **Mockup der neuen Seite** (freigegebene Variante V3): `index.html`, `assets/site.css`, `assets/site.js`, Schriften, Bilder, robots.txt, llms.txt, sitemap.xml. Kein Build-Schritt, direkt auf GitHub Pages lauffähig |
| `prototype/` | Entscheidungsübersicht (`index.html`), drei Startseiten-Varianten (`v1`–`v3`), Design-Tokens |
| `tools/` | Skripte für Extraktion, Redirects, Bilder (`build_images.py`), Logo (`trace_logo.py`), Messung (`measure.js`), Prüfung (`audit.js`, `functest.js`), Screenshots (`shots.js`), gzip-Server (`serve-gzip.js`) |

## Hosting

GitHub Pages, gratis bei öffentlichem Repo, ohne GitHub Actions. Pages liefert den Ordner `docs/` des Branches `main` direkt aus: Settings → Pages → Deploy from a branch → `main` / `/docs`. Jeder Push auf `main` ist nach etwa einer Minute online. `docs/.nojekyll` schaltet die Jekyll-Verarbeitung ab. Für die eigene Domain kommt `docs/CNAME` mit `lovinoelektro.ch` dazu, sobald das DNS umgestellt wird.

Alte WordPress-Adressen leiten über Weiterleitungsseiten in `docs/` weiter (`python3 tools/build_redirects_html.py`, Quelle `projekt/redirects.csv`).

## Mockup ansehen

```bash
node tools/serve-gzip.js docs 8080
```

Dann http://127.0.0.1:8080 öffnen. Prüfbericht: `projekt/audit/ui-bibliotheken.md`.

## Prüfungen ausführen

axe-core muss lokal installiert sein (`npm i axe-core`), der Pfad zu `axe.min.js` geht als Variable `AXE` mit.

```bash
AXE=node_modules/axe-core/axe.min.js node tools/audit.js http://127.0.0.1:8080/index.html projekt/audit/screens/site-final
```

```bash
AXE=node_modules/axe-core/axe.min.js node tools/functest.js http://127.0.0.1:8080/index.html
```

```bash
node tools/measure.js projekt/audit/messwerte-site-gzip.json http://127.0.0.1:8080/index.html
```

## Prototyp ansehen

```bash
cd prototype && python3 -m http.server 8080
```

Dann http://localhost:8080 öffnen.

## Inhalte neu extrahieren

```bash
python3 tools/extract_content.py archive content
python3 tools/build_redirects.py content/inventory.json projekt/redirects.csv
```
