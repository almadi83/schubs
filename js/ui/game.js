import { LEVELS } from "../../levels/index.js";
import { PARTS } from "../parts/index.js";
import { Sim, DT, FLOOR, S } from "../sim/world.js";
import { valid, snap, footprint, overlap, settle } from "../sim/build.js";
import { disc } from "../sim/shapes.js";
import { room } from "../render/rooms.js";
import { drawScene, drawStatic } from "../render/scene.js";
import * as fx from "../render/particles.js";
import { btn, el, icon, starSvg, bounds, solo, partIcon, dialog } from "./dom.js";
import { block, film, full } from "./film.js";
import * as save from "../save.js";

const LIFT = 70; // so weit schwebt das Teil über dem Finger
const OFFER = 8; // so viele verschiedene Versuche, bis gefragt wird. Nach einem Nein erst nach ebenso vielen neuen wieder
const memo = new Map(); // Aufbau je Level, solange die Seite offen ist

// Tipps je Level: wie viele genutzt (steht im Spielstand), Sekunden bis zum nächsten, zuletzt gezeigtes Teil. Verlassen stellt die Uhr nicht zurück
const wait = used => (used * 2 + 3) * 60, helps = new Map(); // erst 3 Minuten, dann 5, 7, 9 …
const clock = s => { const n = Math.max(1, Math.ceil(s)); return Math.floor(n / 60) + ":" + String(n % 60).padStart(2, "0"); };
export const forget = () => { memo.clear(); helps.clear(); };

