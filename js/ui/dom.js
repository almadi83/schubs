import { Sim } from "../sim/world.js";
import { footprint } from "../sim/build.js";
import { PARTS } from "../parts/index.js";
import { drawScene } from "../render/scene.js";
// Für ältere Geräte (WebView vor Chrome 86)
if (!Element.prototype.replaceChildren) Element.prototype.replaceChildren = function (...k) { while (this.lastChild) this.lastChild.remove(); this.append(...k); };
export const el = (tag, cls = "", html = "", on) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; if (on) e.addEventListener("click", on); return e; };
const I = {
  next: '<path d="M9 5l7 7-7 7"/>', back: '<path d="M15 5l-7 7 7 7"/>', sound: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4 4 0 010 6M19 6.500a8 8 0 010 11"/>', quiet: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.500 9a4 4 0 010 6"/>', mute: '<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M17 9.500l5 5M22 9.500l-5 5"/>',
  undo: '<path d="M9 5L4 10l5 5"/><path d="M4 10h10a5 5 0 010 10h-3"/>', broom: '<path d="M14 4l-3 8M7 12h8l2 8H4z"/><path d="M8.500 20l.5-4M12.500 20l-.5-4"/>', tip: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-3.500 10.900c.6.500.9 1.200.9 2.100h5.200c0-.9.300-1.600.9-2.100A6 6 0 0012 3z"/>',
  play: '<path d="M7 4l13 8-13 8z" fill="currentColor"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>', left: '<path d="M4 5v5h5"/><path d="M4.500 10a8 8 0 111 7"/>', right: '<path d="M20 5v5h-5"/><path d="M19.500 10a8 8 0 10-1 7"/>',
  flip: '<path d="M12 3v18M9 7l-6 5 6 5zM15 7l6 5-6 5z"/>', trash: '<path d="M5 7h14M10 4h4M7 7l1 13h8l1-13"/>', full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>', lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>'
};
export const icon = n => `<svg viewBox="0 0 24 24" aria-hidden="true">${I[n]}</svg>`;
export const starSvg = on => `<svg class="star${on ? " on" : ""}" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.800l2.800 5.900 6.400.8-4.700 4.400 1.200 6.400L12 17.200l-5.700 3.100 1.200-6.400-4.700-4.400 6.400-.8z"/></svg>`;
export const btn = (name, label, on, cls = "") => { const b = el("button", "btn " + cls, (name ? icon(name) : "") + (cls.includes("txt") ? `<span>${label}</span>` : ""), on); b.setAttribute("aria-label", label); return b; };
export function bounds(spec) { const p = footprint(spec).flat(); const x = p.map(q => q[0]), y = p.map(q => q[1]); return { x0: Math.min(...x), x1: Math.max(...x), y0: Math.min(...y), y1: Math.max(...y) }; }
/** Ein einzelnes Teil zeichnen, etwa für die Leiste oder beim Ziehen. */
export function solo(spec) { return new Sim({ fixed: [], goal: { type: "all", goals: [] } }, [spec]); }
export function partIcon(spec, w, h) {
  const c = document.createElement("canvas"); c.width = w * 2; c.height = h * 2; const s = { ...spec, x: 0, y: 0 }, p = PARTS[spec.type].pic, b = p ? { x0: p[0], y0: p[1], x1: p[2], y1: p[3] } : bounds(s), k = Math.min(1, (w - 18) / (b.x1 - b.x0), (h - 16) / (b.y1 - b.y0));
  const x = c.getContext("2d"); x.scale(2, 2); x.translate(w / 2 - 2, h / 2 + 3); x.scale(k, k); x.translate(-(b.x0 + b.x1) / 2, -(b.y0 + b.y1) / 2); drawScene(x, solo(s), 1, 1); return c;
}
export function dialog(root, title, text, buttons) {
  const v = el("div", "veil"), p = el("div", "panel", `<h2>${title}</h2>${text ? `<p>${text}</p>` : ""}`), r = el("div", "row");
  for (const [label, cls, fn] of buttons) r.append(btn("", label, () => { v.remove(); fn?.(); }, "txt " + cls)); p.append(r); v.append(p); root.append(v); return v;
}
