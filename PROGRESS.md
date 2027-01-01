# Fortschritt

Alle acht Etappen aus `PLAN.md` sind umgesetzt. Mit Version 1.1.0 kamen auf Wunsch 20 Level, zwei Räume, zehn Teile, die Zieleinblendung, buntere Räume und eine Physikprüfung dazu: jetzt 50 Level, 3 Bonuslevel, sechs Räume.

Mit Version 1.4.0 kamen auf Wunsch 150 Level (51 bis 200), fünf Räume und acht Teile dazu: 200 Level, 3 Bonuslevel, elf Räume.

## Checkliste (Abschnitt 13)
- [x] 200 Level und 3 Bonuslevel vorhanden, alle Lösbarkeitstests grün
- [x] Browsertest grün (1280 × 800 und 1280 × 680, Touch), keine Konsolenfehler
- [x] Alle Screenshots angesehen und nachgebessert
- [x] Kein Laden von fremden Servern (wird im Browsertest geprüft)
- [x] README, CHANGELOG und PROGRESS aktuell
- [x] Alles nach `main` gemergt

## Von Hand auf dem Fire-Tablet zu prüfen
Diese Punkte lassen sich hier nicht nachstellen:
- **Flüssigkeit**, vor allem Level 20, 26, 30, 47, 50, 170, 200 und das dritte Bonuslevel. Ruckelt es, schaltet das Spiel nach etwa 90 Bildern selbst auf einfachere Grafik, danach auf geringere Auflösung.
- **Töne:** Klang, Lautstärke, ob der Ballonknall erschreckt. Die Geräusche sind nur technisch geprüft, angehört hat sie noch niemand.
- **Fingergefühl** beim Ziehen und Drehen, auch am Rand des Bildschirms.
- **Silk-Browser und Amazon Kids:** Vollbildknopf, Freigabe der Adresse, ob der Spielstand nach dem Schließen erhalten bleibt.
- **Symbol in Amazon Kids:** Welche Bilddatei Amazon für die Kachel nimmt, ist nicht dokumentiert. Darum liegen alle üblichen Formate bei (`tools/icons.cjs` erzeugt sie).
- **Schwierigkeit:** Die Level 51 bis 200 sind rechnerisch gelöst und geprüft, aber noch von keinem Kind gespielt. Ob Kinder ab 9 die Level gut finden, zu leicht oder zu schwer, zeigt erst das Ausprobieren.

## Bekannte Abweichungen vom Plan
- **Level 17:** Der Schlitten steht schon oben und wird nur losgeschnitten. Das Hochziehen ist entfallen, weil Hochziehen und Loslassen in einem Level schwer zu durchschauen wäre.
- **Mehr Teile pro Level:** Der Plan begann mit einem Teil. Auf Wunsch braucht jedes Level jetzt mindestens zwei.
- **Bonuslevel** öffnen weiter ab 30, 55 und 80 Sternen, obwohl es jetzt 600 Sterne gibt.
- **Level 1 bis 30 umgebaut:** Die `id` blieb gleich, darum bleiben auch schon erspielte Sterne erhalten.
- **Sterne:** Der Bonus ist oft ein sichtbarer Glitzerstern statt ganz versteckt. So wissen Kinder, wonach sie suchen.
- **Bilder jedes Levels** macht der Browsertest bei 1280 × 680. Bei 1280 × 800 ist die Spielfläche nur größer skaliert, sonst gleich.

