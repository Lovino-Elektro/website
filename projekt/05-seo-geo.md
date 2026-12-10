# SEO und GEO: so wird Lovino gefunden und zitiert

Stand: 10.12.2026 · Entwurf

## Ergebnis

Die neue Seite besteht aus reinem, statischem HTML: eine Datei pro Seite, eine CSS-Datei, fast kein JavaScript. Das ist die beste Ausgangslage für Google und für KI-Systeme, weil der ganze Inhalt schon im ausgelieferten HTML steht. Für die Sichtbarkeit entscheidend sind drei Dinge: eine Seite pro Leistung und Ort mit Antwort zuerst, ein verknüpftes JSON-LD für Firma, Standorte und Personen und identische Firmendaten auf allen externen Plattformen.

## Architektur: flach und KI-gepflegt

| Entscheid | Umsetzung |
|---|---|
| Kein Framework, kein Build | Jede Seite ist eine fertige `.html`-Datei. Claude ändert sie direkt. |
| Eine CSS-Datei | `assets/site.css` mit den Tokens aus dem Style Guide |
| JavaScript nur wo nötig | Mobiles Menü und Formular, unter 3 KB, Seite funktioniert ohne |
| Wiederholte Teile | Header und Footer stehen in jeder Datei. Claude hält sie per Suchen/Ersetzen gleich. |
| Pflege | Änderungen über Claude in diesem Repository, jede Änderung als Git-Commit nachvollziehbar |
| Formular | Ohne eigenen Server: Formular-Dienst mit Sitz CH/EU oder PHP-Mailer beim Hoster (offene Frage) |

## Technik

**robots.txt.** Alle Suchmaschinen und KI-Crawler dürfen alles lesen. Für einen lokalen Handwerksbetrieb zählt Sichtbarkeit mehr als Schutz der Texte. Entwurf: `projekt/seo/robots.txt`.

Einordnung der Bots, weil die Namen oft verwechselt werden:

| Bot | Firma | Zweck |
|---|---|---|
| OAI-SearchBot | OpenAI | Suche in ChatGPT |
| ChatGPT-User | OpenAI | Abruf, wenn eine Person in ChatGPT fragt |
| GPTBot | OpenAI | Training |
| Claude-SearchBot, Claude-User | Anthropic | Suche und Abruf in Claude |
| ClaudeBot | Anthropic | Training |
| PerplexityBot, Perplexity-User | Perplexity | Index und Abruf |
| Google-Extended | Google | Gemini-Training. Steuert nicht AI Overviews, die laufen über Googlebot |

**Weitere Grundlagen.** `sitemap.xml` mit `lastmod`, Canonical auf jeder Seite, HTTPS mit Weiterleitung von http und www, eine einzige Domain (offene Frage: lovinoelektro.ch oder lovino-elektro.ch).

**JSON-LD.** Ein `@graph` pro Seite mit festen `@id`: Organisation `#org` (Typ `Electrician`), Filiale `#filiale-niederrohrdorf`, Personen `#daniele-lovino` usw., Leistungen als `Service` mit `provider: #org` und `areaServed`. FAQ-Bereiche als `FAQPage`. Entwurf: `projekt/seo/schema.jsonld`. Hinweis: Google zeigt seit 2023 FAQ-Snippets nur noch für Behörden- und Gesundheitsseiten und HowTo gar nicht mehr. Das Markup bleibt trotzdem nützlich für die maschinelle Lesbarkeit.

**llms.txt.** Datei mit den 12 wichtigsten Seiten, Entwurf `projekt/seo/llms.txt`. Google wertet sie nicht aus, für KI-Agenten ist sie günstig zu pflegen.

**Performance.** Statisches HTML, Bilder als WebP/AVIF mit `width`/`height`, Schriften selbst gehostet mit `font-display: swap`. Ziel: LCP < 2,5 s, INP < 200 ms, CLS < 0,1, Lighthouse ≥ 95.

## Struktur jeder Seite

