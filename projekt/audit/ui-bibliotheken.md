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

Messaufbau: Chromium (Playwright), 1440 × 900, `networkidle` + 1,5 s, danach einmal ganz durchgescrollt. «Erstes Laden» = vor dem Scrollen, «gesamt» = nach dem Scrollen. Skript: `tools/measure.js`, Rohdaten: `projekt/audit/messwerte.json`.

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

Mockup in `docs/` (eine HTML-Datei, `assets/site.css`, `assets/site.js`, kein Build-Schritt). Aufbau auf V3.

| Nr. | Änderung | Herkunft | Nachweis |
|---|---|---|---|
| 1 | Die drei Bereiche Service, Umbau und Alarm als grosse Knopfzeilen im ersten Bildschirm; auf Mobil direkt unter dem H1, auch in der Tab-Reihenfolge | UI UX Pro Max `landing.csv` (Hero mit primärer Aktion über dem Falz) | [gemessen] Screenshot 390 und 1440 px |
| 2 | Anfrage in zwei Klicks: Kachel öffnet nativen `<dialog>` mit vorgewähltem Bereich, Senden | shadcn/ui Dialog-Muster, ohne Bibliothek nachgebaut | [gemessen] Funktionstest: Bereich «Alarm» vorgewählt, Fokus im Namensfeld |
| 3 | Formular nach Regelwerk: Fehler unter dem Feld, Zusammenfassung oben mit Fokus, Ladezustand, Erfolgsansicht, Eingaben bleiben | UI UX Pro Max Regeln 33, 55, 61, 109, 131, 133 | [gemessen] Funktionstest |
| 4 | Versand ohne Server: vorbefüllte E-Mail an info@lovino-elektro.ch (mailto), passend zu GitHub Pages | Entscheid Hosting GitHub Pages | [gemessen] Erfolgsansicht; Öffnen des Mailprogramms nur manuell prüfbar |
| 5 | Kompakter Sticky-Header 72 px, Skip-Link über dem Header, `scroll-padding-top` | UI UX Pro Max Regeln 2, 45, 100 | [gemessen] 0 verdeckte Fokus-Halte |
| 6 | Mobile Leiste unten mit «Anrufen» und «Anfrage» (bis 720 px) | UI UX Pro Max Regel 105, `landing.csv` (Sticky-CTA) | [gemessen] sichtbar bei 390 px |
| 7 | Referenz-Mosaik mit Filterknöpfen (`aria-pressed`) und Live-Zählung, einmal auf der Seite | Magic UI Bento Grid (registry.json), ohne Bibliothek | [gemessen] Filter «Alarm» → 2 Projekte |
| 8 | Team als Wischkarten (scroll-snap) mit Vor/Zurück-Knöpfen, einmal auf der Seite | UI UX Pro Max Regel 103 (Alternative zum Ziehen) | [gemessen] Knopf scrollt die Liste |
| 9 | Video-Bühne mit Standbild, lädt erst nach Klick; bis zur Lieferung eines Videos Hinweis «Das Video folgt in Kürze.» | UI UX Pro Max Regel 96 | [gemessen] 0 Videoanfragen beim Laden |
| 10 | Bewegung nur beim Laden (Hero-Text) und als Rückmeldung (Hover, Dialog, Spinner), alles in `prefers-reduced-motion: no-preference` | Vorgabe Brief, UI UX Pro Max Regeln 7, 9, 99 | [gemessen] axe mit reduzierter Bewegung: 0 |
| 11 | Erstlast unter 250 KB: Logo als SVG statt PNG (268 KB → 7 KB gzip), Schriften lokal als Latin-1-Teilmengen (3 × 18 KB), WebP mit srcset, Lazy Loading | Vorgabe Brief | [gemessen] 205 KB gzip |
| 12 | Logo neu als SVG aus dem Original vektorisiert, ohne «30 Jahre»-Siegel; daneben «seit 1988» | Auftrag | [gemessen] Sichtprüfung |
| 13 | Cookie-Banner: Google Ads (AW-311068879) lädt erst nach «Akzeptieren»; «Ablehnen» gleich gross; «Cookie-Einstellungen» im Footer; Conversion auf Anruf und Formular nur mit Zustimmung | Auftrag, Entscheid Ads mit Konversion | [gemessen] 0 Google-Anfragen vor und nach Ablehnen, 1 nach Akzeptieren |
| 14 | Aktiver Abschnitt in der Navigation (`aria-current="location"`) | UI UX Pro Max Regel 3 | [Code] |
| 15 | Impressum und Datenschutzerklärung (Entwurf nach DSG, Google Ads mit Einwilligung) als eigene Seiten | Unabhängige Prüfung, Befund 1 | [gemessen] axe 0 |

