# Schubs!

Ein Physik-Puzzle für den Browser: Teile hinlegen, Start drücken, Kettenreaktion anschauen. 200 Level und 3 Bonuslevel, gemacht für Kinder ab etwa 9 und ein 10-Zoll-Tablet im Querformat. Keine Werbung, kein Tracking, keine Anmeldung.

**Spielen:** https://almadi83.github.io/schubs/

## Lokal starten
Ohne Build und ohne Installation, nur [Node.js](https://nodejs.org) ab Version 20:

```
node tools/server.mjs        # dann http://localhost:8080 öffnen
```

## Tests
```
node tests/levels.mjs        # alle Level lösbar? (einzeln: node tests/levels.mjs level-07)
node tests/physics.mjs       # Physik plausibel? Fallzeit, Hang, Abprall, Seile, Wind
node tests/browser.cjs bilder  # Browsertest mit Touch, legt Bilder in den Ordner "bilder" (braucht Playwright)
```

## Neues Level
1. Datei `levels/level-201.js` nach dem Vorbild der anderen anlegen. Die `id` danach **nie** ändern, daran hängen die Sterne.
2. In `levels/index.js` importieren und in die Liste eintragen.
3. `solution` grob ausfüllen, dann `node tools/tune.mjs level-201` starten. Das Werkzeug sucht eine großzügige Lösung, einen Platz für den Glitzerstern (`{ type: "star", id: "stern", x: 60, y: 90 }`) und eine Bonuslösung und schreibt sie in die Datei.
4. Ansehen: `http://localhost:8080/tools/lab.html?ids=level-201` zeigt Aufbau und Flugbahnen (`&mode=bonus` für die Bonuslösung).
5. `node tests/levels.mjs level-201` muss grün sein.

Das Spielfeld ist 1280 × 720 groß, der Boden liegt bei y = 600. Eigene Teile liegen auf einem 20er-Raster.

## Neues Teil
Eine Datei in `js/parts/` und ein Eintrag in `js/parts/index.js`. Ein Teil besteht aus `create` (Körper bauen), optional `step` und `hit` (Verhalten), `foot` (Umriss für die Platzprüfung) und `draw` (Zeichnen). Gut zum Abschauen: `ramp.js` und `spring.js`.

## Update veröffentlichen
1. Tests laufen lassen.
2. Versionsnummer in `js/ui/title.js` erhöhen, `CHANGELOG.md` ergänzen und `node tools/preload.mjs` ausführen (sonst bekommt die App das Update nicht).
3. Nach `main` bringen. GitHub Pages veröffentlicht den Stand nach ein bis zwei Minuten (Settings → Pages → „Deploy from a branch“ → `main`, `/ (root)`). Der Link bleibt gleich, die Sterne auch.

## In Amazon Kids freigeben
Im Eltern-Dashboard (parents.amazon.de) das Kind auswählen und unter den Einstellungen bei Inhalten bzw. Webbrowser die Adresse des Spiels als erlaubte Webseite hinzufügen. Die Bezeichnungen der Menüpunkte können je nach Version abweichen.

## Als App
`android/` enthält eine kleine App (ab Android 8), die das Spiel mitbringt und ohne Internet läuft. Nötig, weil der Amazon-Kids-Browser beim Schließen alle Spielstände löscht. Neue Versionen holt sie selbst von GitHub Pages; sie gelten ab dem nächsten Start.

Herunterladen: https://almadi83.github.io/schubs/schubs.apk

Bauen: `sh android/bauen.sh SDK-ORDNER SCHLÜSSEL.p12 KENNWORTDATEI schubs.apk` (braucht Android-SDK mit `build-tools` und `platforms`). Der Schlüssel gehört nie ins Repo; ohne ihn kann eine installierte App nicht durch eine neue APK ersetzt werden.

## Lizenzen
Physik-Engine: [Planck.js](https://github.com/piqnt/planck.js) 1.4.2 von Ali Shakiba, eine JavaScript-Fassung von [Box2D](https://box2d.org) von Erin Catto ([MIT-Lizenz](vendor/planck-LICENSE.txt)). Sie liegt fest in `vendor/`, es wird nichts nachgeladen. Regeln, Bauteile und Level darüber sind selbst geschrieben. Schrift: [Fredoka](assets/fredoka-LICENSE.txt) (SIL OFL). Grafik, Geräusche und Level sind selbst gemacht.
