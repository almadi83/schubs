# Schubs! – Bauplan für Claude Code

## 0. Auftrag und Arbeitsweise

Baue „Schubs!“, ein Physik-Puzzle für den Browser: Teile platzieren, Start drücken, Kettenreaktion beobachten, Ziel erreichen. Zielgruppe: Kinder ab etwa 9. Zielgerät: 10-Zoll-Tablet Amazon Fire HD 10 im Querformat.

- Arbeite die Etappen in Abschnitt 11 der Reihe nach ab. Nach jeder Etappe: Tests laufen lassen, committen, Pull Request nach `main` öffnen und selbst mergen. Der genaue Ablauf steht in `CLAUDE.md`.
- Führe `PROGRESS.md`: was fertig ist, was offen ist, welche Entscheidungen gefallen sind. Nach einer Unterbrechung dort weitermachen.
- Der Auftraggeber schläft vermutlich. Bei Unklarheiten die einfachste sinnvolle Lösung wählen und in `PROGRESS.md` notieren, nicht auf Antwort warten.
- Lieber weniger Level, die sicher funktionieren, als 30 halbfertige. Ungelöste Level nicht freischalten, sondern als offen notieren.
- Nur in diesem Repo arbeiten. Kein Force-Push, keine Zugangsdaten im Code, keine kostenpflichtigen Dienste.
- **Eigenes Spiel:** Name, Grafik, Figuren, Geräusche und Level selbst entwerfen. Nichts aus bestehenden Spielen übernehmen oder nachzeichnen.

## 1. Feste Vorgaben

| Thema | Vorgabe |
|---|---|
| Name | Schubs! (mit Ausrufezeichen) |
| Sprache | Deutsch, kurze Sätze |
| Umfang | 30 Level von leicht nach schwer, dazu 3 Bonuslevel |
| Bedienung | Nur Touch, Querformat; Maus zusätzlich zum Testen |
| Zeitdruck | Keiner: keine Uhr, kein Countdown, keine begrenzten Versuche |
| Ton | Nur Geräusche der Gegenstände und kurze Erfolgsklänge, **keine Hintergrundmusik** |
| Optik | Modern, bunt, aufgeräumt; Hintergrund sehr dezent |
| Hosting | GitHub Pages, öffentliches Repo |
| Privatsphäre | Keine Werbung, kein Tracking, keine Anmeldung, keine externen Links |

## 2. Technik

- HTML, CSS und JavaScript als ES-Module, **ohne Build-Schritt**. Repo-Inhalt = lauffähiges Spiel.
- Physik: **Planck.js** (Box2D-Portierung). Grund: Schutz gegen das Durchtunneln schneller Kugeln, dazu Gelenke, Motoren und Seilzüge. Aktuelle stabile Version samt Lizenz lokal unter `vendor/` ablegen, kein CDN.
- Darstellung: Canvas 2D für das Spielfeld, HTML/CSS für Menüs und Knöpfe.
- Alle Pfade relativ, weil die Seite unter `/<reponame>/` liegt.
- Fester Physik-Zeitschritt von 1/60 s mit Akkumulator, Darstellung interpoliert. Nach einer Pause höchstens wenige Schritte nachholen.
- Simulation strikt von Darstellung und Ton trennen: Sie muss ohne Browser in Node laufen.
- Kein `Math.random()` in der Simulation. Zufall nur für Optik wie Konfetti.
- Speicherstand in `localStorage`, jeder Zugriff in `try/catch`; ohne Speicher muss das Spiel trotzdem laufen. Speicherformat mit Versionsnummer.

### Tablet

- Logische Spielfläche 1280 × 720, skaliert mit Letterboxing. Das Display hat 1920 × 1200, die Browserleiste nimmt Höhe weg.
- Im Hochformat freundlicher Hinweis „Bitte drehen“. Vollbild nur anbieten, wenn der Browser es kann, nie voraussetzen.
- Touch-Ziele mindestens 48 × 48 CSS-Pixel. Scrollen, Zoomen und Textauswahl im Spiel unterbinden.
- `devicePixelRatio` auf maximal 2 begrenzen. Ziel 60 Bilder/s, mindestens stabile 30.
- Statische Grafik vorab auf Offscreen-Canvas zeichnen, Partikelzahl begrenzen, keine Canvas-Filter pro Bild.
- Audio erst nach der ersten Berührung starten. Beim Wechsel in den Hintergrund pausieren.

## 3. Dateistruktur

