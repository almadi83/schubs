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
  // Zum Kapitel blättern: je sechs Reiter, dazwischen Pfeile
  const NAMES = { garage: "Garage", werkstatt: "Werkstatt", dachboden: "Dachboden", kueche: "Küche", rummel: "Rummel", garten: "Garten", bahnhof: "Bahnhof", baustelle: "Baustelle", strand: "Strand", fabrik: "Fabrik", weltraum: "Weltraum", labor: "Labor", schloss: "Schloss" };
  const chapter = async (p, l) => { const all = LEVELS.filter(x => x.room === l.room), name = NAMES[l.room] + (all.length > 10 ? " " + (Math.floor(all.indexOf(l) / 10) + 1) : ""), tab = p.locator(".tabs").getByText(name, { exact: true });
    for (const way of ["Frühere Kapitel", "Weitere Kapitel"]) while (!(await tab.count()) && await p.locator(`[aria-label="${way}"]`).isEnabled()) await p.tap(`[aria-label="${way}"]`); await tab.tap(); };
  const TEIL = 5, jobs = []; // unabhängige Teile laufen gleichzeitig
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
    const state = () => p.evaluate(() => JSON.stringify(schubs.screen.state.placed)), full = await state(); await p.tap('[aria-label="Entfernen"]'); assert.notEqual(await state(), full); await p.tap('[aria-label="Rückgängig"]'); assert.equal(await state(), full, "Rückgängig");
    await shot("level-01-gebaut");
    // Tipp, Aufräumen und "Später machen"
    await p.tap('[aria-label="Aufräumen"]'); await p.getByText("Ja, aufräumen").tap(); assert.equal(await p.evaluate(() => schubs.screen.state.placed.length), 0); assert.ok(!(await p.locator(".tools").isVisible()), "Werkzeuge nach Aufräumen weg");
    const tap = () => p.tap('[aria-label="Tipp"]'), help = () => p.evaluate(() => ({ ...schubs.screen.state.help })), ready = () => p.evaluate(() => { schubs.screen.state.help.wait = 0; }), pay = n => p.getByText(n, { exact: true }).tap();
    // Tipps: erst nach 3 Minuten, dann 5, 7 …; jeder fragt nach und kostet einen Stern
    await tap(); assert.ok(await p.getByText("Den ersten Tipp gibt es in").isVisible()); await p.waitForTimeout(300); await shot("tipp-warten"); let q0 = await help(); assert.ok(q0.used === 0 && q0.wait > 120 && q0.wait <= 180, "erster Tipp nach 3 Minuten");
    await p.tap('[aria-label="Zurück zur Auswahl"]'); await p.tap('.card[data-id="level-01"]'); assert.ok((await help()).wait <= q0.wait, "Verlassen stellt die Uhr nicht zurück"); await p.tap(".intro").catch(() => {}); await p.locator(".intro").waitFor({ state: "detached", timeout: 6000 });
    await ready(); await tap(); assert.ok(await p.getByText("höchstens 2 Sterne").isVisible()); await p.waitForTimeout(300); await shot("tipp-frage"); await pay("Nein, selbst knobeln"); assert.equal((await help()).used, 0, "Nein kostet nichts");
    await tap(); await pay("Ja, mit einem Stern bezahlen"); assert.ok(await p.getByText(L.hint).isVisible()); q0 = await help(); assert.ok(q0.used === 1 && q0.wait > 290 && q0.wait <= 300, "dann 5 Minuten"); await tap(); assert.ok(await p.getByText("Nächster Tipp in").isVisible()); assert.equal((await help()).used, 1, "Nachlesen ist frei");
    await ready(); await tap(); assert.ok(await p.getByText("höchstens 1 Stern.").isVisible()); await pay("Ja, mit einem Stern bezahlen"); q0 = await help(); assert.ok(q0.used === 2 && q0.wait > 410 && q0.wait <= 420, "dann 7 Minuten"); await p.waitForTimeout(300); await shot("tipp"); await tap(); assert.equal((await help()).used, 2, "gezeigtes Teil noch einmal ansehen ist frei");
    assert.ok(!(await p.getByText("Später machen").first().isVisible())); for (let i = 0; i < 5; i++) { await p.tap(".start"); await p.waitForTimeout(80); await p.tap(".start"); } assert.ok(await p.getByText("Später machen").first().isVisible()); 
    await p.tap(".start"); await p.getByText("Nochmal probieren?").waitFor({ timeout: 20000 }); await shot("nochmal"); await p.getByText("Ja, zurück").tap();
    await build();
    // Tippangebot: erst nach acht verschiedenen Versuchen, Nein schließt es
    await ready(); const offer = p.getByText("Möchtest du noch einen Tipp?"); await p.evaluate(() => { window.orig = schubs.screen.state.placed[0].x; });
    for (let i = 1; i <= 8; i++) { await p.evaluate(i => { schubs.screen.state.placed[0].x = window.orig - i * 20; }, i); await p.tap(".start"); await p.tap(".start"); if (await offer.isVisible()) { assert.ok(i >= 6, "Tippangebot zu früh"); break; } }
    assert.ok(await offer.isVisible(), "Tippangebot kommt"); await p.waitForTimeout(300); await shot("tippangebot"); await p.getByText("Nein, danke").tap(); assert.ok(!(await offer.isVisible())); await p.evaluate(() => { schubs.screen.state.placed[0].x = window.orig; });
    // Stopp stellt alles zurück
    await p.tap(".start"); await p.waitForTimeout(500); await p.tap(".start"); assert.equal(await p.evaluate(() => schubs.screen.state.sim.steps), 0);
    await p.tap(".start"); await p.waitForSelector(".result", { timeout: 30000 }); await p.waitForTimeout(1500); await shot("ergebnis"); assert.equal(await p.locator(".result > .on").count(), 1, "zwei Tipps kosten zwei Sterne");
    await p.reload(); await p.waitForSelector(".title-play"); await p.tap(".title-play"); await p.waitForSelector(".card"); assert.equal(await p.locator('.card[data-id="level-01"] .star.on').count(), 1, "Fortschritt nach Neuladen");
    // Schlupfloch: neu starten und ohne Tipp lösen bringt die bezahlten Sterne nicht zurück
    await p.tap('.card[data-id="level-01"]'); assert.equal((await help()).used, 2, "Tipps bleiben gespeichert"); await p.evaluate(s => schubs.screen.state.placed.push(...s), L.solution); await p.tap(".start"); await p.waitForSelector(".result", { timeout: 30000 }); await p.waitForTimeout(1500); await shot("ergebnis-tipp"); assert.equal(await p.locator(".result > .on").count(), 1, "bezahlt bleibt bezahlt"); await p.tap(".panel .main"); await p.tap('[aria-label="Zurück zur Auswahl"]'); await p.waitForSelector(".card"); await shot("auswahl");
    // Spielstände zurücksetzen: erst nach zwei Ja, ein Nein ändert nichts
    const held = () => p.evaluate(() => Object.keys(JSON.parse(localStorage.getItem("schubs")).levels).length), tapB = n => p.getByRole("button", { name: n, exact: true }).tap();
    const solve = async wrong => { const [a, b] = (await p.locator(".task").textContent()).match(/\d+/g).map(Number); for (const k of String(a * b + (wrong ? 1 : 0))) await tapB(k); };
    const area = async () => { await tapB("Für Eltern"); await solve(); await tapB("Spielstände zurücksetzen"); };
    await p.tap('[aria-label="Sterne-Übersicht"]'); await p.waitForTimeout(400); await shot("uebersicht"); await tapB("Okay");
    for (const n of ["Ton ist laut", "Ton ist leise", "Ton ist aus"]) await p.tap(`[aria-label="${n}"]`);
    await p.evaluate(() => { schubs.played = 45 * 60; }); await p.getByText("Kleine Pause?").waitFor({ timeout: 6000 }); await p.waitForTimeout(300); await shot("pause"); await tapB("Okay");
    await p.tap('[aria-label="Zurück"]'); await tapB("Für Eltern"); await p.waitForTimeout(300); await shot("eltern1"); await solve(true); assert.ok(await p.getByText("Leider falsch").isVisible()); await solve(); await p.waitForTimeout(300); await shot("eltern2");
    for (const q of await p.locator(".panel button").all()) { const r = await q.boundingBox(); assert.ok(r.width >= 48 && r.height >= 48, "Knopf zu klein"); }
    await tapB("30"); assert.equal(await p.evaluate(() => JSON.parse(localStorage.getItem("schubs")).pause), 30); await tapB("Spielstände zurücksetzen"); await tapB("Nein, behalten"); assert.equal(await held(), 1, "Nein behält die Sterne");
    await area(); await tapB("Ja"); await p.waitForTimeout(300); await shot("eltern3"); assert.equal(await held(), 1, "ohne Rechenaufgabe bleibt alles"); await solve(); assert.equal(await held(), 0, "Sterne gelöscht"); await tapB("Okay"); await shot("titel-reset"); await p.tap(".title-play"); await p.waitForSelector(".card"); assert.equal(await p.locator(".star.on").count(), 1 , "nur der Zählerstern bleibt");
    // Nur das Cookie überlebt: Sterne, Übersprungenes und Einstellungen kommen zurück. Danach Level öffnen
    await p.evaluate(async () => { const m = await import("/js/save.js"); m.award("level-02", [1, 0, 1]); m.award("bonus-03", [1, 1, 1]); m.skip("level-50"); m.useTip("level-02"); m.useTip("bonus-03"); localStorage.clear(); await new Promise(ok => { const r = indexedDB.open("schubs", 1); r.onsuccess = () => { const x = r.result.transaction("stand", "readwrite"); x.objectStore("stand").clear(); x.oncomplete = () => { r.result.close(); ok(); }; }; }); });
    await p.reload(); await p.waitForSelector(".title-play"); assert.deepEqual(await p.evaluate(async () => { const m = await import("/js/save.js"); return [m.stars("level-02"), m.stars("bonus-03"), m.passed("level-50"), m.passed("level-03"), m.tips("level-02"), m.tips("bonus-03"), m.tips("level-01"), m.pause(), m.sound(), { ...m.found }]; }), [[1, 0, 1], [1, 1, 1], true, false, 1, 1, 0, 30, 2, { Speicher: false, Datenbank: false, Cookie: true }], "Cookie allein reicht");
    await tapB("Für Eltern"); await solve(); await p.waitForTimeout(300); await shot("eltern4"); await tapB("Level öffnen"); await p.waitForTimeout(300); await shot("eltern5"); await tapB("20"); await tapB("Okay"); await p.tap(".title-play"); await chapter(p, LEVELS[19]); await p.waitForSelector('.card[data-id="level-20"]'); assert.ok(await p.locator('.card[data-id="level-20"]').isEnabled());
    // Spielstand aus Version 1.3 (50 Level, altes Cookie-Format): nach dem Update ist alles noch da, und es geht bei Level 51 weiter
    for (const way of ["Speicher", "Cookie"]) {
      await p.evaluate(async ({ way, ids }) => {
        const t = Date.now() + 5e6; localStorage.clear(); await new Promise(ok => { const r = indexedDB.open("schubs", 1); r.onsuccess = () => { const x = r.result.transaction("stand", "readwrite"); x.objectStore("stand").clear(); x.oncomplete = () => { r.result.close(); ok(); }; }; });
        if (way === "Cookie") document.cookie = `schubs=1.${t.toString(36)}.${(1e12).toString(36)}.1.60.${"7".repeat(49)}3.7; max-age=9999; path=/`;
        else localStorage.setItem("schubs", JSON.stringify({ v: 1, t, since: 1e12, sound: 1, pause: 60, skipped: [], levels: Object.fromEntries(ids.map((i, k) => [i, [1, 1, k === 49 ? 0 : 1]]).concat([["bonus-01", [1, 1, 1]]])) }));
      }, { way, ids: LEVELS.slice(0, 50).map(l => l.id) });
      await p.reload(); await p.waitForSelector(".title-play"); await p.tap(".title-play"); await p.waitForSelector('.card[data-id="level-51"]'); assert.ok(await p.locator('.card[data-id="level-51"]').isEnabled()); assert.ok(!(await p.locator('.card[data-id="level-52"]').isEnabled()));
      assert.deepEqual(await p.evaluate(async () => { const m = await import("/js/save.js"), { LEVELS } = await import("/levels/index.js"); return [m.total(LEVELS), m.stars("bonus-01"), m.pause(), m.sound()]; }), [149, [1, 1, 1], 60, 1], "alter Stand über " + way); if (way === "Speicher") await shot("auswahl-neu");
    }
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
    await p.evaluate(ids => localStorage.setItem("schubs", JSON.stringify({ v: 1, t: Date.now() + 1e6, sound: true, skipped: [], levels: Object.fromEntries(ids.map(i => [i, [1, 1, 1]])) })), LEVELS.map(l => l.id)); await p.reload(); await p.waitForSelector(".title-play"); await p.tap(".title-play");
    for (const l of LEVELS.filter((_, i) => i % TEIL === n)) {
      await chapter(p, l); await p.tap(`.card[data-id="${l.id}"]`); await p.waitForTimeout(120); if (out) await p.screenshot({ path: `${out}/${l.id}-${h}.png` });
      const fits = await p.evaluate(() => { const i = document.querySelector(".items"); return i.scrollWidth <= i.clientWidth + 6; }); assert.ok(fits, l.id + ": Teileleiste zu voll");
      await p.tap(".start"); await p.waitForTimeout(120); await p.tap('[aria-label="Zurück zur Auswahl"]'); await p.waitForSelector(".card");
    }
    await cx.close(); console.log(`✓ Level-Teil ${n + 1}`);
  })());
  jobs.push((async () => { // Film nach jedem zehnten Level
    const [cx, p] = await open(1280, 800, 1), stand = (ids, more) => p.evaluate(([ids, more]) => localStorage.setItem("schubs", JSON.stringify({ v: 1, t: Date.now() + more, sound: 2, skipped: ["level-09"], levels: Object.fromEntries(ids.map(i => [i, [1, 0, 0]])) })), [ids, more]);
    const play = async l => { await chapter(p, l); await p.tap(`.card[data-id="${l.id}"]`); await p.evaluate(s => schubs.screen.state.placed.push(...s), l.solution); await p.tap(".start"); }, film = () => p.evaluate(() => schubs.screen.film?.name ?? null);
    await p.goto("http://localhost:8124/"); await p.waitForSelector(".title-play"); await stand(LEVELS.slice(0, 8).map(l => l.id), 1e6); await p.reload(); await p.tap(".title-play"); await p.waitForSelector(".card"); assert.equal(await p.locator(".films").count(), 0, "noch kein Film");
    await play(LEVELS[9]); await p.waitForSelector(".result", { timeout: 30000 }); assert.equal(await film(), null, "Level 9 fehlt noch"); await p.tap(".panel .main"); await p.tap('[aria-label="Zurück zur Auswahl"]');
    await play(LEVELS[8]); await p.waitForSelector(".film", { timeout: 30000 }); assert.equal(await film(), 1); assert.ok(!(await p.locator(".tray").isVisible())); await p.waitForTimeout(1500); if (out) await p.screenshot({ path: `${out}/film.png` }); await p.tap(".film .skip"); await p.waitForSelector(".result"); assert.equal(await p.locator(".film").count(), 0);
    await p.getByText("Nochmal", { exact: true }).tap(); await p.tap(".start"); await p.waitForSelector(".result", { timeout: 30000 }); assert.equal(await film(), null, "Film kommt nur einmal von selbst");
    await p.tap(".panel .main"); await p.tap('[aria-label="Zurück zur Auswahl"]'); await p.waitForTimeout(200); if (out) await p.screenshot({ path: `${out}/film-auswahl.png` }); await p.locator(".films button").first().tap(); assert.equal(await film(), 1); await p.waitForTimeout(1500); await p.tap(".film .skip"); await p.waitForSelector(".card");
    // Jeder Film läuft bis zum Ende und meldet sich genau einmal
    const ends = await p.evaluate(async () => { const m = await import("/js/ui/film.js"), c = document.createElement("canvas"), x = c.getContext("2d"), res = []; c.width = 320; c.height = 180; x.scale(.25, .25); for (let n = 1; n <= m.COUNT; n++) { let done = 0, t = 0; const f = m.film({ ui: document.createElement("div"), sound() {}, layer: () => document.createElement("canvas") && c }, n, () => done++); while (!done && t < 40) { f.frame(x, .1); t += .1; } res.push(done); await 0; } return [res, m.COUNT]; });
    assert.deepEqual(ends, [Array(LEVELS.filter(l => !l.unlock).length / 10).fill(1), LEVELS.filter(l => !l.unlock).length / 10], "ein Film je zehn Level");
    await cx.close(); console.log("✓ Filme");
  })());
  await Promise.all(jobs);
  await b.close(); s.close(); assert.deepEqual(errors, []); console.log("✓ Browsertest ohne Konsolenfehler"); process.exit(0);
})().catch(e => { console.error("✗", e); process.exit(1); });
