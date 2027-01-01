import { LEVELS } from "../../levels/index.js";
import { room } from "../render/rooms.js";
import { btn, dialog, el, icon, starSvg } from "./dom.js";
import { ends, film, full } from "./film.js";
import * as save from "../save.js";
const ROOMS = [["garage", "Garage"], ["werkstatt", "Werkstatt"], ["dachboden", "Dachboden"], ["kueche", "Küche"], ["rummel", "Rummel"], ["garten", "Garten"], ["bahnhof", "Bahnhof"], ["baustelle", "Baustelle"], ["strand", "Strand"], ["fabrik", "Fabrik"], ["weltraum", "Weltraum"], ["labor", "Labor"], ["schloss", "Schloss"]];
// Räume mit mehr als zehn Leveln werden in Kapitel zu je zehn geteilt: "Bahnhof 1", "Bahnhof 2" …
const PAGE = 10, SIX = 6, CHAPTERS = ROOMS.flatMap(([id, name]) => { const list = LEVELS.filter(l => l.room === id), n = Math.ceil(list.length / PAGE); return Array.from({ length: n }, (_, k) => ({ id, name: n > 1 ? `${name} ${k + 1}` : name, list: list.slice(k * PAGE, k * PAGE + PAGE) })); });
export function select(app, arg) {
  const near = arg?.level || LEVELS.find(l => save.unlocked(LEVELS, l) && !save.stars(l.id)[0]) || LEVELS[0]; let at = CHAPTERS.findIndex(c => c.list.includes(near)), view = Math.floor(at / SIX);
  const ui = app.ui; let bg, drawn = null, movie = null;
  function overview() {
    const sum = save.total(LEVELS), next = LEVELS.find(l => l.unlock > sum), need = next && next.unlock - sum;
    const rows = ROOMS.map(([id, name]) => { const list = LEVELS.filter(l => l.room === id), got = list.reduce((n, l) => n + save.stars(l.id).reduce((a, b) => a + b, 0), 0); return `<div><span>${name}</span><i style="--k:${got / list.length / 3 * 100}%"></i><b>${got} / ${list.length * 3}</b></div>`; }).join("");
    const v = dialog(ui, "Deine Sterne", next ? `Noch ${need} ${need === 1 ? "Stern" : "Sterne"} bis zum Bonuslevel „${next.name}“.` : "Alle Bonuslevel sind offen!", [["Okay", "main", null]]); v.querySelector("p").after(el("div", "sum", rows));
  }
  const build = () => {
    const { id: tab, list } = CHAPTERS[at]; document.body.dataset.room = tab; ui.replaceChildren(); const s = el("div", "select"), h = el("header"), sum = save.total(LEVELS);
    h.append(btn("back", "Zurück", () => app.go("title")), el("h1", "", "Such dir ein Level aus"), Object.assign(el("button", "total stars", `${starSvg(1)}<span>${sum} von ${LEVELS.filter(l => !l.unlock).length * 3}</span>`, overview), { ariaLabel: "Sterne-Übersicht" }), app.soundButton(), app.fullButton());
    const tabs = el("div", "tabs"), flip = (d, label) => { const b = el("button", "turn", icon(d < 0 ? "back" : "next"), () => { view += d; app.sound({ type: "tap" }); build(); }); b.setAttribute("aria-label", label); b.disabled = view + d < 0 || (view + d) * SIX >= CHAPTERS.length; return b; };
    tabs.append(flip(-1, "Frühere Kapitel")); CHAPTERS.slice(view * SIX, view * SIX + SIX).forEach((c, k) => tabs.append(el("button", view * SIX + k === at ? "on" : "", c.name, () => { at = view * SIX + k; app.sound({ type: "tap" }); build(); me.resize(); }))); tabs.append(flip(1, "Weitere Kapitel"));
    const g = el("div", "cards" + (list.length < 5 ? " few" : ""));
    for (const l of list) {
      const open = save.unlocked(LEVELS, l), st = save.stars(l.id), no = l.unlock ? "B" + (list.indexOf(l) + 1) : LEVELS.indexOf(l) + 1;
      const c = el("button", `card${open ? "" : " locked"}${st[0] ? " done" : ""}`, `<span class="no">${no}</span><span class="name">${open ? l.name : l.unlock ? `Ab ${l.unlock} Sternen` : "Noch zu"}</span><span class="stars">${open ? st.map(starSvg).join("") : `<span class="btn" style="background:none;box-shadow:none;height:36px">${icon("lock")}</span>`}</span>`, () => { if (open) app.go("game", { level: l }); });
      c.dataset.id = l.id; if (!open) c.disabled = true; g.append(c);
    }
    // Geschaffte Zehnerblöcke: Der kleine Film lässt sich noch einmal ansehen
    const films = ends(list).filter(full); if (films.length) { const row = el("div", "films"); for (const n of films) row.append(btn("play", films.length > 1 ? `Film ${n}` : "Film", () => { movie = film(app, n, () => { movie = null; drawn = null; build(); }); }, "txt small")); h.querySelector("h1").after(row); }
    s.append(h, tabs, g); ui.append(s);
  };
  const me = { get film() { return movie; }, close() { movie?.close(); }, resize() { movie?.resize(); drawn = null; bg = app.layer(c => room(c, CHAPTERS[at].id)); }, frame(ctx, dt) { if (movie) return movie.frame(ctx, dt); if (drawn !== bg) ctx.drawImage(drawn = bg, 0, 0, 1280, 720); } // steht still, also nur einmal malen
  };
  build(); return me;
}
