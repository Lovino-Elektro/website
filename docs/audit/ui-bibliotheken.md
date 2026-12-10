# UI-Bibliotheken: Vergleich und Übernahme für Lovino Elektro

Stand: 10.12.2026 · Basis: Variante V3 «Familienbetrieb persönlich» (freigegeben)
Kennzeichnung: **[gemessen]** = per Playwright-Skript im Browser ermittelt · **[Code]** = nur am Quelltext oder an Regeldateien geprüft

## Quellenlage

| Quelle | Datei / Seite | Status |
|---|---|---|
| shadcn/ui | `skills/shadcn/SKILL.md` (Repo shadcn-ui/ui) | gelesen [Code] |
| Magic UI | `skills/magic-ui/SKILL.md` (im Repo-Root kein SKILL.md vorhanden, 404) | gelesen [Code] |
| Magic UI | `registry.json`, 258 Komponenten | ausgewertet [Code] |
| UI UX Pro Max | `README.md`, `src/ui-ux-pro-max/data/ux-guidelines.csv` (141 Regeln), `landing.csv` (34 Muster) | ausgewertet [Code] |
| untitledui.com | Startseite | gemessen; Tracker (Google, Cloudflare Insights, Affonso, jsDelivr) im Proxy blockiert |
| magicui.design | Startseite | gemessen; 70 Anfragen fehlgeschlagen (u. a. Tracker) |
| smoothui.dev | Startseite (www) | gemessen; 24 Anfragen fehlgeschlagen |
| retroui.io | Startseite (www) | **nicht messbar**: Cloudflare liefert eine 308-Weiterleitung auf sich selbst (Bot-Schutz) |
| reactbits.dev | Startseite | gemessen |
| ui.shadcn.com/docs/skills | Doku-Seite | gemessen |

Messaufbau: Chromium (Playwright), 1440 × 900, `networkidle` + 1,5 s, danach einmal ganz durchgescrollt. «Erstes Laden» = vor dem Scrollen, «gesamt» = nach dem Scrollen. Skript: `tools/measure.js`, Rohdaten: `docs/audit/messwerte.json`.

## Messwerte

| Seite | Höhe px | DOM | Anfragen erstes / gesamt | KB erstes / gesamt | Canvas / Video | H1 | Schriften | Knopf (Höhe, Radius, Grösse) | Regeln reduz. Bewegung |
|---|---|---|---|---|---|---|---|---|---|
| Untitled UI | 20 085 | 4 714 | 86 / 162 | 2 732 / 3 741 | 0 / 0 | 44 px, 600 | Inter | 46, 8px, 16px | 0 |
| Magic UI | 3 733 | 2 085 | 132 / 133 | 4 736 / 4 749 | 0 / 3 | 72 px, 600 | Geist | 32, 8px, 14px | 1 |
| SmoothUI | 11 731 | 2 062 | 101 / 156 | 6 171 / 6 900 | 3 / 0 | 52 px, 600 | Allo, ui-monospace | 36, 8px, 14px | 8 |
| Retro UI | – | – | – | – | – | – | – | – | nicht messbar |
| React Bits | 9 132 | 1 207 | 26 / 53 | 1 631 / 2 449 | 5 / 1 | 42 px, 500 | Geist | 36, 10px, 13px | 35 |
| shadcn Docs Skills | 2 449 | 1 033 | 329 / 329 | 55 119 / 55 119 | 0 / 0 | 30 px, 600 | Geist, Geist Mono | 32, 10px, 14px | 2 |
| lovinoelektro.ch (alt) | 8 552 | 873 | 103 / 103 | 6 924 / 6 924 | 0 / 0 | 40 px, 600 | Barlow, Lato | 39, 3px, 15px | 7 |
| **Lovino V3 (vorher)** | 8 961 | 458 | 19 / 30 | 977 / 1 968 | 0 / 0 | 84 px, 700 | Barlow Semi Condensed, Barlow | 51, 4px, 17px | 1 |

Alle Werte [gemessen]. Der Knopf ist jeweils der erste gefüllte Link oder Button im ersten Bildschirm; bei Magic UI und shadcn ist das die Suchleiste.

**Prüfung Lovino V3 vorher** [gemessen, `tools/audit.js`]:

| Prüfung | Ergebnis |
|---|---|
| axe (WCAG 2.2 AA + Best Practice) | 2 Verstösse: color-contrast (2 Elemente), landmark-complementary-is-top-level (1) |
| axe mit reduzierter Bewegung | 2 Verstösse, dieselben |
| Tastatur | 41 Halte, alle mit Fokusrahmen, 1 Halt verdeckt (Skip-Link unter dem Header) |
| 11 Breiten 320–1920 | Überlauf bei 320 px |
| Zielgrösse < 24 px | 1 Element |
| Erstes Laden | 977 KB, davon Logo-PNG 268 KB und zwei Bilder unterhalb des ersten Bildschirms 316 KB |

## Neu umgesetzt

Folgt nach Freigabe der Vorschläge.

## Prüfliste

Folgt nach der Umsetzung.

## Bewusst nicht übernommen

Folgt nach der Umsetzung.

## Offen

Folgt nach der Umsetzung.