```
index.html
css/style.css
js/main.js            Start, Bildschirmwechsel
js/sim/               Physik, Regeln, Ziele (ohne DOM)
js/parts/             ein Modul pro Bauteil + index.js als Verzeichnis
js/render/            Zeichnen, Hintergründe, Partikel
js/ui/                Titel, Levelauswahl, Teileleiste, Ergebnis
js/audio.js           Geräusche per Web Audio
js/save.js            Speicherstand
levels/               level-01.js … level-30.js, bonus-01.js … + index.js
vendor/               Planck.js + Lizenz
tests/                Lösbarkeits- und Browsertests
README.md  PROGRESS.md  CHANGELOG.md  .nojekyll
```

Ein neues Level oder Bauteil soll nur eine neue Datei und einen Eintrag im jeweiligen `index.js` brauchen.

### Levelformat (Beispiel)

```js
export default {
  id: "level-01",             // nie ändern, daran hängen gespeicherte Sterne
  name: "Ab in den Korb",
  room: "garage",
  hint: "Leg die Rampe unter die Kugel.",
  fixed: [                    // feste Teile, nicht verschiebbar
    { type: "ball", id: "kugel", x: 160, y: 100 },
    { type: "basket", id: "korb", x: 1040, y: 600 }
  ],
  inventory: [ { type: "ramp", count: 1 } ],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "ring", target: "glocke" },
  parPieces: 1,               // höchstens so viele Teile für Stern 2
  solution: [ { type: "ramp", x: 420, y: 330, angle: 20 } ],
  bonusSolution: [ /* Aufbau, der auch den Bonus auslöst */ ]
};
```

Die Zahlen zeigen nur das Format. Echte Werte durch Simulation ermitteln.

## 4. Spielablauf

1. **Bauen:** Teile aus der unteren Leiste ins Feld ziehen. Einrasten auf 20er-Raster. Angetippte Teile zeigen Drehen, Spiegeln und Entfernen, soweit beim Teil sinnvoll. Drehen in 15°-Schritten.
2. Ungültige Plätze rötlich markieren; beim Loslassen dort geht das Teil an den letzten gültigen Platz oder in die Leiste zurück.
3. Das gezogene Teil etwas oberhalb des Fingers zeigen, damit er es nicht verdeckt.
4. **Start:** Simulation läuft, Bauen gesperrt. Der Knopf wird zu **Stopp**.
5. **Stopp:** Alles springt auf Anfang, platzierte Teile bleiben stehen. Beliebig oft wiederholbar.
6. **Geschafft:** Ziel erkannt, die Szene läuft kurz weiter, damit ein Bonus noch auslösen kann, dann Ergebnis.
7. Bewegt sich nichts mehr, dezent „Nochmal probieren?“ anbieten. Kein Fehlergeräusch, kein Game Over.

Weitere Knöpfe: Zurück zur Auswahl, Ton an/aus, Aufräumen (mit Rückfrage), Tipp. Der Tipp zeigt zuerst einen Satz, beim zweiten Mal den schattenhaften Platz eines Teils. Nach fünf Versuchen „Später machen“ anbieten, damit niemand feststeckt.

## 5. Sterne und Belohnung

- ⭐ Level geschafft
- ⭐ höchstens `parPieces` Teile benutzt
- ⭐ versteckter Bonus ausgelöst, etwa nebenbei die Glocke geläutet
- Bestleistung pro Stern merken; Sterne dürfen in verschiedenen Durchläufen gesammelt werden.
- Bonuslevel bei 30, 55 und 80 von 90 Sternen.
- Erfolg: Konfetti, helles „Pling“, Sterne ploppen nacheinander auf, danach „Weiter“ und „Nochmal“.

## 6. Optik

- Ruhiger, heller Hintergrund, 5–6 kräftige abgestimmte Farben für Teile, runde Formen, weiche Schatten, feiner Rand. Ziel: hochwertig statt überladen.
- Bewegliche, feste und eigene Teile müssen auf einen Blick unterscheidbar sein, nicht nur über Farbe.
- Alle Grafiken selbst als Vektor oder Canvas zeichnen. Eine gut lesbare, runde Schrift mit freier Lizenz lokal einbinden.
- Tiere mit einfachen, freundlichen Formen, Blinzeln im Ruhezustand und klarer Aktionsanimation.

### Räume

| Level | Raum | Stimmung |
|---|---|---|
| 1–10 | Garage | Regal, Reifen, Tor |
| 11–20 | Werkstatt | Werkbank, Lochwand |
| 21–30 | Dachboden | Balken, Kisten, Fenster |
| Bonus | Garten | Zaun, Hecke, Himmel |

Hintergründe blass, leicht unscharf und kontrastarm, vorab gerendert. Sie dürfen nie wie benutzbare Teile aussehen.

### Titelbild

