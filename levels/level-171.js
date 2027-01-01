export default {
  id: "level-171",
  name: "Erster Kontakt",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1160, y: 120 },
    { type: "horn", id: "troete", x: 680, y: 300, flip: true },
    { type: "shelf", x: 560, y: 360, w: 100 },
    { type: "candle", id: "kerze", x: 560, y: 360, lit: true },
    { type: "star", id: "stern", x: 400, y: 380 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 780, y: 560 }, { type: "portal", x: 960, y: 320 }, { type: "lift", x: 800, y: 440, flip: true }, { type: "turbo", x: 940, y: 440, flip: true }, { type: "turbo", x: 1120, y: 540, angle: -15, flip: true }],
  bonusSolution: [{ type: "portal", x: 780, y: 560 }, { type: "portal", x: 960, y: 320 }, { type: "lift", x: 820, y: 420, flip: true }, { type: "turbo", x: 940, y: 440, flip: true }, { type: "turbo", x: 1120, y: 540, angle: -15, flip: true }]
};
