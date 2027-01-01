// Alle Geräusche werden selbst erzeugt. Keine Musik.
let ac, out, noiseBuf, roll, on = true, live = 0; const last = {};
const LOUD = [0, .25, .8];
/** 2 laut, 1 leise, 0 aus */
export function setLevel(v) { on = v; if (out) out.gain.value = LOUD[v]; }
/** Erst nach der ersten Berührung aufrufen. */
export function unlock() {
  if (ac) { if (ac.state === "suspended" && !document.hidden) ac.resume().catch(() => {}); return; }
  const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
  try {
    ac = new AC(); const lim = ac.createDynamicsCompressor(); lim.threshold.value = -14; lim.ratio.value = 14; lim.attack.value = .002; lim.release.value = .15;
    out = ac.createGain(); out.gain.value = LOUD[+on]; out.connect(lim); lim.connect(ac.destination);
    noiseBuf = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    const n = ac.createBufferSource(); n.buffer = noiseBuf; n.loop = true; const f = ac.createBiquadFilter(); f.type = "lowpass"; f.frequency.value = 260;
    roll = ac.createGain(); roll.gain.value = 0; n.connect(f); f.connect(roll); roll.connect(out); n.start(); roll.f = f;
  } catch { ac = null; }
}
export function pause(p) { if (ac) (p ? ac.suspend() : ac.resume()).catch(() => {}); }
export function rolling(speed) { if (!ac) return; const k = Math.min(1, speed / 500); roll.gain.setTargetAtTime(k * .35, ac.currentTime, .06); roll.f.frequency.setTargetAtTime(160 + k * 500, ac.currentTime, .06); }

function env(node, v, t, len, a = .004) { const g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(v, t + a); g.gain.exponentialRampToValueAtTime(.0001, t + len); node.connect(g); g.connect(out); }
function tone(f0, f1, len, v, type = "sine", delay = 0) {
  const t = ac.currentTime + delay, o = ac.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t); if (f1 !== f0) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + len);
  env(o, v, t, len); live++; o.onended = () => live--; o.start(t); o.stop(t + len + .02);
}
function hiss(freq, len, v, type = "bandpass", q = 1, delay = 0, a) {
  const t = ac.currentTime + delay, s = ac.createBufferSource(), f = ac.createBiquadFilter(); s.buffer = noiseBuf; f.type = type; f.frequency.value = freq; f.Q.value = q; s.connect(f);
  env(f, v, t, len, a); live++; s.onended = () => live--; s.start(t, Math.random() * .5); s.stop(t + len + .02);
}
const FX = {
  impact(e) { const v = Math.min(1, e.v / 700) * .5, m = e.m || []; if (m.includes("domino")) return FX.domino(); if (m.includes("rubber")) tone(260, 120, .13, v, "sine"); else if (m.includes("metal")) { tone(900, 860, .16, v * .3, "triangle"); hiss(2400, .04, v * .4); } else if (m.includes("soft")) hiss(300, .1, v, "lowpass"); else { tone(190, 90, .1, v, "triangle"); hiss(900, .03, v * .5); } },
  domino() { hiss(1900, .035, .35, "bandpass", 3); tone(720, 540, .04, .12, "triangle"); },
  boing() { tone(150, 520, .16, .35, "triangle"); tone(520, 210, .28, .22, "sine", .14); },
  quak() { for (const d of [0, .13]) { tone(210, 330, .1, .22, "square", d); tone(105, 160, .1, .2, "sawtooth", d); } },
  honk() { tone(230, 205, .42, .22, "sawtooth"); tone(290, 260, .42, .16, "square"); },
  bell() { [[880, .3, 1.3], [1760, .16, .9], [2637, .08, .6]].forEach(([f, v, l]) => tone(f, f, l, v)); },
  bigbell() { [[330, .35, 2.4], [660, .25, 2], [990, .14, 1.4], [1580, .07, 1]].forEach(([f, v, l]) => tone(f, f, l, v)); },
  pop() { hiss(1100, .07, .4, "lowpass"); tone(420, 120, .08, .25); },
  snip() { hiss(5200, .05, .3, "highpass"); hiss(6400, .06, .3, "highpass", 1, .09); }, snap() { hiss(1800, .06, .3); tone(400, 160, .1, .15, "triangle"); },
  toaster() { tone(1050, 1050, .3, .18); hiss(1200, .06, .35); tone(180, 420, .12, .25, "triangle"); }, clack() { hiss(1300, .05, .45); tone(260, 130, .09, .3, "triangle"); },
  hum() { tone(92, 90, .52, .05, "triangle"); }, wind() { hiss(620, .6, .05, "bandpass", .7, 0, .2); }, patter() { hiss(2600, .03, .09); },
  squeak() { tone(1500, 2100, .09, .13); tone(1700, 2400, .1, .13, "sine", .13); }, tweet() { for (const d of [0, .12, .24]) tone(2100, 2900, .09, .13, "sine", d); },
  meow() { tone(560, 820, .16, .16, "triangle"); tone(820, 430, .32, .16, "triangle", .15); }, puff() { hiss(800, .22, .22, "lowpass"); }, ignite() { hiss(2300, .3, .15, "bandpass", .8, 0, .1); },
  star() { [1320, 1760, 2093].forEach((f, i) => tone(f, f, .22, .16, "sine", i * .07)); },
  goal() { [784, 1047, 1319].forEach((f, i) => tone(f, f, .4, .2, "triangle", i * .09)); }, plop(e) { const f = [784, 988, 1175][e.n || 0]; tone(f * .6, f, .09, .25); tone(f, f, .35, .2, "sine", .07); },
  tramp(e) { const v = Math.min(1, e.v / 600); tone(120, 300, .12, .3 * v + .08); tone(300, 180, .2, .15 * v, "sine", .1); }, cannon() { hiss(420, .28, .5, "lowpass"); tone(140, 45, .25, .4); }, whoosh() { hiss(1400, .3, .2, "bandpass", .8, 0, .08); },
  thud() { hiss(220, .12, .4, "lowpass"); }, snuffle() { for (const d of [0, .09, .18]) hiss(1500, .05, .16, "bandpass", 4, d); },
  pick() { tone(420, 560, .06, .12); }, drop() { tone(300, 210, .07, .18, "triangle"); }, turn() { hiss(2100, .025, .16); }, tap() { tone(520, 620, .05, .1); }
};
const GAP = { impact: .05, domino: .04, bell: .15, hum: .45, wind: .45, patter: .15, snap: .1 };
export function play(e) {
  if (!ac || !on || ac.state !== "running" || live > 22) return; const f = FX[e.type]; if (!f) return;
  const t = ac.currentTime; if (t - (last[e.type] ?? -9) < (GAP[e.type] ?? .03)) return; last[e.type] = t; f(e);
}