### Messwerte nachher

| Seite | Höhe px | DOM | Anfragen erstes / gesamt | KB erstes / gesamt | Canvas / Video | H1 | Schriften | Knopf (Höhe, Radius, Grösse) | Regeln reduz. Bewegung |
|---|---|---|---|---|---|---|---|---|---|
| Lovino V3 (vorher) | 8 961 | 458 | 19 / 30 | 977 / 1 968 | 0 / 0 | 84 px, 700 | Barlow Semi Condensed, Barlow | 51, 4px, 17px | 1 |
| **Lovino Mockup (nachher), gzip** | 9 357 | 541 | 14 / 15 | **205 / 228** | 0 / 0 | 56 px, 700 | Barlow Semi Condensed, Barlow (lokal) | 48, 6px, 17px | 5 |
| Lovino Mockup, ungezippt | 9 357 | 541 | 14 / 15 | 267 / 290 | 0 / 0 | 56 px, 700 | wie oben | wie oben | 5 |

Alle Werte [gemessen], `tools/measure.js`, Rohdaten `projekt/audit/messwerte-site-gzip.json`. GitHub Pages liefert HTML, CSS, JS und SVG gzip-komprimiert aus; `tools/serve-gzip.js` bildet das lokal nach. Chrome lädt Lazy-Bilder bereits rund 1250 px vor dem Sichtbereich, deshalb zählen zwei Kapitelfotos zur Erstlast. Der Wert «Knopf» der Messung erfasst den Skip-Link (51 px); die Aktionsknöpfe sind 48 px hoch.

**Prüfung nachher** [gemessen, `tools/audit.js` und `tools/functest.js`, Rohdaten `projekt/audit/screens/site-final.json`, `projekt/audit/funktionstest.json`]:

| Prüfung | Vorher (V3) | Nachher |
|---|---|---|
| axe (WCAG 2.2 AA + Best Practice) | 2 Verstösse | **0** |
| axe mit reduzierter Bewegung | 2 Verstösse | **0** |
| axe im offenen Dialog, leer und mit Fehlern | – | **0** |
| Tastatur 1440 px: Halte / ohne Fokusrahmen / nicht sichtbar / verdeckt | 41 / 0 / – / 1 | **60 / 0 / 0 / 0** |
| Tastatur 390 px, mit Cookie-Banner | – | **50 / 0 / 0 / 0** |
| Impressum, Datenschutz: axe, Tastatur, Breiten | – | **0 Befunde** |
| 11 Breiten 320–1920 px, Überlauf | bei 320 px | **keiner** |
| Ziele unter 24 px | 1 | **0** |
| Konsolenfehler | – | 0 (ausser dem im Proxy blockierten Google-Tag nach «Akzeptieren», erwartet) |

Korrekturen während der Prüfung: Überlauf durch die schräge orange Fläche (`overflow-x: clip` am Hero), Überlauf der Faktenleiste bei 320 px, Footer-Links unter 24 px, verzerrtes Porträt, Kacheln auf Mobil unter dem Falz, Fehlertexte dauerhaft per `aria-describedby` verknüpft (jetzt nur bei Fehler). Das Audit-Skript wartet jetzt das sanfte Scrollen ab und prüft Verdeckung per `elementFromPoint`.

### Unabhängige Prüfung

Ein zweiter Agent hat Code und Seite ohne Kenntnis meiner Ergebnisse geprüft (27 Befunde). Umgesetzt und mit `tools/functest.js` oder `tools/audit.js` nachgemessen [gemessen], sonst [Code]:

