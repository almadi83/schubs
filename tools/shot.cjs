// node tools/shot.cjs ziel.png level-01,level-02 [solution|start|bonus] [spalten] [skala]
const { chromium } = require("playwright");
(async () => { const { serve } = await import("./server.mjs"); const s = await serve(+(process.env.PORT||8123)); const b = await chromium.launch(); const [, , out, ids, mode = "solution", cols = 2, k = .6] = process.argv;
  const p = await b.newPage({ viewport: { width: Math.ceil(1280 * k * cols), height: 800 } }); p.on("pageerror", e => console.log("ERR", e.message)); p.on("console", m => m.type() === "error" && console.log(m.text()));
  await p.goto(`http://localhost:${process.env.PORT||8123}/tools/lab.html?ids=${ids}&mode=${mode}&cols=${cols}&s=${k}`); await p.waitForFunction(() => document.title === "fertig", null, { timeout: 60000 }).catch(e => console.log(e.message));
  await p.screenshot({ path: out, fullPage: true }); await b.close(); s.close(); process.exit(0); })();
