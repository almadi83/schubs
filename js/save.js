// Spielstand. Ohne Speicher läuft das Spiel trotzdem, nur eben ohne Gedächtnis.
const KEY = "schubs", VERSION = 1;
const fresh = () => ({ v: VERSION, levels: {}, skipped: [], tips: {}, sound: 2, pause: 45, t: 0, since: 0 });
let data = fresh(), db = null, works = false;
/** Welche Speicher beim Start einen Stand hatten (Anzeige im Elternbereich) */
export const found = { Speicher: false, Datenbank: false, Cookie: false };
/** Übernimmt einen gespeicherten Stand, wenn er neuer ist als der bisherige. */
function take(text) {
  try {
    const d = JSON.parse(text); if (d?.v !== VERSION || (d.t || 0) < data.t) return; const n = fresh(); n.t = d.t || 0; n.since = d.since || 0;
    n.sound = d.sound === false || d.sound === 0 ? 0 : d.sound === 1 ? 1 : 2;
    if ([0, 30, 45, 60].includes(d.pause)) n.pause = d.pause;
    if (Array.isArray(d.skipped)) n.skipped = d.skipped.filter(x => typeof x === "string");
    if (d.levels && typeof d.levels === "object") for (const [k, s] of Object.entries(d.levels)) if (Array.isArray(s)) n.levels[k] = [0, 1, 2].map(i => (s[i] ? 1 : 0));
    if (d.tips && typeof d.tips === "object") for (const [k, v] of Object.entries(d.tips)) if (v > 0) n.tips[k] = Math.min(99, Math.floor(v));
    data = n;
  } catch { /* kaputt */ }
}
// Dritter Weg für Browser, die nur Cookies behalten. Kurz, weil der Browser es bei jedem Abruf mitschickt:
// eine Hex-Ziffer je Level (1, 2, 4 = Sterne, 8 = übersprungen), eine für genutzte Tipps, dazu Zeitpunkt, Beginn, Ton und Pause. Nichts Persönliches.
const IDS = [[300, "level-"], [12, "bonus-"]], name = (pre, i) => pre + String(i + 1).padStart(2, "0");
function pack() {
  const part = ([n, pre]) => Array.from({ length: n }, (_, i) => { const id = name(pre, i), s = data.levels[id] || [0, 0, 0]; return (s[0] + s[1] * 2 + s[2] * 4 + (data.skipped.includes(id) ? 8 : 0)).toString(16); }).join("").replace(/0+$/, "");
  const help = ([n, pre]) => Array.from({ length: n }, (_, i) => Math.min(15, data.tips[name(pre, i)] || 0).toString(16)).join("").replace(/0+$/, "");
  return [VERSION, data.t.toString(36), data.since.toString(36), data.sound, data.pause, ...IDS.map(part), ...IDS.map(help)].join(".");
}
function unpack(text) {
  const [v, t, since, sound, pause, ...parts] = text.split("."), d = { v: +v, t: parseInt(t, 36), since: parseInt(since, 36), sound: +sound, pause: +pause, levels: {}, skipped: [], tips: {} };
  if (!Number.isFinite(d.t) || !Number.isFinite(d.since)) return null;
  parts.forEach((p, k) => [...p].forEach((h, i) => { if (k >= IDS.length) { const q = IDS[k - IDS.length], v = parseInt(h, 16) || 0; if (q && v) d.tips[name(q[1], i)] = v; return; } const n = parseInt(h, 16) || 0, id = name(IDS[k][1], i); if (n & 7) d.levels[id] = [n & 1, n & 2, n & 4]; if (n & 8) d.skipped.push(id); })); return d;
}
try { const s = localStorage.getItem(KEY); found.Speicher = !!s; take(s); } catch { /* gesperrt */ }
try { const c = document.cookie.match(/(?:^|; )schubs=([^;]+)/); const d = c && unpack(c[1]); found.Cookie = !!d; if (d) take(JSON.stringify(d)); } catch { /* gesperrt */ }
// localStorage landet erst nach Sekunden auf der Platte. Die Datenbank schreibt sofort und übersteht auch ein plötzliches Ende.
function write() {
  data.t = Math.max(Date.now(), data.t + 1); const text = JSON.stringify(data);
  try { localStorage.setItem(KEY, text); works = true; } catch { /* voll oder gesperrt */ }
  try { document.cookie = `${KEY}=${pack()}; max-age=34560000; path=${location.pathname.replace(/[^/]*$/, "")}; SameSite=Lax`; if (document.cookie.includes(KEY + "=")) works = true; } catch { /* gesperrt */ }
  try { db?.transaction("stand", "readwrite", { durability: "strict" }).objectStore("stand").put(text, KEY); } catch { /* gesperrt */ }
}
/** Fertig, sobald auch der zweite Speicher gelesen ist (höchstens 1,5 s). */
export const ready = new Promise(done => {
  const end = () => { if (!data.since) data.since = Date.now(); write(); done(); }, stop = setTimeout(end, 1500);
  try {
    const q = indexedDB.open(KEY, 1); q.onupgradeneeded = () => q.result.createObjectStore("stand");
    q.onerror = () => { clearTimeout(stop); end(); };
    q.onsuccess = () => { const r = q.result.transaction("stand").objectStore("stand").get(KEY); r.onsuccess = () => { clearTimeout(stop); found.Datenbank = !!r.result; take(r.result || "null"); db = q.result; works = true; end(); }; r.onerror = () => { clearTimeout(stop); end(); }; };
  } catch { clearTimeout(stop); end(); }
});
/** Für den Elternbereich: seit wann der Stand besteht, oder 0, wenn der Browser nichts speichert */
export const since = () => works ? data.since : 0;

export const stars = id => data.levels[id] || [0, 0, 0];
export const total = levels => levels.filter(l => !l.unlock).reduce((n, l) => n + stars(l.id).reduce((a, b) => a + b, 0), 0);
export function award(id, got) { const s = stars(id).map((a, i) => (a || got[i] ? 1 : 0)); data.levels[id] = s; write(); try { navigator.storage?.persist?.().catch(() => {}); } catch { /* egal */ } return s; }
/** Genutzte Tipps je Level. Sie bleiben gespeichert, sonst holt man sich den bezahlten Stern einfach beim nächsten Mal. */
export const tips = id => data.tips[id] || 0;
export function useTip(id) { data.tips[id] = tips(id) + 1; write(); return data.tips[id]; }
export function skip(id) { if (!data.skipped.includes(id)) { data.skipped.push(id); write(); } }
/** Im Elternbereich: mehrere Level auf einmal öffnen, ohne Sterne zu vergeben */
export function open(ids) { for (const id of ids) if (!passed(id)) data.skipped.push(id); write(); }
export const passed = id => !!stars(id)[0] || data.skipped.includes(id);
/** Minuten bis zur Pausen-Erinnerung, 0 = nie */
export const pause = () => data.pause;
export function setPause(m) { data.pause = m; write(); }
/** Alle Sterne und Freischaltungen löschen. Ton und Pausen-Erinnerung bleiben. */
export function reset() { data.levels = {}; data.skipped = []; data.tips = {}; write(); }
/** Lautstärke: 2 laut, 1 leise, 0 aus */
export const sound = () => data.sound;
export function setSound(level) { data.sound = level; write(); }
export function unlocked(levels, l) {
  if (l.unlock) return total(levels) >= l.unlock;
  const i = levels.indexOf(l); return i === 0 || !!stars(l.id)[0] || passed(levels[i - 1].id);
}
