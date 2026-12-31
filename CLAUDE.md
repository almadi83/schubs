# Schubs! – Arbeitsanweisung

`PLAN.md` ist der Bauplan. Sagt der Nutzer sinngemäß „Lies die PLAN.md und setz alles um“, dann gilt das Folgende, ohne weitere Rückfragen.

## Start
1. `PLAN.md` ganz lesen, danach `PROGRESS.md`, falls vorhanden. Dort weitermachen, wo zuletzt aufgehört wurde.
2. Alle Etappen aus Abschnitt 11 nacheinander umsetzen, nicht nach der ersten aufhören.
3. Bei Unklarheiten die einfachste sinnvolle Lösung wählen und in `PROGRESS.md` notieren.

## Ablauf je Etappe
1. Vom aktuellen `main` aus auf einem Zweig arbeiten. Gibt die Sitzung einen Zweig vor, diesen nehmen.
2. Tests aus Abschnitt 10 ausführen, soweit sie für die Etappe schon gelten. Fehler beheben.
3. `PROGRESS.md` aktualisieren, committen, pushen.
4. Pull Request nach `main` öffnen und **selbst mergen**, sobald die Tests grün sind. Der Nutzer hat das für dieses Repo so gewünscht.
5. Prüfen, dass der Stand wirklich auf `main` liegt. Dann nächste Etappe vom neuen `main` aus.

Lässt sich kein Pull Request öffnen oder mergen, den getesteten Stand direkt nach `main` pushen. Geht auch das nicht, auf dem Zweig weiterarbeiten und es am Ende deutlich melden.

## Regeln
- GitHub Pages veröffentlicht `main`, Ordner `/ (root)`. Was nicht auf `main` liegt, ist nicht spielbar. `main` muss immer lauffähig sein.
- Kein Force-Push, keine Änderungen außerhalb dieses Repos, keine Zugangsdaten im Code.
- Das Repo ist öffentlich: keine persönlichen Angaben über Nutzer oder Familie.
- Eigenes Spiel: Name, Grafik, Figuren, Geräusche und Level selbst entwerfen, nichts aus bestehenden Spielen übernehmen.

## Abschluss
Checkliste in Abschnitt 13 durchgehen. Dann kurz auf Deutsch melden: was spielbar ist, der Link, was noch offen ist und was auf dem Tablet von Hand geprüft werden muss.