1. `<h1>` mit Leistung und Ort, z. B. «Verteilung ersetzen in Windisch, Brugg und Baden».
2. Antwort zuerst: 2–3 Sätze, die die Kernfrage beantworten (Was, für wen, wie lange, was es braucht).
3. `<h2>` als Fragen: «Wann muss ein Tableau ersetzt werden?», «Wie läuft der Ersatz ab?», «Was kostet ein Tableau-Ersatz?».
4. Echte Tabellen und Listen, z. B. «Schmelzsicherung vs. Leitungsschutzschalter», Ablauf als `<ol>`.
5. Referenz aus der Region mit eigenem Foto, Ort und Jahr.
6. FAQ, Ansprechperson mit Foto und Qualifikation, Datum «Zuletzt geprüft».

## Inhalte, die Lovino zitierfähig machen

- **Eigene Fakten:** Anzahl ersetzter Verteilungen pro Jahr, typische Dauer eines Einsatzes, Einzugsgebiet nach Gemeinden. Nur mit echten Zahlen von Lovino.
- **Expertenzitate:** Kurze, freigegebene Aussagen von Daniele Lovino als Sicherheitsberater EFA.
- **Externe Quellen:** NIV (Niederspannungs-Installationsverordnung), Kontrollperioden für den Sicherheitsnachweis, ESTI, EIT.swiss, BFE zu E-Mobilität. Links auf die Originalquelle.
- **Ratgeber pro Bereich:** je eine ausführliche Pfeilerseite (Service, Umbau, Alarm), verlinkt mit den Leistungsseiten und Referenzen.
- **Sachlicher Ton:** keine Superlative, konkrete Begriffe (FI/LS-Schalter, Unterverteilung, Einbruchmeldeanlage).

## Ausserhalb der Website

- Firmendaten (Name, Adresse, Telefon, E-Mail, Leistungen) identisch auf Google-Unternehmensprofil (beide Standorte), local.ch, search.ch, Houzy, Moneyhouse, Facebook.
- Erwähnungen gewinnen: Gemeinde- und Gewerbevereine (Windisch, Brugg, Niederrohrdorf), Lieferanten-Referenzen (z. B. Leuchtenhersteller), Lehrbetriebs-Listen, Lokalpresse.
- Bewertungen im Google-Profil aktiv erbitten (echte Kunden, keine gekauften).

## Einordnung der Zahlen aus der Vorlage

Die Princeton-Studie «GEO: Generative Engine Optimization» (Aggarwal et al., KDD 2024) ist eine begutachtete Quelle. Die genannten Gewichtungen von Google-Faktoren (z. B. «24 %», «14 %») sind keine offiziellen Google-Angaben, sondern Schätzungen von Agenturen. Ich nutze sie als Richtung, nicht als Ziel.

## Vorlagen aus Deutschland: Schweizer Entsprechungen

Die gelieferten Vorlagen (JSON-LD, llms.txt) sind auf den deutschen Markt zugeschnitten. Für Lovino gelten diese Entsprechungen:

| Deutschland | Schweiz (Lovino) | Quelle zum Verlinken |
|---|---|---|
| Elektromeister | Eidg. dipl. Elektroinstallateur | SBFI / EIT.swiss |
| Innung | EIT.swiss, Sektion Aargau (Mitgliedschaft offen) | eit.swiss |
| E-Check, DGUV V3 | Sicherheitsnachweis (SiNa), periodische Kontrolle nach NIV | ESTI, NIV SR 734.27 |
| Anmeldung beim Netzbetreiber | Installationsanzeige und technisches Anschlussgesuch beim Verteilnetzbetreiber | lokaler VNB (z. B. IBB, AEW) |
| Wallbox | Ladestation, Ladeinfrastruktur | BFE, EnergieSchweiz |
| Zählerschrank | Hauptverteilung, Tableau, Unterverteilung | – |

Schwellenwerte und Pflichten (z. B. bewilligungspflichtige Ladeleistung) nicht aus deutschen Vorlagen übernehmen. Jede Aussage wird gegen die Schweizer Quelle geprüft, bevor sie auf die Seite kommt.

Umgesetzte Vorlagen: `projekt/seo/schema.jsonld` (Electrician, Filiale, Person, Service, WebPage, FAQPage, verknüpft per `@id`), `projekt/seo/llms.txt` (12 Kernseiten + Optional), `projekt/seo/robots.txt`.
