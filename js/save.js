// Spielstand. Ohne Speicher läuft das Spiel trotzdem, nur eben ohne Gedächtnis.
const KEY = "schubs", VERSION = 1;
const fresh = () => ({ v: VERSION, levels: {}, skipped: [], sound: 2, pause: 45, t: 0, since: 0 });
let data = fresh(), db = null, works = false;
/** Übernimmt einen gespeicherten Stand, wenn er neuer ist als der bisherige. */
function take(text) {
  try {
    const d = JSON.parse(text); if (d?.v !== VERSION || (d.t || 0) < data.t) return; const n = fresh(); n.t = d.t || 0; n.since = d.since || 0;
    n.sound = d.sound === false || d.sound === 0 ? 0 : d.sound === 1 ? 1 : 2;
    if ([0, 30, 45, 60].includes(d.pause)) n.pause = d.pause;
    if (Array.isArray(d.skipped)) n.skipped = d.skipped.filter(x => typeof x === "string");
    if (d.levels && typeof d.levels === "object") for (const [k, s] of Object.entries(d.levels)) if (Array.isArray(s)) n.levels[k] = [0, 1, 2].map(i => (s[i] ? 1 : 0));
    data = n;
  } catch { /* kaputt */ }
}
try { take(localStorage.getItem(KEY)); } catch { /* gesperrt */ }
// localStorage landet erst nach Sekunden auf der Platte. Die Datenbank schreibt sofort und übersteht auch ein plötzliches Ende.
function write() {
  data.t = Math.max(Date.now(), data.t + 1); const text = JSON.stringify(data);
  try { localStorage.setItem(KEY, text); works = true; } catch { /* voll oder gesperrt */ }
  try { db?.transaction("stand", "readwrite", { durability: "strict" }).objectStore("stand").put(text, KEY); } catch { /* gesperrt */ }
}
/** Fertig, sobald auch der zweite Speicher gelesen ist (höchstens 1,5 s). */
export const ready = new Promise(done => {
  const end = () => { if (!data.since) data.since = Date.now(); write(); done(); }, stop = setTimeout(end, 1500);
  try {
    const q = indexedDB.open(KEY, 1); q.onupgradeneeded = () => q.result.createObjectStore("stand");
    q.onerror = () => { clearTimeout(stop); end(); };
    q.onsuccess = () => { const r = q.result.transaction("stand").objectStore("stand").get(KEY); r.onsuccess = () => { clearTimeout(stop); take(r.result || "null"); db = q.result; works = true; end(); }; r.onerror = () => { clearTimeout(stop); end(); }; };
  } catch { clearTimeout(stop); end(); }
});
/** Für den Elternbereich: seit wann der Stand besteht, oder 0, wenn der Browser nichts speichert */
export const since = () => works ? data.since : 0;

export const stars = id => data.levels[id] || [0, 0, 0];
export const total = levels => levels.filter(l => !l.unlock).reduce((n, l) => n + stars(l.id).reduce((a, b) => a + b, 0), 0);
export function award(id, got) { const s = stars(id).map((a, i) => (a || got[i] ? 1 : 0)); data.levels[id] = s; write(); try { navigator.storage?.persist?.().catch(() => {}); } catch { /* egal */ } return s; }
export function skip(id) { if (!data.skipped.includes(id)) { data.skipped.push(id); write(); } }
export const passed = id => !!stars(id)[0] || data.skipped.includes(id);
/** Minuten bis zur Pausen-Erinnerung, 0 = nie */
export const pause = () => data.pause;
export function setPause(m) { data.pause = m; write(); }
/** Alle Sterne und Freischaltungen löschen. Ton und Pausen-Erinnerung bleiben. */
export function reset() { data.levels = {}; data.skipped = []; write(); }
/** Lautstärke: 2 laut, 1 leise, 0 aus */
export const sound = () => data.sound;
export function setSound(level) { data.sound = level; write(); }
export function unlocked(levels, l) {
  if (l.unlock) return total(levels) >= l.unlock;
  const i = levels.indexOf(l); return i === 0 || !!stars(l.id)[0] || passed(levels[i - 1].id);
}