## Entscheidungen
- **Level 51 bis 200** entwirft `tools/bauer.mjs`: Es lässt die Kugel laufen, setzt ein Teil in ihre Bahn, lässt sie weiterlaufen und prüft am Ende streng (lösbar, kein überflüssiges Teil, Toleranz, Bonusstern neben der normalen Bahn). Die Rezepte (neues Teil, Ziel, Zahl der Teile) stehen am Ende der Datei. Level 51 bis 56 brauchen zwei Teile, danach steigt es auf bis zu sechs.
- **Eimerband:** Ohne Auslöser wartet die Kugel im Eimer. Ausgeleert wird er durch einen Knopf, auf den etwas fällt, oder durch einen Kipper unter der Fahrbahn.
- **Cookie-Format** reicht jetzt für 300 Level. Alte Cookies bleiben lesbar, das prüft der Browsertest mit einem Stand aus 1.3.
- **Optik:** Auf Wunsch des Auftraggebers fülliger und räumlicher: Tiefe nach hinten rechts oben, Lichtkante, Schatten. Zentral in `solid()` in `js/render/draw.js`.
- **Physik:** Planck.js 1.4.2 (MIT), nur ohne Source-Map-Verweis, in `vendor/planck.js`.
- **Schrift:** Fredoka (SIL Open Font License) in `assets/`.
- **Spielfeld:** Boden bei y = 600, darunter liegt die Teileleiste.
- **Stehende Teile** (Dominos, Frosch, Kerze …) sinken beim Loslassen auf die nächste Fläche. Bei der Toleranzmessung zählen nur Verschiebungen, die wirklich einen anderen Aufbau ergeben.
- **Zusatzprüfung:** Jedes Teil der Musterlösung muss nötig sein.
- **Förderband, Feder, Schnappbrett** geben eine feste Geschwindigkeit vor. Das ist für Kinder vorhersehbarer als Reibung.
- **Frosch** schlüpft beim Absprung unter dem Auslöser weg, sonst würde er festgehalten.
- **Seile** dürfen beim harten Ruck kurz nachgeben, höchstens 6 px oder 2 %.
- **Tippangebot** kommt nach acht verschiedenen erfolglosen Aufbauten, nach einem Nein erst nach acht weiteren.
- **Tempo:** kein `ctx.filter` in Hintergründen (war auf gebremster CPU 35 s je Raumwechsel). `node tools/tempo.cjs` misst nach. Neue Dateien: `node tools/preload.mjs`.
- **App** (`android/`): Amazon Kids löscht beim Schließen alle Browserspeicher (Speicher, Datenbank, Cookie), deshalb eine App mit WebView. Das Spiel liegt in der App, Updates kommen über `dateien.json` von GitHub Pages (Prüfsummen, gelten ab dem nächsten Start). **Vor jedem Push `node tools/preload.mjs`**, sonst bekommt die App nichts. Nur bei Änderungen in `android/` ist eine neue APK nötig. Der Signaturschlüssel liegt nicht im Repo.
- **Speichern:** localStorage, IndexedDB (schreibt sofort) und ein kurzes Cookie, der neueste Stand gilt. Auf dem Kinder-Tablet gingen die ersten beiden beim Schließen verloren. Das Cookie geht bei Abrufen an GitHub Pages mit und enthält nur Sterne und Einstellungen.
- **Nur ein Push je Auftrag**, damit wenig GitHub-Kontingent verbraucht wird. Getestet wird lokal, eigene Workflows gibt es nicht.

## Physikprüfung (Version 1.1.0)
Gemessen mit `tests/physics.mjs`:
- Fall über 400 px: 0,95 s, rechnerisch 0,94 s, für alle Kugeln gleich.
- Beschleunigung am Hang: bei 15, 30 und 45 Grad 3 % unter dem Rechenwert für rollende Vollkugeln.
- Behoben: Seil konnte schieben. Kiste flog über die Rolle. Ballonschnur ließ sich aufs Dreifache dehnen. Wind ging durch Wände. Kugeln hatten die Trägheit einer Scheibe. Schlittenräder drehten sich nicht.
- Bewusst vereinfacht: Feder, Förderband, Schnappbrett, Kanone und Turbostreifen geben feste Geschwindigkeiten vor. Der Hammer hängt gespannt zur Seite, bis ihn etwas berührt. Die Klappe unterscheidet nur leicht und schwer. Spürbaren Luftwiderstand haben nur Ballons und Toast.
