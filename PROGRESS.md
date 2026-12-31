# Fortschritt

## Fertig
- Etappen 1–4: Grundgerüst, Bedienung, Look, Level 1–10 (Garage) mit Tests.

## Offen
- Etappen 5–8: Level 11–30, Bonuslevel, Feinschliff.

## Entscheidungen
- **Physik:** Planck.js 1.4.2 (MIT) liegt unverändert (nur ohne Source-Map-Verweis) in `vendor/planck.js`.
- **Schrift:** Fredoka (SIL Open Font License) in `assets/`.
- **Spielfeld:** Boden bei y = 600, darunter liegt die Teileleiste. So bleibt alles bei 1280 × 720.
- **Stehende Teile** (Dominos, Frosch, Kerze …) sinken beim Loslassen auf die nächste Fläche. Bei der Toleranzmessung zählen deshalb nur Verschiebungen, die wirklich einen anderen Aufbau ergeben.
- **Zusatzprüfung:** Jedes Teil der Musterlösung muss nötig sein.
- **Bonus:** meist ein Glitzerstern abseits des einfachsten Wegs.
- **Förderband, Feder, Schnappbrett** geben eine feste Geschwindigkeit vor statt über Reibung zu wirken. Das ist für Kinder vorhersehbarer.
