# Fortschritt

Alle acht Etappen aus `PLAN.md` sind umgesetzt: 30 Level, 3 Bonuslevel, vier Räume, Töne, Sterne, Speicherstand, Tests.

## Checkliste (Abschnitt 13)
- [x] 30 Level und 3 Bonuslevel vorhanden, alle Lösbarkeitstests grün
- [x] Browsertest grün (1280 × 800 und 1280 × 680, Touch), keine Konsolenfehler
- [x] Alle Screenshots angesehen und nachgebessert
- [x] Kein Laden von fremden Servern (wird im Browsertest geprüft)
- [x] README, CHANGELOG und PROGRESS aktuell
- [x] Alles nach `main` gemergt

## Von Hand auf dem Fire-Tablet zu prüfen
Diese Punkte lassen sich hier nicht nachstellen:
- **Flüssigkeit**, vor allem Level 20, 26, 30 und das dritte Bonuslevel. Ruckelt es, schaltet das Spiel nach etwa 90 Bildern selbst auf einfachere Grafik, danach auf geringere Auflösung.
- **Töne:** Klang, Lautstärke, ob der Ballonknall erschreckt. Die Geräusche sind nur technisch geprüft, angehört hat sie noch niemand.
- **Fingergefühl** beim Ziehen und Drehen, auch am Rand des Bildschirms.
- **Silk-Browser und Amazon Kids:** Vollbildknopf, Freigabe der Adresse, ob der Spielstand nach dem Schließen erhalten bleibt.
- **Schwierigkeit:** Ob Kinder ab 9 die Level gut finden, zu leicht oder zu schwer, zeigt erst das Ausprobieren.

## Bekannte Abweichungen vom Plan
- **Level 17:** Der Schlitten steht schon oben und wird nur losgeschnitten. Das Hochziehen ist entfallen, weil Hochziehen und Loslassen in einem Level schwer zu durchschauen wäre.
- **Level 24, 8 und 9** lassen wenig Spielraum zum Verschieben, weil das Teil auf der Fläche steht. Dort zählen nur zwei Varianten der Toleranzmessung.
- **Sterne:** Der Bonus ist oft ein sichtbarer Glitzerstern statt ganz versteckt. So wissen Kinder, wonach sie suchen.
- **Bilder jedes Levels** macht der Browsertest bei 1280 × 680. Bei 1280 × 800 ist die Spielfläche nur größer skaliert, sonst gleich.

## Entscheidungen
- **Optik:** Auf Wunsch des Auftraggebers fülliger und räumlicher: Tiefe nach hinten rechts oben, Lichtkante, Schatten. Zentral in `solid()` in `js/render/draw.js`.
- **Physik:** Planck.js 1.4.2 (MIT), nur ohne Source-Map-Verweis, in `vendor/planck.js`.
- **Schrift:** Fredoka (SIL Open Font License) in `assets/`.
- **Spielfeld:** Boden bei y = 600, darunter liegt die Teileleiste.
- **Stehende Teile** (Dominos, Frosch, Kerze …) sinken beim Loslassen auf die nächste Fläche. Bei der Toleranzmessung zählen nur Verschiebungen, die wirklich einen anderen Aufbau ergeben.
- **Zusatzprüfung:** Jedes Teil der Musterlösung muss nötig sein.
- **Förderband, Feder, Schnappbrett** geben eine feste Geschwindigkeit vor. Das ist für Kinder vorhersehbarer als Reibung.
- **Frosch** schlüpft beim Absprung unter dem Auslöser weg, sonst würde er festgehalten.
- **Seile** dürfen beim harten Ruck kurz höchstens 2 % nachgeben.