export function game(app, { level }) {
  document.body.dataset.room = level.room;
  let placed = (memo.get(level.id) || []).map(p => ({ ...p })), sim, bg, running = false, acc = 0, t = 0;
  let selected = null, drag = null, ghost = null, tries = 0, over = false, offered = false, movie = null;
  if (!helps.has(level.id)) helps.set(level.id, { used: save.tips(level.id), wait: wait(save.tips(level.id)), shown: null }); const help = helps.get(level.id);
  const built = new Set(); let ask = OFFER; // verschiedene erfolglose Aufbauten; ab wann ein Tipp angeboten wird
  const ui = app.ui; ui.replaceChildren(); fx.clear();
  const no = level.unlock ? "Bonus" : "Level " + (LEVELS.indexOf(level) + 1);
  const top = el("div", "top"), goal = el("div", "goal", `${level.task}<small>${no} · ${level.name}</small>`);
  const clean = btn("broom", "Aufräumen", () => { if (running || !placed.length) return; dialog(ui, "Aufräumen?", "Alle deine Teile wandern zurück in die Leiste.", [["Nein", "", null], ["Ja, aufräumen", "main", () => { placed = []; selected = null; change(); }]]); });
  const past = [], undo = btn("undo", "Rückgängig", () => { if (running || over || drag || !past.length) return; placed = past.pop(); selected = null; app.sound({ type: "drop" }); change(true); });
  const later = btn("", "Später machen", postpone, "txt small"); later.hidden = true;
  const lamp = btn("tip", "Tipp", tip, "lamp"), left = el("span", "left"); lamp.append(left); let shownTime = null;
  top.append(btn("back", "Zurück zur Auswahl", leave), clean, undo, goal, later, lamp, app.soundButton(), app.fullButton());
  const tray = el("div", "tray"), items = el("div", "items"), start = btn("play", "Start", toggle, "txt go start"); tray.append(items, start);
  const tools = el("div", "tools"); tools.hidden = true; let bubble = null;
  ui.append(top, tray, tools);

  const used = type => placed.filter(p => p.type === type).length + (drag && !drag.from && drag.spec.type === type ? 1 : 0);
  function fillTray() {
    items.replaceChildren();
    for (const inv of level.inventory) {
      const part = PARTS[inv.type], left = inv.count - used(inv.type), spec = { type: inv.type, angle: inv.angle ?? part.angle ?? 0 };
      const b = el("button", "item" + (left ? "" : " empty"), `<b>${left}</b>${part.name}`); b.dataset.type = inv.type; b.prepend(partIcon(spec, 120, 60));
      b.addEventListener("pointerdown", e => { if (left > 0 && !running && !drag) { e.preventDefault(); select(null); grab(e, spec, null); } }); items.append(b);
    }
  }
  function rebuild() { sim = new Sim(level, placed); }
  function change(back) {
    for (const p of [...placed].sort((a, b) => b.y - a.y)) p.y = settle(level, placed, p, p).y;
    const before = memo.get(level.id) || []; if (!back && JSON.stringify(before) !== JSON.stringify(placed)) past.push(before.map(p => ({ ...p })));
    memo.set(level.id, placed.map(p => ({ ...p }))); if (ghost && placed.some(p => near(p, ghost.spec))) ghost = null; rebuild(); fillTray(); showTools(); mode(); }
  const near = (p, g) => p.type === g.type && Math.hypot(p.x - g.x, p.y - g.y) < 21 && turned(p.angle, g.angle) && !p.flip === !g.flip;
  const turned = (a = 0, b = 0) => ((a - b) % 360 + 360) % 360 === 0;

  // ---- Ziehen ----
  function grab(e, spec, from) {
    if (bubble) say(null);
    const b = bounds({ ...spec, x: 0, y: 0 });
    drag = { id: e.pointerId, spec: { ...spec }, from, cx: (b.x0 + b.x1) / 2, cy: (b.y0 + b.y1) / 2, lift: e.pointerType === "mouse" ? 0 : LIFT, last: from ? { ...from } : null, ok: false, moved: !!from };
    if (from) { placed = placed.filter(p => p !== from); rebuild(); } else fillTray();
    drag.sx = e.clientX; drag.sy = e.clientY; app.sound({ type: "pick" }); move(e);
  }
  function move(e) {
    if (!drag || e.pointerId !== drag.id) return; const p = app.point(e); if (Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) > 10) drag.moved = true;
    drag.py = p.y; const s = drag.spec; s.x = snap(p.x - drag.cx); s.y = snap(p.y - drag.lift - drag.cy);
    drag.ok = valid(level, placed, s); if (drag.ok) drag.last = { ...s }; drag.sim = solo(s);
  }
  function drop(e, cancel) {
    if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
    let spec = null;
    if (!d.moved) spec = freeSpot(d.spec);
    else if (d.py > FLOOR + 20 && !cancel) spec = null;                       // zurück in die Leiste
    else spec = d.ok ? d.spec : d.from ? { ...d.from } : d.last && Math.hypot(d.last.x - d.spec.x, d.last.y - d.spec.y) < 90 ? d.last : null;
    if (spec) { spec = settle(level, placed, spec); placed.push(spec); selected = spec; app.sound({ type: "drop" }); } else selected = null;
    change();
  }
  function freeSpot(s) { for (let r = 0; r < 30; r++) for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, -1]]) { const q = { ...s, x: 640 + dx * r * 20, y: 340 + dy * r * 20 }; if (valid(level, placed, q)) return q; } return null; }
  function hitPiece(p) {
    const probe = disc(p.x, p.y, 18); let best = null, bd = 1e9;
    for (const s of placed) if (footprint(s).some(f => overlap(f, probe))) { const b = bounds(s), d = Math.hypot((b.x0 + b.x1) / 2 - p.x, (b.y0 + b.y1) / 2 - p.y); if (d < bd) { bd = d; best = s; } } return best;
  }
  let press = null;
  const down = e => { endIntro(); if (running || over || drag || press) return; const p = app.point(e), s = hitPiece(p); press = { id: e.pointerId, s, x: e.clientX, y: e.clientY }; };
  const moved = e => { if (press && press.id === e.pointerId && press.s && Math.hypot(e.clientX - press.x, e.clientY - press.y) > 9) { const s = press.s; press = null; select(null); grab(e, s, s); return; } move(e); };
  const up = e => { if (press?.id === e.pointerId) { select(press.s); press = null; } drop(e, e.type === "pointercancel"); };
  app.canvas.addEventListener("pointerdown", down); window.addEventListener("pointermove", moved); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);

  // ---- Werkzeuge am angetippten Teil ----
  function select(s) { selected = s; showTools(); }
  function edit(fn) { const s = selected, q = { ...s }; for (let k = 0; k < 24; k++) { fn(q); if (valid(level, placed, q, s)) { Object.assign(s, q); app.sound({ type: "turn" }); change(); return; } } }
  function showTools() {
    tools.replaceChildren(); tools.hidden = !selected || running; if (tools.hidden) return; const part = PARTS[selected.type];
    const turn = d => () => edit(q => { q.angle = (((q.angle || 0) + d) % 360 + 540) % 360 - 180; });
    if (part.rotate) tools.append(btn("left", "Nach links drehen", turn(-15)), btn("right", "Nach rechts drehen", turn(15)));
    if (part.flip) tools.append(btn("flip", "Spiegeln", () => { const s = selected, q = { ...s, flip: !s.flip }; if (valid(level, placed, q, s)) { s.flip = q.flip; app.sound({ type: "turn" }); change(); } }));
    tools.append(btn("trash", "Entfernen", () => { placed = placed.filter(p => p !== selected); selected = null; app.sound({ type: "drop" }); change(); }));
    const b = bounds(selected), w = tools.children.length * 68 + 4; tools.style.left = Math.max(8, Math.min(1272 - w, (b.x0 + b.x1) / 2 - w / 2)) + "px"; const above = b.y0 - 92; tools.style.top = (above > 72 ? above : Math.min(528, b.y1 + 18)) + "px";
  }

  // ---- Start und Stopp ----
  function toggle() { if (over || drag) return; running ? stop() : go(); }
  function go() { select(null); say(null); rebuild(); running = true; acc = 0; offered = false; tries++; mode(); app.sound({ type: "tap" }); }
  function stop() { if (!sim.done && placed.length) built.add(JSON.stringify(placed.map(p => [p.type, p.x, p.y, p.angle || 0, !!p.flip]).sort())); running = false; app.rolling(0); fx.clear(); say(null); rebuild(); mode(); if (tries >= 5 && !save.passed(level.id)) later.hidden = false; if (built.size >= ask && help.wait <= 0 && !save.stars(level.id)[0]) { ask = built.size + OFFER; say(help.used ? "Möchtest du noch einen Tipp?" : "Möchtest du einen Tipp?", btn("", "Ja, gern", tip, "txt main small"), btn("", "Nein, danke", () => say(null), "txt small")); } }
  function mode() { start.className = "btn txt start " + (running ? "stop" : "go"); start.innerHTML = icon(running ? "stop" : "play") + `<span>${running ? "Stopp" : "Start"}</span>`; tray.classList.toggle("running", running); clean.style.opacity = running ? .4 : 1; undo.style.opacity = running || !past.length ? .4 : 1; }
  function say(text, ...buttons) { bubble?.remove(); bubble = null; if (text) { bubble = el("div", "bubble", `<span>${text}</span>`); bubble.append(...buttons); ui.append(bubble); } }
  function tip() {
    if (over) return; const close = () => btn("close", "Schließen", () => say(null)), missing = () => level.solution.find(g => !placed.some(p => near(p, g)));
    const point = spec => { help.shown = spec; ghost = { spec, sim: solo(spec) }; say(`So kann das Teil liegen: ${PARTS[spec.type].name}`, close()); };
    // Was schon gezeigt wurde, darf man immer wieder ansehen
    if (help.shown && !placed.some(p => near(p, help.shown))) { if (running) stop(); return point(help.shown); }
    if (help.wait > 0) return say(help.used === 1 ? `${level.hint} <small>Nächster Tipp in ${clock(help.wait)} Minuten.</small>` : `${help.used ? "Den nächsten" : "Den ersten"} Tipp gibt es in ${clock(help.wait)} Minuten. Probier es erst selbst!`, close());
    if (running) stop();
    if (help.used && !missing()) return say(placed.length > level.solution.length ? "Die richtigen Teile liegen. Was sonst noch herumliegt, brauchst du nicht." : "Alles liegt richtig. Drück auf Start!", close());
    const has = save.stars(level.id).reduce((a, b) => a + b, 0), cap = Math.max(1, 2 - help.used), stars = n => n + (n === 1 ? " Stern" : " Sterne");
    say(null); dialog(ui, "Willst du wirklich einen Tipp?", has > cap ? `Deine ${stars(has)} behältst du. Neue gibt es dann für dieses Level nicht.` : help.used > 1 ? "Es bleibt bei höchstens 1 Stern für dieses Level." : `Wenn du dir jetzt einen Tipp holst, gibt es bei der Lösung einen Stern weniger, also höchstens ${stars(cap)}.`, [[has > cap || help.used > 1 ? "Ja, Tipp zeigen" : "Ja, mit einem Stern bezahlen", "", () => { help.used = save.useTip(level.id); help.wait = wait(help.used); help.used === 1 ? say(level.hint, close()) : point(missing()); }], ["Nein, selbst knobeln", "main", null]]);
  }
  /** Jeder Tipp kostet einen Stern dieses Levels, der fürs Ziel bleibt immer. Was schon geholt ist, bleibt. */
  function limit(got) {
    const has = save.stars(level.id), cap = help.used ? Math.max(1, 3 - help.used) : 3; let n = has.reduce((a, b) => a + b, 0); const out = [...got];
    for (const i of [0, 2, 1]) if (got[i] && !has[i]) { if (n < cap || i === 0) n++; else out[i] = 0; } return out;
  }
  function postpone() { save.skip(level.id); const n = nextLevel(); n ? app.go("game", { level: n }) : leave(); }
  function nextLevel() { const n = LEVELS[LEVELS.indexOf(level) + 1]; return n && save.unlocked(LEVELS, n) ? n : null; }
  function leave() { app.go("select", { level }); }

  function finish() {
    over = true; app.rolling(0); const made = [1, placed.length <= level.parPieces ? 1 : 0, sim.bonus ? 1 : 0], got = limit(made), part = block(level), had = full(part), best = save.award(level.id, got);
    if (!had && full(part)) { movie = film(app, part, () => { movie = null; document.body.dataset.room = level.room; result(got, best, made); }); return; }
    result(got, best, made);
  }
  function result(got, best, made) {
    fx.confetti();
    const v = el("div", "veil"), p = el("div", "panel", "<h2>Geschafft!</h2>"), r = el("div", "result"), old = i => best[i] && !got[i];
    ["Ziel erreicht", `Höchstens ${level.parPieces} ${level.parPieces === 1 ? "Teil" : "Teile"}`, "Geheimer Bonus"].forEach((name, i) => { const d = el("div", got[i] || old(i) ? "on" : "off", starSvg(got[i] || old(i)) + `<span>${name}${old(i) ? "<br>(schon geholt)" : made[i] && !got[i] ? "<br>(mit Tipp nicht)" : ""}</span>`); d.firstChild.style.animationDelay = .25 + i * .35 + "s"; if (got[i]) app.after(.3 + i * .35, () => app.sound({ type: "plop", n: i })); r.append(d); });
    const row = el("div", "row"), n = nextLevel(); row.append(btn("", "Nochmal", () => { v.remove(); over = false; stop(); }, "txt"), btn("", n ? "Weiter" : "Zur Auswahl", () => (n ? app.go("game", { level: n }) : leave()), "txt main"));
    p.append(r, row); v.append(p); ui.append(v);
  }
  function step() {
    sim.step(); for (const e of sim.events) { app.sound(e); if (e.type === "pop") fx.burst(e.x, e.y, 16, e.color); if (e.type === "star") fx.burst(e.x, e.y, 14, "#ffcf33"); } sim.events.length = 0;
    if (over) return;
    if (sim.done && sim.time > sim.doneAt + (sim.bonus || !level.bonus ? 1 : 2.4)) finish();
    else if (!sim.done && !offered && (sim.idle || sim.time > 40)) { offered = true; say("Nochmal probieren?", btn("", "Ja, zurück", stop, "txt main small"), ...(tries >= 5 && !save.passed(level.id) ? [btn("", "Später machen", postpone, "txt small")] : [])); }
  }
  // ---- Ziel kurz einblenden ----
  const ids = g => g.goals ? g.goals.flatMap(ids) : [...(g.object ? [g.object] : []), ...(g.targets || [g.target])];
  const aims = ids(level.goal).map(id => bounds(level.fixed.find(f => f.id === id))).map(b => ({ x: (b.x0 + b.x1) / 2, y: (b.y0 + b.y1) / 2, r: Math.max(b.x1 - b.x0, b.y1 - b.y0) / 2 + 16 }));
  let intro = el("div", "intro", `<small>${no}</small><b>${level.task}</b>`), introAt = 0; ui.append(intro);
  function endIntro() { if (!intro) return; const e = intro; intro = null; e.classList.add("off"); setTimeout(() => e.remove(), 380); }
  ui.addEventListener("pointerdown", endIntro, true);
  function drawAims(ctx) { for (const a of aims) { ctx.lineWidth = 7; ctx.strokeStyle = "#fff"; ctx.beginPath(); const r = a.r + Math.sin(t * 6) * 6; ctx.arc(a.x, a.y, r, 0, 7); ctx.stroke(); ctx.lineWidth = 4; ctx.strokeStyle = "#ff5a5f"; ctx.stroke(); } }
  fillTray(); rebuild(); mode();
  return {
    get state() { return { running, over, placed, sim, tries, help }; },
    resize() { movie?.resize(); const s = new Sim(level); bg = app.layer(c => { room(c, level.room); drawStatic(c, s); }); },
    get film() { return movie; },
    frame(ctx, dt) {
      if (movie) return movie.frame(ctx, dt);
      t += dt; if (!over && help.wait > 0) help.wait -= dt;
      const time = help.wait > 0 ? clock(help.wait) : ""; if (time !== shownTime) { left.textContent = shownTime = time; lamp.classList.toggle("wait", !!time); }
      if (intro && (introAt += Math.min(dt, .1)) > 3.4) endIntro();
      if (running) { acc = Math.min(acc + dt, DT * 5); while (acc >= DT) { step(); acc -= DT; if (!running) break; } }
      if (running && !over) { let v = 0; for (const [i, b] of sim.dynamics()) if (i.part.rolls) for (let c = b.getContactList(); c; c = c.next) if (c.contact.isTouching()) { const q = b.getLinearVelocity(); v = Math.max(v, Math.hypot(q.x, q.y) * S); break; } app.rolling(v); }
      ctx.drawImage(bg, 0, 0, 1280, 720);
      if (!running && ghost) { ghost.layer = ghost.layer || app.layer(c => drawScene(c, ghost.sim, 1, 0)); ctx.globalAlpha = .4 + Math.sin(t * 4) * .12; ctx.drawImage(ghost.layer, 0, 0, 1280, 720); ctx.globalAlpha = 1; }
      if (selected && !running) { ctx.setLineDash([9, 7]); ctx.lineDashOffset = -t * 20; ctx.lineWidth = 3; ctx.strokeStyle = "#3d8bfd"; const b = bounds(selected); ctx.strokeRect(b.x0 - 9, b.y0 - 9, b.x1 - b.x0 + 18, b.y1 - b.y0 + 18); ctx.setLineDash([]); }
      drawScene(ctx, sim, running ? acc / DT : 1, t);
      if (intro) drawAims(ctx);
      if (drag) { drawScene(ctx, drag.sim, 1, t); if (!drag.ok) { ctx.fillStyle = "rgba(255,60,70,.42)"; for (const f of footprint(drag.spec)) { ctx.beginPath(); f.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.fill(); } } }
      fx.draw(ctx, dt);
    },
    close() { movie?.close(); ui.removeEventListener("pointerdown", endIntro, true); app.canvas.removeEventListener("pointerdown", down); window.removeEventListener("pointermove", moved); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); app.rolling(0); fx.clear(); }
  };
}
