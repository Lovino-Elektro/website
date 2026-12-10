# Style Guide v0.1

Stand: 10.12.2026 · Entwurf · Umsetzung im Code: `prototype/assets/tokens.css`

## Grundsatz

Die Marke bleibt erkennbar: Orange und Grau aus dem Logo, Barlow als Schrift. Neu sind höherer Kontrast, mehr Weissraum und eine klare Hierarchie für die drei Bereiche Service, Umbau und Alarm.

## Logo

- Bestehendes Wort-Bild-Zeichen «LOVINO ELEKTRO» mit Blitz bleibt.
- «30 Jahre»-Badge entfernen. Ersatz: Zusatz «seit 1988» als Text neben dem Logo.
- Benötigt: Logo als SVG (positiv, negativ weiss, einfarbig). Heute nur als PNG vorhanden.

## Farben

| Token | Hex | Einsatz | Kontrast auf Weiss |
|---|---|---|---|
| `--orange` | #FF4D00 | Logo-Orange: Flächen, Icons, Akzente | 3.3:1, Schrift nur ab 24px fett |
| `--orange-ink` | #C93C00 | Buttons, Links, oranger Text | 5.1:1 (AA) |
| `--orange-soft` | #FFE9DF | Hinweisflächen | – |
| `--ink` | #1D1E20 | Text, dunkle Flächen | 17:1 |
| `--ink-2` | #4A4C50 | Sekundärtext | 8.6:1 |
| `--grey-logo` | #666666 | Logo-Grau, Linien | 5.7:1 |
| `--surface` | #F3F3F0 | helle Bänder | – |
| `--night` | #141516 | dunkle Bänder, Footer, Alarm | – |
| `--alert` | #C4161C | nur echte Störung/Notfall | 5.9:1 |

Regel: Orange ist Akzent. Maximal ein oranger Button pro Bildschirm.

## Typografie

| Rolle | Schrift | Grösse | Gewicht |
|---|---|---|---|
| Hero (nur Start) | Barlow Semi Condensed | 40–68px | 700 |
| H1 | Barlow Semi Condensed | 32–52px | 700 |
| H2 | Barlow Semi Condensed | 26–36px | 700 |
| H3 | Barlow Semi Condensed | 22px | 700 |
| Text | Barlow | 17px / 1.6 | 400 |
| Klein | Barlow | 14px | 500 |

Barlow Semi Condensed nimmt die schmalen, kantigen Lettern des Logos auf. Schriften werden produktiv selbst gehostet.

## Raster und Form

- 8er-Abstandssystem (4, 8, 16, 24, 32, 48, 64, 96px).
- Inhaltsbreite max. 1240px, Bänder volle Breite.
- Radius 4px (kantig wie das Logo), Bilder 10px.
- Wiederkehrendes Element: schräger Balken mit −8° aus der Neigung der Logo-Schrift, sparsam.

## Komponenten

- **Buttons:** Primär (#C93C00, weiss), Sekundär (Kontur dunkel), Ghost (auf dunkel). Mindesthöhe 48px.
- **Telefon:** immer als Link `tel:+41564502727`, Barlow Semi Condensed fett.
- **Bereichskarte:** Bild, Titel, 3 Stichworte, Pfeil. Für Service, Umbau, Alarm.
- **Referenzkarte:** Bild 4:3, Titel, Ort, Bereich-Tag.
- **Formular:** Felder 48px hoch, 16px Schrift, sichtbare Labels, Fokusrahmen in Orange.
- **Icons:** eigene Linien-Icons 2px (Blitz, Schraubenschlüssel, Schild, Kamera, Tableau, Ladestecker).

## Bildsprache

- Echte Menschen bei echter Arbeit, Lovino-Poloshirts, Servicefahrzeug.
- Detailaufnahmen von sauber verdrahteten Verteilungen und Geräten.
- Empfehlung: neues Fotoshooting (Team, Fahrzeug, je 3 Motive Service/Umbau/Alarm, Querformat ≥ 2400px).

## Barrierefreiheit

WCAG 2.2 AA: Kontraste wie oben, Fokus sichtbar, Touch-Ziele ≥ 44px, Alt-Texte, Bewegung aus bei `prefers-reduced-motion`.