| Befund | Massnahme |
|---|---|
| Impressum und Datenschutz fehlen (404) | Beide Seiten angelegt, in der Sitemap; Datenschutz als Entwurf markiert [gemessen] |
| Doppelversand per zweimal Enter | Sperre während des Sendens: 2 Absendungen, 1 Versand [gemessen] |
| Fokus unter mobiler Leiste und Cookie-Banner | scroll-padding unten nach Höhe von Leiste und Banner, Platz am Seitenende; Tastaturtest jetzt auch bei 390 px mit Banner: 0 verdeckt [gemessen] |
| Mobilmenü: Fokus springt am Menü vorbei, bleibt offen | Fokus auf den ersten Link, Schliessen bei Klick daneben und ab 1081 px [gemessen] |
| Fehlerzusammenfassung bleibt nach Korrektur | Verschwindet, sobald kein Feld mehr fehlerhaft ist, und beim Öffnen [gemessen] |
| Dialog schliesst beim Markieren mit Loslassen ausserhalb | Schliessen nur, wenn Drücken und Loslassen auf dem Hintergrund [gemessen] |
| Ladezustand nur visuell | Knopftext «E-Mail wird vorbereitet …», Fokus auf die Überschrift der Erfolgsmeldung [gemessen] |
| Neue Anfrage nach Erfolg enthält alte Werte | Formular wird nach Erfolg beim nächsten Öffnen geleert [gemessen] |
| Ablehnen schwächer gestaltet als Akzeptieren | Beide Knöpfe gleicher Stil und gleiche Breite [Code] |
| Widerruf lässt Google-Cookies stehen; Zustimmung hängt an localStorage | `_gcl`, `_ga`, `_gid` werden gelöscht; Zustimmung zusätzlich im Speicher der Seite [Code] |
| Übergänge ausserhalb von reduced-motion | Alle `transition` und Hover-Transformationen in `no-preference` verschoben [Code] |
| Bildunterschriften im Mosaik an hellen Stellen 2,3:1 | Verlauf ab 30 % mit 82–92 % Deckung [Code] |
| `aria-label` auf `div`, Logo-Link mit abweichendem Namen | Leiste als `nav`, Logo-Link ohne `aria-label`, Ziel Startseite [gemessen] axe 0 |
| Telefon zwischen 721 und 1080 px nicht sichtbar | Mobile Leiste bis 1080 px [Code] |
| Team-Pfeile an den Enden aktiv | `disabled` am Anfang und Ende [gemessen] |
| Videohinweis ohne Ansage | `aria-live` am Hinweis [Code] |
| Schema: Christine Lovino fehlt, kein og:image | Person ergänzt, og:image gesetzt [Code] |
| Unbelegte Aussagen | «Die meisten Störungen beim ersten Besuch» entfernt; Houzy nur als «Partnerbetrieb» [Code] |
| Header leicht durchscheinend | Deckend weiss [Code] |

Nicht umgesetzt: Domain-Unterschied lovinoelektro.ch (Website) und lovino-elektro.ch (E-Mail) ist so vorgegeben; «ein bis zwei Lernende» stammt von der alten Seite und ist beim Kunden zu bestätigen; Conversion-Labels fehlen weiterhin (siehe Offen).

Screenshots: `projekt/audit/screens/site-desktop-start.jpg`, `site-desktop-ganz.jpg`, `site-mobil-start.jpg`, `site-mobil-ganz.jpg`.

## Prüfliste

UI UX Pro Max, `ux-guidelines.csv`, Punkt für Punkt.

Geprüft: 131 Regeln (Plattform Web und All). Ergebnis: 96 erfüllt, 3 teilweise, 1 offen, 31 nicht anwendbar. Mobil- und VisionOS-Regeln (10) entfallen.

