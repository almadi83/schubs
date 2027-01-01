export default {
  id: "level-84",
  name: "Windige Baustelle",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 100, y: 120 },
    { type: "horn", id: "troete", x: 280, y: 200 },
    { type: "shelf", x: 440, y: 260, w: 100 },
    { type: "candle", id: "kerze", x: 440, y: 260, lit: true },
    { type: "star", id: "stern", x: 60, y: 480 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "slide", x: 140, y: 220 }, { type: "spring", x: 280, y: 340, angle: -15 }],
  bonusSolution: [{ type: "slide", x: 100, y: 180 }, { type: "spring", x: 280, y: 340, angle: -15 }]
};
