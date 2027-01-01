// node tools/icons.cjs : zeichnet die Symbole für Startbildschirm, Lesezeichen und Vorschau neu (braucht Playwright)
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const { serve } = await import("./server.mjs"), s = await serve(8125), b = await chromium.launch(), p = await b.newPage(); await p.goto("http://localhost:8125/");
  const out = await p.evaluate(async () => {
    const { ballC } = await import("/js/ui/title.js"), { room } = await import("/js/render/rooms.js"); await document.fonts.load("700 100px Fredoka"); const res = {};
    const draw = (name, w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); res[name] = c.toDataURL("image/png"); };
    const text = (x, s, px, py, size, color, edge) => { x.font = `700 ${size}px Fredoka`; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = edge; x.strokeStyle = "#fff"; x.strokeText(s, px, py); x.fillStyle = color; x.fillText(s, px, py); };
    const ball = (x, px, py, r, open = 0) => { x.save(); x.translate(px, py); x.scale(r / 78, r / 78); ballC(x, 78, open); x.beginPath(); x.ellipse(-33, -48, 19, 9, -.6, 0, 7); x.fillStyle = "rgba(255,255,255,.85)"; x.fill(); x.restore(); };
    const back = x => { let g = x.createLinearGradient(0, 0, 512, 512); g.addColorStop(0, "#4fc3ff"); g.addColorStop(.55, "#3f7dfb"); g.addColorStop(1, "#7a4df0"); x.fillStyle = g; x.fillRect(0, 0, 512, 512); g = x.createRadialGradient(215, 185, 20, 215, 185, 300); g.addColorStop(0, "rgba(255,255,255,.5)"); g.addColorStop(1, "rgba(255,255,255,0)"); x.fillStyle = g; x.fillRect(0, 0, 512, 512); };
    const mini = n => x => { x.scale(n / 512, n / 512); back(x); ball(x, 220, 260, 170, 1); x.translate(430, 380); text(x, "!", 0, 0, 340, "#ffcf33", 36); };
    const icon = n => x => { x.scale(n / 512, n / 512); back(x);
      x.save(); x.translate(256, 300); x.rotate(.2); x.beginPath(); x.roundRect(-330, 0, 660, 34, 17); x.fillStyle = "rgba(20,25,80,.22)"; x.save(); x.translate(4, 14); x.fill(); x.restore(); const g = x.createLinearGradient(0, 0, 0, 34); g.addColorStop(0, "#ffe27a"); g.addColorStop(1, "#ffb627"); x.fillStyle = g; x.fill(); x.restore();
      x.lineCap = "round"; x.lineWidth = 13; x.strokeStyle = "rgba(255,255,255,.75)"; for (const [a, b, l] of [[92, 92, 44], [66, 140, 46], [72, 188, 30]]) { x.beginPath(); x.moveTo(a - l, b - l * .2); x.lineTo(a, b); x.stroke(); }
      ball(x, 250, 174, 104);
      const L = [["S", "#ff5a5f"], ["c", "#1e2230"], ["h", "#3d8bfd"], ["u", "#22b27a"], ["b", "#ff9a3c"], ["s", "#8b6cf0"], ["!", "#ffb400"]]; x.font = "700 124px Fredoka"; const w = L.map(l => x.measureText(l[0]).width), sum = w.reduce((p, q) => p + q, 0);
      for (const pass of [0, 1, 2]) { let px = 256 - sum / 2; x.textAlign = "left"; x.lineJoin = "round"; L.forEach(([s, c], i) => { if (pass === 0) { x.lineWidth = 30; x.strokeStyle = "rgba(20,25,80,.25)"; x.strokeText(s, px + 2, 462); } else if (pass === 1) { x.lineWidth = 28; x.strokeStyle = "#fff"; x.strokeText(s, px, 454); } else { x.fillStyle = c; x.fillText(s, px, 454); } px += w[i]; }); } };
    for (const n of [32, 180, 192, 512]) draw(`icon-${n}.png`, n, n, (n < 100 ? mini : icon)(n));
    draw("vorschau.png", 1200, 630, x => { x.save(); x.scale(.9375, .9375); room(x, "garage"); x.restore(); const L = [["S", 250, "#ff5a5f"], ["h", 545, "#3d8bfd"], ["u", 672, "#2fc48a"], ["b", 800, "#ff9a3c"], ["s", 920, "#8b6cf0"], ["!", 1005, "#ffcf33"]]; for (const [s, px, c] of L) text(x, s, px, 400, 220, c, 30); x.save(); x.translate(397, 322); ballC(x, 80, 1); x.restore(); });
    return res;
  });
  for (const [n, d] of Object.entries(out)) fs.writeFileSync(path.join(__dirname, "../assets", n), Buffer.from(d.split(",")[1], "base64")); await b.close(); s.close();
  const png = fs.readFileSync(path.join(__dirname, "../assets/icon-32.png")), h = Buffer.alloc(22); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = h[7] = 32; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18); fs.writeFileSync(path.join(__dirname, "../favicon.ico"), Buffer.concat([h, png])); process.exit(0);
})();
