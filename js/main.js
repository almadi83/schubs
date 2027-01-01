import { title } from "./ui/title.js"; import { select } from "./ui/select.js"; import { game } from "./ui/game.js";
import { btn, dialog, icon } from "./ui/dom.js"; import * as save from "./save.js"; import * as audio from "./audio.js";
import { setSimple } from "./render/draw.js";
const W = 1280, H = 720, SCREENS = { title, select, game };
const stage = document.getElementById("stage"), canvas = document.getElementById("field"), ui = document.getElementById("ui"), ctx = canvas.getContext("2d");
let level = 0, scale = 1, px = 1, screen = null, timers = [];

const app = {
  ui, canvas, sound: e => audio.play(e), rolling: v => audio.rolling(v), after: (s, fn) => timers.push(setTimeout(fn, s * 1000)),
  go(name, arg) { timers.forEach(clearTimeout); timers = []; screen?.close?.(); if (name !== "title") audio.play({ type: "tap" }); screen = SCREENS[name](app, arg); screen.name = name; screen.resize(); },
  point(e) { const r = stage.getBoundingClientRect(); return { x: (e.clientX - r.left) / scale, y: (e.clientY - r.top) / scale }; },
  /** Einmal vorab gezeichnete Fläche in Bildschirmauflösung */
  layer(draw) { const c = document.createElement("canvas"); c.width = canvas.width; c.height = canvas.height; const x = c.getContext("2d"); x.scale(px, px); draw(x); return c; },
  soundButton() {
    const look = () => { const v = save.sound(); b.innerHTML = icon(["mute", "quiet", "sound"][v]); b.setAttribute("aria-label", ["Ton ist aus", "Ton ist leise", "Ton ist laut"][v]); };
    const b = btn("sound", "Ton", () => { const v = (save.sound() + 2) % 3; save.setSound(v); audio.setLevel(v); look(); app.sound({ type: "tap" }); }); look(); return b;
  },
  /** Vollbildknopf; nichts, wenn der Browser es nicht kann */
  fullButton() { return document.fullscreenEnabled ? btn("full", "Vollbild", () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())?.catch?.(() => {}); }) : ""; }
};
let size = "";
function resize() {
  const w = window.innerWidth, h = window.innerHeight, now = [w, h, level > 1, window.devicePixelRatio].join(); if (!w || !h || now === size) return; size = now; scale = Math.min(w / W, h / H); const dpr = Math.min(level > 1 ? 1 : 2, window.devicePixelRatio || 1);
  Object.assign(stage.style, { width: W * scale + "px", height: H * scale + "px", left: (w - W * scale) / 2 + "px", top: (h - H * scale) / 2 + "px" }); ui.style.transform = `scale(${scale})`; document.body.style.setProperty("--line", (h - H * scale) / 2 + 600 * scale + "px");
  canvas.width = Math.round(W * scale * dpr); canvas.height = Math.round(H * scale * dpr); px = canvas.width / W; screen?.resize();
}
// Ruckelt es länger, wird schrittweise einfacher gezeichnet
let sum = 0, frames = 0;
function watch(dt) {
  if (dt >= .1 || level > 1) return; sum += dt; if (++frames < 90) return;
  if (sum / frames > .027) { level++; setSimple(true); if (level > 1) resize(); } sum = frames = 0;
}
// Sanfte Pausen-Erinnerung: zählt nur sichtbare Spielzeit und stört nie beim Bauen oder während einer Kettenreaktion
let played = 0, touched = 0, away = 0;
for (const n of ["pointerdown", "pointermove", "pointerup"]) window.addEventListener(n, () => { touched = performance.now(); }, { capture: true, passive: true });
function rest(now, dt) {
  if (screen.name === "title") return; played += dt; const m = save.pause(), s = screen.state;
  if (!m || played < m * 60 || now - touched < 3000 || s?.running || s?.over || ui.querySelector(".veil, .film")) return;
  played = 0; dialog(ui, "Kleine Pause?", `Du spielst schon ${m} Minuten. Streck dich mal und schau aus dem Fenster!`, [["Okay", "main", null]]);
}
let before = 0;
function loop(now) { requestAnimationFrame(loop); const dt = Math.min(.1, (now - before) / 1000 || 0); before = now; if (document.hidden || !screen) return; watch(dt); rest(now, dt); ctx.setTransform(px, 0, 0, px, 0, 0); screen.frame(ctx, dt); }

audio.setLevel(save.sound());
for (const n of ["pointerdown", "pointerup", "touchend"]) window.addEventListener(n, () => audio.unlock(), { capture: true, passive: true });
document.addEventListener("visibilitychange", () => { audio.pause(document.hidden); if (document.hidden) away = Date.now(); else if (Date.now() - away > 300000) played = 0; before = performance.now(); });
for (const n of ["contextmenu", "gesturestart", "dblclick", "selectstart", "dragstart"]) document.addEventListener(n, e => e.preventDefault());
document.addEventListener("touchmove", e => e.preventDefault(), { passive: false });
// Beim Vollbild meldet der Browser viele Größen nacheinander: höchstens einmal je Bild neu zeichnen
let asked = 0; window.addEventListener("resize", () => { cancelAnimationFrame(asked); asked = requestAnimationFrame(resize); });
const fonts = document.fonts ? Promise.race([Promise.all([document.fonts.load("700 40px Fredoka"), document.fonts.load("500 20px Fredoka")]), new Promise(r => setTimeout(r, 1500))]).catch(() => {}) : Promise.resolve();
Promise.all([fonts, save.ready]).then(() => { audio.setLevel(save.sound()); resize(); app.go("title"); requestAnimationFrame(loop); });
window.schubs = { get screen() { return screen; }, set played(s) { played = s; } }; // für den Browsertest
