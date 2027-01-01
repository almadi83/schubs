// Spielstand. Ohne Speicher läuft das Spiel trotzdem, nur eben ohne Gedächtnis.
const KEY = "schubs", VERSION = 1;
const fresh = () => ({ v: VERSION, levels: {}, skipped: [], sound: 2, pause: 45 });
let data = fresh();
try {
  const d = JSON.parse(localStorage.getItem(KEY));
  if (d?.v === VERSION) {
    data.sound = d.sound === false || d.sound === 0 ? 0 : d.sound === 1 ? 1 : 2;
    if ([0, 30, 45, 60].includes(d.pause)) data.pause = d.pause;
    if (Array.isArray(d.skipped)) data.skipped = d.skipped.filter(x => typeof x === "string");
    if (d.levels && typeof d.levels === "object") for (const [k, s] of Object.entries(d.levels)) if (Array.isArray(s)) data.levels[k] = [0, 1, 2].map(i => (s[i] ? 1 : 0));
  }
} catch { /* kein oder kaputter Speicher */ }
const write = () => { try { localStorage.setItem(KEY, JSON.stringify(data)); } catch { /* voll oder gesperrt */ } };

export const stars = id => data.levels[id] || [0, 0, 0];
export const total = levels => levels.filter(l => !l.unlock).reduce((n, l) => n + stars(l.id).reduce((a, b) => a + b, 0), 0);
export function award(id, got) { const s = stars(id).map((a, i) => (a || got[i] ? 1 : 0)); data.levels[id] = s; write(); return s; }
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
