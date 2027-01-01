// Elternbereich: hinter einer Rechenaufgabe liegen Pausen-Erinnerung und das Zurücksetzen.
import { btn, el, dialog } from "./dom.js"; import * as save from "../save.js"; import { forget } from "./game.js"; import { LEVELS } from "../../levels/index.js";
const SMILE = `<svg class="smile" viewBox="0 0 64 64"><circle cx="32" cy="32" r="28" fill="#ffcf33" stroke="#c98a12" stroke-width="3"/><circle cx="22" cy="26" r="4" fill="#2b3350"/><circle cx="42" cy="26" r="4" fill="#2b3350"/><path d="M17 37a16 16 0 0 0 30 0z" fill="#2b3350"/></svg>`;
const PAUSES = [30, 45, 60, 0], between = (a, b) => a + Math.floor(Math.random() * (b - a + 1));

/** Rechenaufgabe mit eigenem Ziffernfeld. done läuft nur nach der richtigen Antwort. */
function sum(app, title, head, done) {
  const v = dialog(app.ui, title, head + `<b class="task"></b>`, [["Abbrechen", "", null]]), task = v.querySelector(".task"), pad = el("div", "pad"); let a, b, typed;
  const show = () => { task.textContent = `${a} × ${b} = ${typed || "?"}`; }, fresh = () => { a = between(13, 19); b = between(6, 9); typed = ""; show(); };
  const key = k => { app.sound({ type: "tap" }); typed = k === "⌫" ? typed.slice(0, -1) : typed + k; show(); const want = String(a * b); if (typed.length < want.length) return; if (typed === want) { v.remove(); done(); } else { fresh(); v.querySelector("h2").textContent = "Leider falsch. Neue Aufgabe:"; } };
  for (const k of "1234567890⌫") pad.append(btn("", k, () => key(k), "txt")); pad.lastChild.setAttribute("aria-label", "Löschen"); v.querySelector("p").after(pad); fresh();
}
export function parents(app) {
  const wipe = () => { save.reset(); forget(); dialog(app.ui, "Alles auf Anfang!", "Die Spielstände sind zurückgesetzt.", [["Okay", "main", null]]); };
  const sure = () => dialog(app.ui, "Wirklich zurücksetzen?", "Alle Sterne und offenen Level gehen verloren.", [["Nein, behalten", "main", null], ["Ja", "", () => sum(app, "Wirklich, wirklich?", SMILE + "Dann löse erst diese Aufgabe:", wipe)]]);
  const unlock = () => {
    const main = LEVELS.filter(l => !l.unlock), v = dialog(app.ui, "Level öffnen", "Bis zu welchem Level soll alles offen sein? Sterne gibt es dafür nicht.", [["Abbrechen", "", null]]), row = el("div", "row pauses");
    for (const n of [10, 20, 30, 40, 50, 80, 110, 140, 170, 200, 230, 250]) if (n <= main.length) row.append(btn("", String(n), () => { save.open(main.slice(0, n - 1).map(l => l.id)); v.remove(); dialog(app.ui, "Erledigt!", `Die Level 1 bis ${n} sind offen.`, [["Okay", "main", null]]); }, "txt")); v.querySelector("p").after(row);
  };
  sum(app, "Für Eltern", "Bitte ausrechnen:", () => {
    const v = dialog(app.ui, "Elternbereich", "Nach wie vielen Minuten soll das Spiel an eine Pause erinnern?", [["Spielstände zurücksetzen", "stop", sure], ["Level öffnen", "", unlock], ["Fertig", "main", null]]), row = el("div", "row pauses");
    const fill = () => { row.replaceChildren(); for (const m of PAUSES) row.append(btn("", m ? String(m) : "Nie", () => { save.setPause(m); app.sound({ type: "tap" }); fill(); }, "txt" + (save.pause() === m ? " main" : ""))); }; fill(); v.querySelector("p").after(row);
    const d = save.since(); row.after(el("p", "since", (d ? `Spielstand gespeichert seit ${new Date(d).toLocaleString("de-DE", { day: "numeric", month: "long", hour: "2-digit", minute: "2-digit" })} Uhr.` : "Achtung: Dieser Browser speichert keine Spielstände.") + `<small>Beim Start gefunden: ${Object.entries(save.found).map(([n, ok]) => `${n} ${ok ? "ja" : "nein"}`).join(", ")}</small>`));
  });
}
