# Lovino Elektro – Website-Relaunch

Neue Website für die Lovino Elektro GmbH mit Fokus auf Service, Umbau und Alarm.

## Inhalt

| Ordner | Zweck |
|---|---|
| `archive/` | Sicherung der alten Seite lovinoelektro.ch (Mirror, WP-API-Rohdaten, Original-Bilder, Screenshots) |
| `content/` | Extrahierte Texte als Markdown, `inventory.json` mit allen Seiten, Projekten und Medien |
| `docs/` | Analyse, Style Guide, Struktur, Migrationsplan, Weiterleitungen |
| `prototype/` | Entscheidungsübersicht (`index.html`), drei Startseiten-Varianten (`v1`–`v3`), Design-Tokens |
| `tools/` | Skripte für Extraktion und Redirect-Liste |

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