Schriftzug „Schubs!“. Das **C ist eine glänzende schwarz-weiße Billardkugel**: schwarzer Körper, weißer Kreis, Glanzpunkt, Öffnung rechts, sodass das C klar lesbar bleibt. Sie rollt herein und plumpst an ihren Platz, das Ausrufezeichen wackelt. Dieselbe Kugel, dort ohne Öffnung, ist die Hauptkugel im Spiel. Darunter ein großer Knopf „Spielen“.

## 7. Bauteile

| Teil | Verhalten |
|---|---|
| Billardkugel | Hauptkugel, schwer, rollt gut |
| Gummiball | Leicht, springt stark |
| Rampe | Schräge, drehbar |
| Brett | Gerade Fläche |
| Trichter | Sammelt und lenkt nach unten |
| Korb | Zielbehälter |
| Förderband | Bewegt Objekte; läuft dauerhaft oder per Antrieb |
| Wippe | Dreht um den Mittelpunkt, schleudert leichte Dinge |
| Feder | Stößt Objekte in ihre Richtung ab |
| Seil mit Rolle | Verbindet zwei Teile, überträgt Zug |
| Ventilator | Luftstrom, bewegt Leichtes, bläst Kerzen aus |
| Luftballon | Steigt, platzt an Spitzem oder Flamme |
| Nadel | Lässt Ballons platzen |
| Kerze | Zündet Benachbartes an, brennt Seile durch |
| Tröte | Trötet bei Treffer, kurzer Luftstoß |
| Magnet | Zieht Metallteile an |
| Metallkugel | Schwer, magnetisch |
| Schere | Schnippt bei Treffer zu, trennt Seile |
| Glocke | Läutet bei Treffer |
| Toaster | Wirft nach Auslösen Toast nach oben |
| Schnappbrett | Gespannte Klappe, schlägt bei Berührung um (nie ein Tier darin) |
| Eimer | Fängt Dinge auf, wird schwerer, zieht am Seil |
| Dominosteine | Kippen in Reihe |
| **Schlitten** | Holzblock auf Rollen; Seil zieht ihn eine Schräge hoch, löst sich das Seil, saust er hinab und schubst |
| Hamster im Laufrad | Wacht bei Treffer auf, läuft, treibt ein Förderband an |
| Frosch | Springt bei Treffer in Blickrichtung |
| Vogel | Flattert bei Lärm oder Treffer hoch, zieht eine Schnur |
| Katze | Läuft zu einem rollenden Gummiball und schiebt, was im Weg steht |

Tieren passiert nie etwas. Gleiche Auslöser wirken immer gleich, damit Kinder die Regeln lernen können.

## 8. Levelplan

Pro Level höchstens ein bis zwei neue Teile. Die Spalte „Kern“ ist die Idee; die genaue Geometrie entsteht durch Testen.

| Nr. | Ziel | Kern |
|---|---|---|
| 1 | Kugel in den Korb | Eine Rampe |
| 2 | Kugel in den Korb | Zwei Rampen im Zickzack |
| 3 | Kugel in den Korb | Trichter |
| 4 | Glocke läuten | Brett als Brücke |
| 5 | Ball in den Korb | Feder |
| 6 | Kugel in den Korb | Laufendes Förderband |
| 7 | Glocke läuten | Dominoreihe |
| 8 | Ball in den Korb | Wippe als Schleuder |
| 9 | Ball in den Korb | Frosch schubst weiter |
| 10 | Glocke läuten | Kombination aus Garage-Teilen |
| 11 | Ballon platzen | Nadel im Steigweg |
| 12 | Ballon platzen | Ventilator lenkt zur Nadel |
| 13 | Hamster wecken | Kugel findet das Laufrad |
| 14 | Kugel in den Korb | Hamster treibt Förderband an |
| 15 | Glocke läuten | Seil mit Rolle und Eimer |
| 16 | Kugel befreien | Schere trennt Seil |
| 17 | Schlitten ins Tor | Schlitten hochziehen, Seil lösen |
| 18 | Metallkugel in den Korb | Magnet lenkt ab |
| 19 | Vogel wecken | Tröte als Auslöser |
| 20 | Glocke läuten | Schlitten schubst Dominos |
| 21 | Kerze anzünden | Brennende Kerze zum Docht bringen |
| 22 | Kugel befreien | Kerze brennt Seil durch |
| 23 | Toast in den Korb | Toaster und Ventilator |
| 24 | Ball in den Korb | Schnappbrett und Wippe |
| 25 | Kugel in den Korb | Katze schiebt den Weg frei |
| 26 | Drei Ballons platzen | Drei Wege aus einer Kugel |
| 27 | Hamster wecken | Vogel, Schnur, Schlitten |
| 28 | Kerze auspusten | Hamster, Förderband, Tröte |
| 29 | Zwei Kugeln in zwei Körbe | Getrennte Ketten, ein Start |
| 30 | Große Glocke läuten | Finale mit 8 oder mehr Stationen |
| B1 | Ball in den Korb | Fast nur Federn |
| B2 | Alle Tiere wecken | Tierkette |
| B3 | Glocke läuten | Riesenkette mit wenigen freien Teilen |