| Nr. | Bereich | Regel | Schwere | Ergebnis | Nachweis | Beleg |
|---|---|---|---|---|---|---|
| 1 | Navigation | Smooth Scroll | High | erfüllt | [Code] | scroll-behavior: smooth, nur bei no-preference |
| 2 | Navigation | Sticky Navigation | Medium | erfüllt | [gemessen] | scroll-padding oben (Header) und unten (mobile Leiste, Cookie-Banner); 0 verdeckte Fokus-Halte bei 1440 und 390 px |
| 3 | Navigation | Active State | Medium | erfüllt | [Code] | aria-current per IntersectionObserver, Unterstrich in Markenfarbe |
| 5 | Navigation | Deep Linking | Medium | teilweise | [Code] | Abschnitte per Anker verlinkbar; Dialog ohne eigene URL |
| 6 | Navigation | Breadcrumbs | Low | n. a. | [Code] | One-Pager ohne Ebenen |
| 7 | Animation | Excessive Motion | High | erfüllt | [Code] | Nur Hero-Text beim Laden, Hover-Hub der Kacheln, Dialog-Einblendung |
| 8 | Animation | Duration Timing | Medium | erfüllt | [Code] | Dauern 0,2–0,45 s, ein Easing-Token |
| 9 | Animation | Reduced Motion | High | erfüllt | [gemessen] | axe mit reduzierter Bewegung: 0; Animationen nur in no-preference |
| 10 | Animation | Loading States | High | erfüllt | [gemessen] | Spinner und aria-busy am Sendeknopf |
| 11 | Animation | Hover vs Tap | High | erfüllt | [Code] | Alle Aktionen per Klick; Hover nur Zusatz |
| 12 | Animation | Continuous Animation | Medium | erfüllt | [Code] | Dauerschleife nur beim Spinner |
| 13 | Animation | Transform Performance | Medium | erfüllt | [Code] | Nur transform und opacity animiert |
| 14 | Animation | Easing Functions | Low | erfüllt | [Code] | ease-out beim Erscheinen |
| 15 | Layout | Z-Index Management | High | erfüllt | [Code] | Skala 30/40/50 (Header, Leiste, Dialog), Skip-Link 100 |
| 16 | Layout | Overflow Hidden | Medium | erfüllt | [gemessen] | 11 Breiten ohne Überlauf |
| 17 | Layout | Fixed Positioning | Medium | erfüllt | [Code] | Mobile Leiste mit safe-area-inset; Cookie-Banner darüber |
| 18 | Layout | Stacking Context | Medium | erfüllt | [Code] | Schräge Fläche mit z-index −1 im eigenen Kontext |
| 19 | Layout | Content Jumping | High | erfüllt | [Code] | width/height an allen Bildern, Schriften mit swap und Preload |
| 20 | Layout | Viewport Units | Medium | erfüllt | [Code] | Dialog max-height 100dvh − 24 px |
| 21 | Layout | Container Width | Medium | erfüllt | [Code] | Fliesstext max. 66ch |
| 28 | Interaction | Focus States | High | erfüllt | [gemessen] | 60 (1440 px) und 50 (390 px) Halte, alle mit Fokusrahmen, auch im Dialog |
| 29 | Interaction | Hover States | Medium | erfüllt | [Code] | cursor: pointer und Farbwechsel |
| 30 | Interaction | Active States | Medium | erfüllt | [Code] | :active-Zustand an Knöpfen |
| 31 | Interaction | Disabled States | Medium | n. a. | [Code] | Keine deaktivierten Steuerelemente |
| 32 | Interaction | Loading Buttons | High | erfüllt | [gemessen] | aria-busy, pointer-events: none während des Sendens |
| 33 | Interaction | Error Feedback | High | erfüllt | [gemessen] | Fehler direkt unter dem Feld |
| 34 | Interaction | Success Feedback | Medium | erfüllt | [gemessen] | Erfolgsansicht mit Fokus |
| 35 | Interaction | Confirmation Dialogs | High | n. a. | [Code] | Keine irreversiblen Aktionen |
| 36 | Accessibility | Color Contrast | High | erfüllt | [gemessen] | axe color-contrast: 0, auch im Dialog |
| 37 | Accessibility | Color Only | High | erfüllt | [Code] | Fehler mit Text und Rahmen; Filter mit aria-pressed und Füllung |
| 38 | Accessibility | Alt Text | High | erfüllt | [gemessen] | axe image-alt: 0; dekorative Porträts mit alt="" |
| 39 | Accessibility | Heading Hierarchy | Medium | erfüllt | [gemessen] | h1 → h2 → h3 ohne Sprung (axe heading-order: 0) |
| 40 | Accessibility | ARIA Labels | High | erfüllt | [gemessen] | Icon-Knöpfe mit aria-label (Menü, Pfeile, Schliessen) |
| 41 | Accessibility | Keyboard Navigation | High | erfüllt | [gemessen] | Kacheln stehen im HTML direkt nach dem H1, Reihenfolge = Anzeige |
| 42 | Accessibility | Screen Reader | Medium | erfüllt | [gemessen] | header/nav/main/footer, dialog, details, Listen |
| 43 | Accessibility | Form Labels | High | erfüllt | [gemessen] | label for an jedem Feld |
| 44 | Accessibility | Error Messages | High | erfüllt | [gemessen] | Zusammenfassung mit role=alert |
| 45 | Accessibility | Skip Links | Medium | erfüllt | [gemessen] | Skip-Link sichtbar über dem Header |
| 46 | Performance | Image Optimization | High | erfüllt | [gemessen] | WebP, srcset, 30–45 KB pro grossem Bild |
| 47 | Performance | Lazy Loading | Medium | erfüllt | [gemessen] | loading=lazy unterhalb des ersten Bildschirms |
| 48 | Performance | Code Splitting | Medium | n. a. | [Code] | Ein Skript mit 2,5 KB gzip |
| 49 | Performance | Caching | Medium | offen | [Code] | GitHub Pages setzt Cache-Header selbst (10 min) |
| 50 | Performance | Font Loading | Medium | erfüllt | [Code] | font-display: swap, zwei Schnitte vorgeladen |
| 51 | Performance | Third Party Scripts | Medium | erfüllt | [gemessen] | site.js mit defer; Google erst nach Zustimmung |
| 52 | Performance | Bundle Size | Medium | erfüllt | [gemessen] | Erstlast 205 KB gzip, gesamt 228 KB |
| 53 | Performance | Render Blocking | Medium | erfüllt | [Code] | Ein CSS mit 6 KB gzip, kein Inline-Bedarf |
| 54 | Forms | Input Labels | High | erfüllt | [Code] | Label sichtbar über jedem Feld |
| 55 | Forms | Error Placement | High | erfüllt | [gemessen] | Fehler unter dem Feld, aria-describedby nur bei Fehler |
| 56 | Forms | Inline Validation | Medium | erfüllt | [Code] | Prüfung beim Verlassen, wenn etwas eingegeben wurde |
| 57 | Forms | Input Types | Medium | erfüllt | [Code] | type=tel für Telefon |
| 58 | Forms | Autofill Support | Medium | erfüllt | [Code] | autocomplete name, tel, address-level2 |
| 59 | Forms | Required Indicators | Medium | erfüllt | [Code] | Stern und Hinweis im Dialogkopf |
| 60 | Forms | Password Visibility | Medium | n. a. | [Code] | Kein Passwortfeld |
| 61 | Forms | Submit Feedback | High | erfüllt | [gemessen] | Laden → Erfolg geprüft im Funktionstest |
| 62 | Forms | Input Affordance | Medium | erfüllt | [Code] | Rahmen 1,5 px, eigene Füllung |
| 64 | Responsive | Mobile First | Medium | teilweise | [Code] | Desktop-Basis mit max-width-Brüchen; Ergebnis in allen Breiten geprüft |
| 65 | Responsive | Breakpoint Testing | Medium | erfüllt | [gemessen] | 320–1920 px, 11 Breiten |
| 66 | Responsive | Touch Friendly | High | erfüllt | [gemessen] | 0 Ziele unter 24 px; Knöpfe 48 px |
| 67 | Responsive | Readable Font Size | High | erfüllt | [Code] | Fliesstext 17 px |
| 68 | Responsive | Viewport Meta | High | erfüllt | [Code] | viewport-Meta gesetzt |
| 69 | Responsive | Horizontal Scroll | High | erfüllt | [gemessen] | Kein horizontaler Überlauf |
| 70 | Responsive | Image Scaling | Medium | erfüllt | [Code] | img max-width: 100 % |
| 71 | Responsive | Table Handling | Medium | n. a. | [Code] | Keine Tabellen |
| 72 | Typography | Line Height | Medium | erfüllt | [Code] | Fliesstext line-height 1.6 |
| 73 | Typography | Line Length | Medium | erfüllt | [Code] | 66ch |
| 74 | Typography | Font Size Scale | Medium | erfüllt | [Code] | clamp-Skala für Überschriften |
| 75 | Typography | Font Loading | Medium | erfüllt | [Code] | Fallback Arial / Arial Narrow |
| 76 | Typography | Contrast Readability | High | erfüllt | [gemessen] | Text #1d1e20 auf Weiss |
| 77 | Typography | Heading Clarity | Medium | erfüllt | [Code] | Barlow Semi Condensed 700 vs. Barlow 400 |
| 78 | Feedback | Loading Indicators | High | erfüllt | [gemessen] | Spinner im Knopf, Layout bleibt stehen |
| 79 | Feedback | Empty States | Medium | n. a. | [Code] | Filter liefern nie 0 Treffer |
| 80 | Feedback | Error Recovery | Medium | erfüllt | [Code] | Erfolgsseite nennt E-Mail und Telefon als Ausweg |
| 81 | Feedback | Progress Indicators | Medium | n. a. | [Code] | Einstufiges Formular |
| 82 | Feedback | Toast Notifications | Medium | n. a. | [Code] | Keine Toasts |
| 83 | Feedback | Confirmation Messages | Medium | erfüllt | [gemessen] | Erfolgsansicht |
| 84 | Content | Truncation | Medium | n. a. | [Code] | Keine Kürzungen |
| 85 | Content | Date Formatting | Low | n. a. | [Code] | Keine dynamischen Daten |
| 86 | Content | Number Formatting | Low | erfüllt | [Code] | Telefon im Schweizer Format |
| 87 | Content | Placeholder Content | Low | erfüllt | [Code] | Nur echte Inhalte der Firma |
| 88 | Onboarding | User Freedom | Medium | n. a. | [Code] | Kein Onboarding |
| 89 | Search | Autocomplete | Medium | n. a. | [Code] | Keine Suche |
| 90 | Search | No Results | Medium | n. a. | [Code] | Keine Suche |
| 91 | Data Entry | Bulk Actions | Low | n. a. | [Code] | Keine Datenerfassung |
| 92 | AI Interaction | Disclaimer | High | n. a. | [Code] | Keine KI-Inhalte für Besucher |
| 93 | AI Interaction | Streaming | Medium | n. a. | [Code] | Keine KI-Inhalte für Besucher |
| 96 | Sustainability | Auto-Play Video | Medium | erfüllt | [gemessen] | Video nur nach Klick, kein Autoplay |
| 97 | Sustainability | Asset Weight | Medium | erfüllt | [Code] | Keine 3D-Modelle; Bilder komprimiert |
| 98 | AI Interaction | Feedback Loop | Low | n. a. | [Code] | Keine KI-Inhalte |
| 99 | Accessibility | Motion Sensitivity | High | erfüllt | [gemessen] | Endzustand sofort sichtbar bei reduce |
| 100 | Accessibility | Focus Not Obscured (Minimum) | High | erfüllt | [gemessen] | 0 verdeckte Halte bei 1440 und 390 px, Banner sichtbar |
| 101 | Accessibility | Focus Not Obscured (Enhanced) | Medium | erfüllt | [gemessen] | Ganzes Element sichtbar (elementFromPoint geprüft) |
| 102 | Accessibility | Focus Appearance | Medium | erfüllt | [Code] | Fokusrahmen 3 px, Kontrast über 3:1 |
| 103 | Accessibility | Dragging Movements | High | erfüllt | [gemessen] | Team-Liste mit Vor/Zurück-Knöpfen |
| 104 | Accessibility | Target Size (Minimum) | High | erfüllt | [gemessen] | 0 Ziele unter 24 px |
| 105 | Accessibility | Consistent Help | Medium | erfüllt | [Code] | Telefon im Header, mobile Leiste, Kontaktbereich |
| 106 | Forms | Redundant Entry | Medium | erfüllt | [gemessen] | Eingaben bleiben beim Schliessen erhalten |
| 107 | Security / Accessibility | Accessible Authentication (Minimum) | Critical | n. a. | [Code] | Kein Login |
| 108 | Animation | Auto-Rotating Content Controls | High | n. a. | [Code] | Kein Karussell mit Autoplay |
| 109 | Forms / Accessibility | Focusable Error Summary | High | erfüllt | [gemessen] | Zusammenfassung oben, erhält Fokus, Links springen ins Feld |
| 110 | Typography | Heading Line Balance | Medium | erfüllt | [Code] | H1 mit max. Breite, natürlicher Umbruch |
| 111 | Layout | Long Token Wrapping | High | erfüllt | [gemessen] | overflow-wrap in Faktenleiste; 320 px ohne Überlauf |
| 112 | Accessibility | Text Reflow and Spacing | Critical | erfüllt | [Code] | rem-Grössen, unitless line-height |
| 113 | Content | Essential Text Truncation | Critical | erfüllt | [Code] | Keine abgeschnittenen Pflichttexte |
| 114 | Content | Compact Label Semantics | High | erfüllt | [Code] | Tags in Stellenkarten als span (statisch) |
| 115 | Layout | Chip Collection Reflow | High | erfüllt | [gemessen] | Filter brechen um (flex-wrap) |
| 116 | Content | Compact Label Overflow | High | erfüllt | [Code] | Keine unberechenbaren Labelwerte |
| 117 | Accessibility | Compact Control Semantics | Critical | erfüllt | [gemessen] | Filter als button mit aria-pressed |
| 118 | Accessibility | Contextual Live Badge Updates | High | erfüllt | [gemessen] | Projektzahl in aria-live=polite |
| 119 | Animation | Cancellable State Transitions | High | erfüllt | [Code] | scrollBy ersetzt laufende Bewegung |
| 120 | Forms | IME Composition Enter | High | erfüllt | [Code] | Kein eigener Enter-Handler |
| 121 | Maps | Map Attribution Visible | Critical | n. a. | [Code] | Keine eingebettete Karte (nur Link) |
| 122 | Maps | Map Text Alternative | Critical | n. a. | [Code] | Keine Karte |
| 123 | Maps | Map Keyboard and Non-Drag Navigation | High | n. a. | [Code] | Keine Karte |
| 124 | Maps | Map Symbology Not Color Alone | High | n. a. | [Code] | Keine Karte |
| 125 | Maps | Normalized Choropleth Map | High | n. a. | [Code] | Keine Karte |
| 126 | Maps | Perceptual Map Color Ramps | High | n. a. | [Code] | Keine Karte |
| 127 | Maps | Safe Map Popup Content | High | n. a. | [Code] | Keine Karte |
| 128 | Maps | Cluster Dense Map Points | Medium | n. a. | [Code] | Keine Karte |
| 129 | Maps | Large Geodata as Vector Tiles | Medium | n. a. | [Code] | Keine Karte |
| 130 | Maps | Map Camera Reduced Motion | Medium | n. a. | [Code] | Keine Karte |
| 131 | Forms | Clear Errors After Correction | High | erfüllt | [gemessen] | Fehler verschwindet bei Korrektur (input-Ereignis) |
| 132 | Forms | Premature Validation | Medium | erfüllt | [Code] | Keine Prüfung vor der ersten Eingabe |
| 133 | Forms | Preserve Input After Failed Submit | High | erfüllt | [gemessen] | Werte bleiben nach Fehlversuch und nach Erfolg |
| 134 | Forms | Submit Button Not Pre-Disabled | Medium | erfüllt | [Code] | Sendeknopf nie vorab deaktiviert |
| 135 | Forms | Unsaved Changes Warning | High | teilweise | [Code] | Schliessen verwirft nichts, Werte bleiben; keine Warnung beim Verlassen der Seite |
| 136 | Forms | Forgiving Input Formats | Medium | erfüllt | [Code] | Telefon: nur Ziffern gezählt; Namen getrimmt |
| 137 | Forms | Never Block Paste | Medium | erfüllt | [Code] | Einfügen nirgends gesperrt |
| 138 | Feedback | Persistent Error Messages | High | erfüllt | [Code] | Fehler bleiben bis zur Korrektur |
| 139 | Feedback | Actionable Error Messages | Medium | erfüllt | [Code] | Fehlertexte nennen das Feld und die Lösung |
| 140 | Interaction | Undo for Reversible Actions | Medium | n. a. | [Code] | Keine Aktionen zum Rückgängigmachen |
| 141 | Accessibility | Modal Dialog Focus | High | erfüllt | [gemessen] | Fokus ins Namensfeld, native Fokusfalle von dialog, Rückkehr zum Auslöser |

