import { room } from "../render/rooms.js";
import { C, circ, solid, rr, TAU } from "../render/draw.js";
import { btn, el } from "./dom.js";
import * as save from "../save.js";
export const VERSION = "1.1.1";
const LET = [["S", 316, C.red], ["h", 590, C.blue], ["u", 712, C.green], ["b", 836, C.orange], ["s", 950, C.purple]], BASE = 390, CX = 456, R = 78;

/** Billardkugel, die als C lesbar ist: schwarzer Körper, weißer Kreis, Öffnung rechts */
export function ballC(ctx, r, open) {
  const path = () => { ctx.beginPath(); const w = .62 * open; ctx.arc(0, 0, r, w, TAU - w); if (open > .02) { ctx.lineTo(r * .36, -r * .3 * open); ctx.arc(0, 0, r * .47, -w, w); } ctx.closePath(); };
  ctx.save(); ctx.translate(4, 9); path(); ctx.fillStyle = "rgba(43,51,80,.18)"; ctx.fill(); ctx.restore();
  path(); ctx.lineWidth = 16; ctx.lineJoin = "round"; ctx.strokeStyle = "#fff"; ctx.stroke();
  const g = ctx.createRadialGradient(-r * .35, -r * .45, r * .08, 0, 0, r); g.addColorStop(0, "#646b84"); g.addColorStop(.4, "#1e2230"); g.addColorStop(1, "#080a10"); path(); ctx.fillStyle = g; ctx.fill();
  circ(ctx, 0, 0, r * .47); ctx.fillStyle = "#fff"; ctx.fill();
}
export function title(app) {
  document.body.dataset.room = "garage";
  let t = 0; const ui = app.ui; ui.replaceChildren();
  const start = btn("", "Spielen", () => app.go("select"), "txt main title-play"); const corner = el("div", "corner"); corner.append(app.soundButton());
  if (document.fullscreenEnabled) corner.append(btn("full", "Vollbild", () => { (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen())?.catch?.(() => {}); }));
  ui.append(start, corner, el("div", "version", "Version " + VERSION));
  let bg;
  return {
    resize() { bg = app.layer(c => { room(c, "garage"); }); },
    frame(ctx, dt) {
      t += dt; ctx.drawImage(bg, 0, 0, 1280, 720);
      // Kugel rollt von links herein, hüpft und plumpst in die Lücke
      const k = Math.min(1, t / 1.5), land = t - 1.5; const x = -120 + (CX + 120) * k; const roll = (x - CX) / R;
      let y = BASE - R + 4; if (k < 1) { const h = Math.max(0, (k - .55) / .45); y -= Math.sin(h * Math.PI) * 190 * (h > 0 ? 1 : 0); }
      const sq = land > 0 && land < .5 ? Math.sin(land * 22) * (.5 - land) * .22 : 0;
      ctx.font = "700 214px Fredoka, sans-serif"; ctx.textAlign = "center"; ctx.textBaseline = "alphabetic"; ctx.lineJoin = "round";
      const letter = (s, x, c, i) => {
        const hop = land > 0 ? Math.max(0, Math.sin(Math.min(1, Math.max(0, land * 3 - i * .35)) * Math.PI)) * 18 : 0;
        ctx.save(); ctx.translate(x, BASE - hop); if (s === "!") ctx.rotate(land > .1 ? Math.sin(t * 9) * .22 * Math.max(.12, Math.exp(-(land - .1) * 1.1)) : 0);
        ctx.fillStyle = "rgba(43,51,80,.16)"; ctx.strokeStyle = "rgba(43,51,80,.12)"; ctx.lineWidth = 18; ctx.strokeText(s, 4, 9); ctx.strokeStyle = "#fff"; ctx.strokeText(s, 0, 0); ctx.fillStyle = c; ctx.fillText(s, 0, 0); ctx.restore();
      };
      LET.forEach(([s, x, c], i) => letter(s, x, c, i ? i : 0)); letter("!", 1030, C.yellow, 5);
      ctx.save(); ctx.translate(x, y + sq * R); ctx.scale(1 + sq, 1 - sq); ctx.save(); ctx.rotate(roll); ballC(ctx, R, 1); ctx.restore();
      ctx.beginPath(); ctx.ellipse(-R * .42, -R * .62, R * .24, R * .12, -.6, 0, TAU); ctx.fillStyle = "rgba(255,255,255,.8)"; ctx.fill(); ctx.restore();
      if (land > 0 && !this.hit) { this.hit = true; app.sound({ type: "drop" }); }
    }
  };
}
