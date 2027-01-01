// Browsertest mit Touch: Titel → Auswahl → Level 1 lösen → Sterne → Neuladen. Danach Bilder aller Level.
// node tests/browser.cjs [bilderordner]
const { chromium } = require("playwright"), fs = require("fs"), assert = require("assert");
(async () => {
  const { serve } = await import("../tools/server.mjs"), { LEVELS } = await import("../levels/index.js"), { footprint } = await import("../js/sim/build.js");
  const s = await serve(8124), out = process.argv[2]; if (out) fs.mkdirSync(out, { recursive: true }); const b = await chromium.launch(); const errors = [];
  const center = p => { const q = footprint(p).flat(), x = q.map(a => a[0]), y = q.map(a => a[1]); return [(Math.min(...x) + Math.max(...x)) / 2, (Math.min(...y) + Math.max(...y)) / 2]; };
  const open = async (w, h, dpr = 1.5) => {
    const cx = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, deviceScaleFactor: dpr }), p = await cx.newPage(); const cdp = await cx.newCDPSession(p);
    p.on("console", m => ["error", "warning"].includes(m.type()) && errors.push(m.text())); p.on("pageerror", e => errors.push(e.message)); p.on("request", r => { if (!r.url().startsWith("http://localhost:8124/") && !r.url().startsWith("data:")) errors.push("Fremder Server: " + r.url()); });
    return [cx, p, cdp];
  };
  const TEIL = 3, jobs = []; // unabhängige Teile laufen gleichzeitig
  for (const [w, h] of [[1280, 800], [1280, 680]]) jobs.push((async () => {
    const [cx, p, cdp] = await open(w, h);
    const shot = n => out && p.screenshot({ path: `${out}/${n}-${h}.png` });
    const k = Math.min(w / 1280, h / 720), ox = (w - 1280 * k) / 2, oy = (h - 720 * k) / 2, P = (x, y) => ({ x: ox + x * k, y: oy + y * k });
    const touch = (type, pt) => cdp.send("Input.dispatchTouchEvent", { type, touchPoints: pt ? [pt] : [] });
    const dragTo = async (from, to) => { await touch("touchStart", from); for (let i = 1; i <= 8; i++) { await touch("touchMove", { x: from.x + (to.x - from.x) * i / 8, y: from.y + (to.y - from.y) * i / 8 }); } await touch("touchEnd"); };
    await p.goto("http://localhost:8124/"); await p.waitForSelector(".title-play"); await p.waitForTimeout(2600); await shot("titel");
    await p.tap(".title-play"); await p.waitForSelector(".card"); await shot("auswahl-leer"); assert.equal(await p.locator(".card.locked").count(), await p.locator(".card").count() - 1);
    // Level 1 mit dem Finger bauen
    await p.tap('.card[data-id="level-01"]'); const L = LEVELS[0];
    assert.ok(await p.locator(".intro").isVisible(), "Ziel wird eingeblendet"); await p.waitForTimeout(500); await shot("ziel"); await p.locator(".intro").waitFor({ state: "detached", timeout: 6000 });
    const build = async () => { let n = 0; for (const piece of L.solution) {
      const r = await p.locator(`.item[data-type="${piece.type}"]`).boundingBox(), [x, y] = center(piece); await dragTo({ x: r.x + r.width / 2, y: r.y + r.height / 2 }, P(x, y + 70));
      assert.equal(await p.evaluate(() => schubs.screen.state.placed.length), ++n, "Teil liegt im Feld");
      for (let i = 0; i < 24; i++) { const a = await p.evaluate(() => schubs.screen.state.placed.at(-1).angle || 0); if (a === (piece.angle || 0)) break; await p.tap('[aria-label="Nach rechts drehen"]'); }
      assert.deepEqual(await p.evaluate(() => { const { x, y, angle } = schubs.screen.state.placed.at(-1); return [x, y, angle || 0]; }), [piece.x, piece.y, piece.angle || 0]);
    } };
    await build();
    await shot("level-01-gebaut");
    // Tipp, Aufräumen und "Später machen"
    await p.tap('[aria-label="Aufräumen"]'); await p.getByText("Ja, aufräumen").tap(); assert.equal(await p.evaluate(() => schubs.screen.state.placed.length), 0); assert.ok(!(await p.locator(".tools").isVisible()), "Werkzeuge nach Aufräumen weg");
    await p.tap('[aria-label="Tipp"]'); assert.ok(await p.getByText(L.hint).isVisible()); await p.tap('[aria-label="Tipp"]'); await p.waitForTimeout(300); await shot("tipp");
    assert.ok(!(await p.getByText("Später machen").first().isVisible())); for (let i = 0; i < 5; i++) { await p.tap(".start"); await p.waitForTimeout(80); await p.tap(".start"); } assert.ok(await p.getByText("Später machen").first().isVisible()); 
    await p.tap(".start"); await p.getByText("Nochmal probieren?").waitFor({ timeout: 20000 }); await shot("nochmal"); await p.getByText("Ja, zurück").tap();
    await build();
    // Stopp stellt alles zurück
    await p.tap(".start"); await p.waitForTimeout(500); await p.tap(".start"); assert.equal(await p.evaluate(() => schubs.screen.state.sim.steps), 0);
    await p.tap(".start"); await p.waitForSelector(".result", { timeout: 30000 }); await p.waitForTimeout(1500); await shot("ergebnis"); assert.ok(await p.locator(".result .on").count() >= 2);
    await p.reload(); await p.waitForSelector(".title-play"); await p.tap(".title-play"); await p.waitForSelector(".card"); assert.ok(await p.locator('.card[data-id="level-01"] .star.on').count() >= 2, "Fortschritt nach Neuladen"); await shot("auswahl");
    // Knöpfe groß genug?
    for (const q of await p.locator("button").all()) { const r = await q.boundingBox(); if (r) assert.ok(r.width >= 48 && r.height >= 48, "Knopf zu klein"); }
    // Hochformat: Hinweis statt Spiel
    await p.setViewportSize({ width: h, height: w }); assert.ok(await p.locator("#turn").isVisible()); await p.setViewportSize({ width: w, height: h }); assert.ok(!(await p.locator("#turn").isVisible()));
    // Ohne Speicher muss es auch gehen
    const q = await cx.newPage(); q.on("pageerror", e => errors.push("ohne Speicher: " + e.message)); await q.addInitScript(() => Object.defineProperty(window, "localStorage", { get() { throw new Error("gesperrt"); } })); await q.goto("http://localhost:8124/"); await q.waitForSelector(".title-play"); await q.tap(".title-play"); await q.waitForSelector(".card");
    await cx.close(); console.log(`✓ Ablauf ${w} × ${h}`);
  })());
  for (let n = 0; n < TEIL; n++) jobs.push((async () => { // jedes Level öffnen
    const h = 680, [cx, p] = await open(1280, h, 1); await p.goto("http://localhost:8124/");
    await p.evaluate(ids => localStorage.setItem("schubs", JSON.stringify({ v: 1, sound: true, skipped: [], levels: Object.fromEntries(ids.map(i => [i, [1, 1, 1]])) })), LEVELS.map(l => l.id)); await p.reload(); await p.waitForSelector(".title-play"); await p.tap(".title-play");
    for (const l of LEVELS.filter((_, i) => i % TEIL === n)) {
      await p.locator(".tabs button").nth(["garage", "werkstatt", "dachboden", "kueche", "rummel", "garten"].indexOf(l.room)).tap(); await p.tap(`.card[data-id="${l.id}"]`); await p.waitForTimeout(120); if (out) await p.screenshot({ path: `${out}/${l.id}-${h}.png` });
      const fits = await p.evaluate(() => { const i = document.querySelector(".items"); return i.scrollWidth <= i.clientWidth + 6; }); assert.ok(fits, l.id + ": Teileleiste zu voll");
      await p.tap(".start"); await p.waitForTimeout(120); await p.tap('[aria-label="Zurück zur Auswahl"]'); await p.waitForSelector(".card");
    }
    await cx.close(); console.log(`✓ Level-Teil ${n + 1}`);
  })());
  await Promise.all(jobs);
  await b.close(); s.close(); assert.deepEqual(errors, []); console.log("✓ Browsertest ohne Konsolenfehler"); process.exit(0);
})().catch(e => { console.error("✗", e); process.exit(1); });