## Bewusst nicht übernommen

| Muster | Quelle | Grund |
|---|---|---|
| WebGL- und Canvas-Hintergründe (Aurora, Particles, Grid-Beams) | React Bits (5 Canvas gemessen), SmoothUI (3 Canvas), Magic UI registry | Vorgabe Brief; kostet Ladezeit und Akku ohne Nutzen für eine Anfrage |
| Eigener Cursor, Splash-Cursor | React Bits, Magic UI | Vorgabe Brief; stört Bedienung |
| Neon, Regenbogen, Shimmer-Button, Animated Gradient Text | Magic UI registry | Vorgabe Brief; passt nicht zu einem Handwerksbetrieb |
| Konfetti | Magic UI registry | Vorgabe Brief |
| Scroll-Stack, Sticky-Scroll-Reveal | React Bits | Vorgabe Brief; verlangsamt das Lesen |
| Autoplay-Videos im ersten Bildschirm | Magic UI (3 Videos gemessen) | 4,7 MB Erstlast bei Magic UI; Video bei uns nur nach Klick |
| Marquee mit Kundenlogos | Magic UI registry | Keine Kundenlogos vorhanden; Dauerbewegung |
| Number Ticker (hochzählende Zahlen) | Magic UI registry | Zahlen noch nicht geliefert; Bewegung ohne Rückmeldefunktion |
| Kundenzitate | `landing.csv` (Social Proof) | Entscheid «Zitate: Nein» |
| React, Tailwind, Radix, shadcn-CLI | shadcn/ui SKILL.md | Entscheid flache, wartungsarme Seite ohne Build-Schritt |
| Google Fonts per CDN | Prototyp V3 | Datenschutz und Gewicht: Schriften jetzt lokal |
| Eingebettete Google-Karte | alte Seite | Fremdinhalt und Cookies; ersetzt durch Link «Route planen» |
| Formular-Backend (Formspree o. ä.) | – | Noch nicht entschieden; mailto reicht für den Start |

