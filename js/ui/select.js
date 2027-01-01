import { LEVELS } from "../../levels/index.js";
import { room } from "../render/rooms.js";
import { btn, dialog, el, icon, starSvg } from "./dom.js";
import * as save from "../save.js";
const TABS = [["garage", "Garage"], ["werkstatt", "Werkstatt"], ["dachboden", "Dachboden"], ["kueche", "Küche"], ["rummel", "Rummel"], ["garten", "Garten"]];
export function select(app, arg) {
  let tab = arg?.room; if (!tab) { const n = LEVELS.find(l => save.unlocked(LEVELS, l) && !save.stars(l.id)[0]); tab = (n || LEVELS[0]).room; }
  const ui = app.ui; let bg, drawn = null;
  function overview() {
    const sum = save.total(LEVELS), next = LEVELS.find(l => l.unlock > sum), need = next && next.unlock - sum;
    const rows = TABS.map(([id, name]) => { const list = LEVELS.filter(l => l.room === id), got = list.reduce((n, l) => n + save.stars(l.id).reduce((a, b) => a + b, 0), 0); return `<div><span>${name}</span><i style="--k:${got / list.length / 3 * 100}%"></i><b>${got} / ${list.length * 3}</b></div>`; }).join("");
    const v = dialog(ui, "Deine Sterne", next ? `Noch ${need} ${need === 1 ? "Stern" : "Sterne"} bis zum Bonuslevel „${next.name}“.` : "Alle Bonuslevel sind offen!", [["Okay", "main", null]]); v.querySelector("p").after(el("div", "sum", rows));
  }
  const build = () => {
    document.body.dataset.room = tab; ui.replaceChildren(); const s = el("div", "select"), h = el("header"), sum = save.total(LEVELS);
    h.append(btn("back", "Zurück", () => app.go("title")), el("h1", "", "Such dir ein Level aus"), Object.assign(el("button", "total stars", `${starSvg(1)}<span>${sum} von ${LEVELS.filter(l => !l.unlock).length * 3}</span>`, overview), { ariaLabel: "Sterne-Übersicht" }), app.soundButton(), app.fullButton());
    const tabs = el("div", "tabs"); for (const [id, name] of TABS) if (LEVELS.some(l => l.room === id)) { const b = el("button", id === tab ? "on" : "", name, () => { tab = id; app.sound({ type: "tap" }); build(); me.resize(); }); tabs.append(b); }
    const list = LEVELS.filter(l => l.room === tab), g = el("div", "cards" + (list.length < 5 ? " few" : ""));
    for (const l of list) {
      const open = save.unlocked(LEVELS, l), st = save.stars(l.id), no = l.unlock ? "B" + (list.indexOf(l) + 1) : LEVELS.indexOf(l) + 1;
      const c = el("button", `card${open ? "" : " locked"}${st[0] ? " done" : ""}`, `<span class="no">${no}</span><span class="name">${open ? l.name : l.unlock ? `Ab ${l.unlock} Sternen` : "Noch zu"}</span><span class="stars">${open ? st.map(starSvg).join("") : `<span class="btn" style="background:none;box-shadow:none;height:36px">${icon("lock")}</span>`}</span>`, () => { if (open) app.go("game", { level: l }); });
      c.dataset.id = l.id; if (!open) c.disabled = true; g.append(c);
    }
    s.append(h, tabs, g); ui.append(s);
  };
  const me = { resize() { bg = app.layer(c => room(c, tab)); }, frame(ctx) { if (drawn !== bg) ctx.drawImage(drawn = bg, 0, 0, 1280, 720); } // steht still, also nur einmal malen
  };
  build(); return me;
}