## 9. Geräusche

Per Web Audio selbst erzeugen: Rollen (Lautstärke nach Tempo), Aufprall je Material, Feder „boing“, Froschquaken, Tröte, Glocke, Ballonknall, Schere, Toaster, Förderbandsummen, Ventilatorrauschen, Klackern der Dominos. Gleichzeitige Klänge begrenzen, Gesamtlautstärke mit Limiter schützen, Knall nicht erschreckend laut. Tonwahl speichern.

## 10. Tests – Pflicht vor „fertig“

**Lösbarkeit in Node, für jedes Level:**
1. `solution` erreicht das Ziel innerhalb von 60 simulierten Sekunden.
2. Zehn Wiederholungen liefern dasselbe Ergebnis.
3. Ohne platzierte Teile wird das Ziel **nicht** erreicht.
4. Toleranz: Jedes Lösungsteil einzeln um ein Rasterfeld nach links, rechts, oben und unten verschieben. Level 1–10: mindestens 75 % der gültigen Varianten klappen, Level 11–20: 50 %, ab 21: 30 %. Sonst Geometrie großzügiger bauen.
5. Lösung benutzt nur das Inventar und höchstens `parPieces` Teile; `bonusSolution` löst den Bonus aus.

**Physik:** Keine Kugel fällt durch Böden oder Rampen, nichts zittert im Ruhezustand, nichts verlässt unbemerkt die Welt, Seile dehnen sich nicht sichtbar, Stopp stellt den Anfang exakt wieder her.

**Browser (Playwright, Chromium mit Touch):** 1280 × 800 und 1280 × 680. Titel → Auswahl → Level 1 per Touch lösen → Sterne → Neuladen → Fortschritt noch da. Keine Konsolenfehler. Screenshots von Titel, Auswahl und **jedem Level** ansehen und Überlappungen, Lesbarkeit und Optik korrigieren.

Ein echtes Fire-Tablet lässt sich so nicht nachstellen. In `PROGRESS.md` festhalten, was dort noch von Hand zu prüfen ist.

## 11. Etappen

1. **Grundgerüst:** Struktur, Skalierung, Physik, Rampe, Kugel, Korb, Level 1, Testlauf. Als Erstes pushen, damit der Link früh auf dem Tablet probiert werden kann.
2. **Bedienung:** Ziehen, Drehen, Entfernen, Start/Stopp, Teileleiste, Speichern.
3. **Look:** Titel mit Billardkugel-C, Garage, Levelauswahl, Sterne, Konfetti, Töne.
4. **Level 1–10** samt Teilen und Tests.
5. **Level 11–20**, Werkstatt, Hamster, Vogel, Seile, Schlitten.
6. **Level 21–30**, Dachboden, restliche Teile.
7. **Bonuslevel**, Garten.
8. **Feinschliff:** alle Tests, alle Screenshots, Leistung, README.

## 12. Veröffentlichen und erweitern

- GitHub Pages: Settings → Pages → „Deploy from a branch“ → `main`, Ordner `/ (root)`. Macht der Auftraggeber einmal von Hand, falls keine Berechtigung besteht.
- Link: `https://<benutzername>.github.io/<reponame>/`. Er bleibt bei Updates gleich.
- Versionsnummer klein auf dem Titelbild, Änderungen in `CHANGELOG.md`.
- Bei Updates nie bestehende Level-IDs ändern, sonst gehen Sterne verloren.
- `README.md` auf Deutsch: lokal starten, Tests ausführen, neues Level anlegen, neues Teil anlegen, Update veröffentlichen, Seite in Amazon Kids freigeben.

## 13. Fertig heißt

- [ ] 30 Level und 3 Bonuslevel vorhanden, alle Lösbarkeitstests grün
- [ ] Browsertest grün, keine Konsolenfehler
- [ ] Alle Screenshots angesehen und nachgebessert
- [ ] Kein Laden von fremden Servern
- [ ] README, CHANGELOG und PROGRESS aktuell
- [ ] Alles nach `main` gemergt, keine offenen Pull Requests
- [ ] Ehrliche Liste offener Punkte in `PROGRESS.md`
