// Umrisse für Platzierungsprüfung (relativ zum Teil)
export const box = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
export const disc = (x, y, r) => Array.from({ length: 10 }, (_, i) =>
  [x + r * Math.cos(i * Math.PI / 5), y + r * Math.sin(i * Math.PI / 5)]);

