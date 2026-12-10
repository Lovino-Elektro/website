# SEO/GEO-Checkliste (Vorgabe Auftraggeber)

Stand: 10.12.2026 · Wird bei jeder Abnahme gegen die Seite geprüft. Status: ✅ im Plan umgesetzt · 🟡 vorbereitet, braucht Input · ⬜ nach Livegang

## Phase 1: Technisches Fundament

| Punkt | Status | Umsetzung bei Lovino |
|---|---|---|
| robots.txt: Search-/Retrieval-Crawler (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, PerplexityBot) zugelassen | ✅ | `projekt/seo/robots.txt`, alle Bots erlaubt |
| sitemap.xml, Canonical, HTTPS, X-Robots-Tag | 🟡 | Teil von Phase 3 Bau; Domain-Entscheid offen |
| SSR/SSG: Roh-HTML enthält den ganzen Inhalt | ✅ | rein statisches HTML, kein Client-Rendering |
| Core Web Vitals (LCP < 2,5 s, INP < 200 ms, CLS < 0,1) | 🟡 | Ziel Lighthouse ≥ 95, Messung auf Staging |
| Verknüpftes JSON-LD (@graph, @id) | ✅ | `projekt/seo/schema.jsonld` |
| Kein Schema Drift | 🟡 | Regel: JSON-LD wird aus dem sichtbaren Text erzeugt, Prüfung bei Abnahme |
| /llms.txt (UTF-8, 200, X-Robots-Tag: noindex) | ✅ | `projekt/seo/llms.txt`, Header in Hoster-Konfiguration |

## Phase 2: Struktur und Extrahierbarkeit

| Punkt | Status | Umsetzung bei Lovino |
|---|---|---|
| Semantisches HTML5, wenig Code-Ballast | ✅ | flache HTML-Dateien, JS < 3 KB |
| Strikte H1 → H2 → H3 | ✅ | Seitenvorlage in `05-seo-geo.md` |
| Answer-First (40–60 Wörter unter H1) | ✅ | Pflichtblock jeder Leistungsseite |
| Semantic Chunking, H2 als Nutzerfragen | ✅ | Seitenvorlage |
| Echte Tabellen, Listen, FAQ, Glossar | 🟡 | FAQ pro Bereich geplant, Glossar «Elektro-Begriffe» vorgeschlagen |
| Themen-Cluster: Pfeilerseiten Service/Umbau/Alarm + Detailseiten | ✅ | Sitemap `03-struktur.md` |

## Phase 3: Inhalt und E-E-A-T

| Punkt | Status | Umsetzung bei Lovino |
|---|---|---|
| Zahlen, Expertenzitate, externe Quellen | 🟡 | braucht echte Zahlen und freigegebene Zitate von Daniele Lovino; Quellen: NIV, ESTI, BFE |
| Kein Keyword-Stuffing, flüssige Sprache | ✅ | Schreibregeln Style Guide |
| Sachlicher, wiki-ähnlicher Ton | ✅ | Schreibregeln Style Guide |
| Information Gain: eigene Fotos, Fallstudien | 🟡 | Referenztexte und Fotoshooting offen |
| Autor mit Bio, Qualifikation, Profil-Links | 🟡 | Daniele Lovino als Autor; LinkedIn-Profil offen |

## Phase 4: Off-Site, Aktualität, Monitoring

| Punkt | Status | Umsetzung bei Lovino |
|---|---|---|
| 30-Tage-Freshness-Zyklus | ⬜ | monatlich eine Referenz oder Leistungsseite aktualisieren, per Claude |
| Earned Media, Brand Mentions | ⬜ | Gewerbevereine, Lieferanten, Lehrbetriebslisten, Lokalpresse |
| Entitäten-Konsistenz (NAP) | 🟡 | Liste der Plattformen offen; Domain lovinoelektro.ch vs. lovino-elektro.ch klären |
| Monitoring: 30–50 Prompts monatlich in ChatGPT, Perplexity, AI Overviews, Claude | ⬜ | Prompt-Liste nach Livegang, z. B. «Elektriker Störung Brugg», «Alarmanlage Windisch» |

## Prüfung Mockup `docs/` (10.12.2026)

| Punkt | Ergebnis | Nachweis |
|---|---|---|
| robots.txt mit allen Bots erlaubt, Sitemap-Verweis | ✅ | `docs/robots.txt` [Code] |
| sitemap.xml, Canonical | ✅ | `docs/sitemap.xml`, `<link rel="canonical">` [Code]; HTTPS und X-Robots-Tag erst beim Hosting |
| Roh-HTML enthält den ganzen Inhalt | ✅ | statisches HTML; JS steuert nur Dialog, Filter, Banner [Code] |
| Gewicht als Vorstufe der Core Web Vitals | ✅ | Erstlast 205 KB gzip, 14 Anfragen, alle Bilder mit Grössenangabe [gemessen]; LCP/INP/CLS erst auf GitHub Pages messbar |
| JSON-LD @graph mit @id | ✅ | Electrician, Filiale, 4 Personen, 3 Services, WebPage, FAQPage; JSON valide [gemessen] |
| Kein Schema Drift | ✅ | 5 FAQ-Fragen und -Antworten wörtlich identisch mit dem sichtbaren Text (Skriptvergleich) [gemessen] |
| llms.txt | ✅ | `docs/llms.txt`; noindex-Header auf GitHub Pages nicht setzbar |
| H1 → H2 → H3 | ✅ | axe heading-order 0 [gemessen] |
| Answer-First 40–60 Wörter | 🟡 | Einleitung 46 Wörter [gemessen]. Auf Mobil stehen die drei Bereichsknöpfe zwischen H1 und Einleitung (Ziel «Leistungen sofort sichtbar»); die Knöpfe enthalten selbst Kurzantworten |
| FAQ, Listen | ✅ | 5 FAQ, Leistungslisten pro Bereich [Code] |
| Externe Quelle | ✅ | NIV, SR 734.27 auf fedlex verlinkt [Code] |
| Zahlen | 🟡 | Werte für Mitarbeitende, Fahrzeuge und Lernende fehlen |
| NAP-Konsistenz | ✅ | Telefon, Adressen und E-Mail gleich in HTML, JSON-LD und llms.txt [gemessen] |
| Themen-Cluster mit Unterseiten | ⬜ | Mockup ist die Startseite; Unterseiten nach Freigabe |
| Impressum, Datenschutz | ✅ | Eigene Seiten; Datenschutz als Entwurf zur rechtlichen Prüfung, axe 0 [gemessen] |