## Offen

| Punkt | Wer | Hinweis |
|---|---|---|
| Conversion-Labels für Anruf und Formular | Lovino / Google-Ads-Konto | In `docs/assets/site.js` bei `CONV` eintragen |
| Google Ads mit Banner vs. cookielose Statistik | Lovino | Banner ist gebaut; cookielose Statistik ist damit nicht nötig, aber möglich |
| Datenschutzerklärung rechtlich prüfen | Lovino | Entwurf liegt in `docs/datenschutz.html` |
| Anzahl Lernende bestätigen («ein bis zwei») | Lovino | Text Karriere |
| UID aus dem Handelsregister | Claude | Platzhalter im Impressum, danach JSON-LD (`taxID`) |
| Video | Lovino | Datei liefern, dann `data-video` setzen |
| Zahlen (Mitarbeitende, Fahrzeuge, ausgebildete Lernende) | Lovino | Faktenleiste ergänzen |
| Formspree oder bei mailto bleiben | Lovino | mailto braucht ein Mailprogramm auf dem Gerät |
| Cache-Header | – | GitHub Pages nicht konfigurierbar (Regel 49) |
| Warnung beim Verlassen mit ungesendeten Eingaben | – | Regel 135 teilweise; bewusst weggelassen, Werte bleiben im Dialog erhalten |
| Unterseiten (Service, Umbau, Alarm einzeln) | Claude | Laut Struktur `projekt/03-struktur.md`, nach Freigabe des Mockups |
| Default-Branch auf `main` stellen | Lovino | Nur in den GitHub-Einstellungen möglich |
