// node tools/icons.cjs : zeichnet die Symbole für Startbildschirm, Lesezeichen und Vorschau neu (braucht Playwright)
const { chromium } = require("playwright"), fs = require("fs"), path = require("path");
(async () => {
  const { serve } = await import("./server.mjs"), s = await serve(8125), b = await chromium.launch(), p = await b.newPage(); await p.goto("http://localhost:8125/");
  const out = await p.evaluate(async () => {
    const { ballC } = await import("/js/ui/title.js"), { room } = await import("/js/render/rooms.js"); await document.fonts.load("700 100px Fredoka"); const res = {};
    const draw = (name, w, h, f) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d")); res[name] = c.toDataURL("image/png"); };
    const text = (x, s, px, py, size, color, edge) => { x.font = `700 ${size}px Fredoka`; x.textAlign = "center"; x.lineJoin = "round"; x.lineWidth = edge; x.strokeStyle = "#fff"; x.strokeText(s, px, py); x.fillStyle = color; x.fillText(s, px, py); };
    const icon = n => x => { x.scale(n / 512, n / 512); const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#5fb4ff"); g.addColorStop(1, "#3d8bfd"); x.fillStyle = g; x.fillRect(0, 0, 512, 512);
      x.fillStyle = "#ffcf33"; x.beginPath(); x.moveTo(0, 370); x.lineTo(512, 440); x.lineTo(512, 512); x.lineTo(0, 512); x.fill();
      x.save(); x.translate(222, 250); x.scale(1.75, 1.75); ballC(x, 78, 1); x.beginPath(); x.ellipse(-33, -48, 19, 9, -.6, 0, 7); x.fillStyle = "rgba(255,255,255,.8)"; x.fill(); x.restore(); x.save(); x.translate(412, 330); x.rotate(.14); text(x, "!", 0, 0, 270, "#ff5a5f", 30); x.restore(); };
    for (const n of [32, 180, 192, 512]) draw(`icon-${n}.png`, n, n, icon(n));
    draw("vorschau.png", 1200, 630, x => { x.save(); x.scale(.9375, .9375); room(x, "garage"); x.restore(); const L = [["S", 250, "#ff5a5f"], ["h", 545, "#3d8bfd"], ["u", 672, "#2fc48a"], ["b", 800, "#ff9a3c"], ["s", 920, "#8b6cf0"], ["!", 1005, "#ffcf33"]]; for (const [s, px, c] of L) text(x, s, px, 400, 220, c, 30); x.save(); x.translate(397, 322); ballC(x, 80, 1); x.restore(); });
    return res;
  });
  for (const [n, d] of Object.entries(out)) fs.writeFileSync(path.join(__dirname, "../assets", n), Buffer.from(d.split(",")[1], "base64")); await b.close(); s.close();
  const png = fs.readFileSync(path.join(__dirname, "../assets/icon-32.png")), h = Buffer.alloc(22); h.writeUInt16LE(1, 2); h.writeUInt16LE(1, 4); h[6] = h[7] = 32; h.writeUInt16LE(1, 10); h.writeUInt16LE(32, 12); h.writeUInt32LE(png.length, 14); h.writeUInt32LE(22, 18); fs.writeFileSync(path.join(__dirname, "../favicon.ico"), Buffer.concat([h, png])); process.exit(0);
})();
