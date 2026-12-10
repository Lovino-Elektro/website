# Neue Struktur: Service, Umbau, Alarm

Stand: 10.12.2026 · Entwurf zur Freigabe

## Leitidee

Die Besucherin kommt mit einem konkreten Problem: etwas ist kaputt, etwas soll umgebaut werden, oder sie will ihr Haus sichern. Die neue Seite führt in einem Klick zu einem dieser drei Bereiche. Jeder Bereich endet in einer passenden Anfrage. Telefon und Störungsmeldung sind auf jeder Seite sichtbar.

## Sitemap

```
/                               Start
/service/                       Service & Reparatur          ← Fokus 1
  /service/stoerung/            Störung melden (Formular, Telefon)
  /service/sicherheitsnachweis/ Periodische Kontrolle / SiNa
/umbau/                         Umbau & Sanierung            ← Fokus 2
  /umbau/verteilung-ersetzen/   Verteilung / Tableau ersetzen
  /umbau/beleuchtung/           LED-Beleuchtung
  /umbau/e-mobilitaet/          Ladestationen
/alarm/                         Alarm & Sicherheit           ← Fokus 3
  /alarm/einbruchschutz/        Alarmanlagen
  /alarm/videoueberwachung/     Videoüberwachung
  /alarm/notlicht/              Notlicht & Sicherheitsbeleuchtung
/weitere-leistungen/            Neubau, Kommunikation/Netzwerk, Gebäudeautomation
/referenzen/                    Projekte, filterbar nach Service / Umbau / Alarm / Neubau
  /referenzen/<projekt>/        Projektseite (Ausgangslage, Lösung, Bilder)
/ueber-uns/                     Familienbetrieb seit 1988, Team, Standorte
/karriere/                      Offene Stellen, Lehrstellen
/kontakt/                       Formular mit Anliegen-Auswahl, Standorte, Öffnungszeiten
/impressum/  /datenschutz/
```

Hauptnavigation (6 Punkte): Service · Umbau · Alarm · Referenzen · Über uns · Kontakt
Feste Elemente: Telefon 056 450 27 27, Button «Störung melden», Karriere im Footer und unter Über uns.

## Startseite: Blöcke in Reihenfolge

1. Header: Logo, Navigation, Telefon, Button «Störung melden»
2. Hero: Hauptaussage + drei Einstiege Service / Umbau / Alarm
3. Vertrauensleiste: seit 1988, 2 Standorte (Windisch, Niederrohrdorf), Eidg. dipl. Elektroinstallateur, Sicherheitsberater EFA, Lehrbetrieb, Houzy-Partner
4. Service-Block: Störung, Reparatur, Kontrolle, Ablauf in 3 Schritten
5. Umbau-Block: Verteilung ersetzen, Beleuchtung, Ladestation, mit Referenzbild
6. Alarm-Block: Einbruch, Video, Notlicht, Beratung durch Sicherheitsberater
7. Referenzen: 3–6 Projekte mit Filter
8. Team: Daniele Lovino als Ansprechperson + Teamfotos
9. Karriere-Teaser: Elektro-Serviceinstallateur, Lehrstellen
10. Kontakt: Formular, Standorte, Öffnungszeiten
11. Footer

## Seitenvorlagen

| Vorlage | Verwendet für | Kernelemente |
|---|---|---|
| Bereichsseite | Service, Umbau, Alarm | Hero mit Bild, Leistungen, Ablauf, Referenzen des Bereichs, FAQ, Anfrage |
| Leistungsseite | Unterseiten | Problem, Lösung, Ablauf, Kosten-Hinweis, Anfrage |
| Referenz-Übersicht | /referenzen/ | Filter, Karten |
| Referenz-Detail | /referenzen/x/ | Kurztext Ausgangslage/Lösung, Galerie, Bereich, Ort |
| Inhaltsseite | Über uns, Karriere | Text, Team, Stellen-Akkordeon |
| Kontakt | /kontakt/ | Formular mit Anliegen, Fotos-Upload, Standorte, Karte |
