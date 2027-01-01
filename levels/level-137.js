export default {
  id: "level-137",
  name: "Sonnenuntergang",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1200, y: 140 },
    { type: "ramp", x: 1100, y: 520, angle: 30 },
    { type: "horn", id: "troete", x: 600, y: 500, flip: true },
    { type: "shelf", x: 460, y: 560, w: 100 },
    { type: "candle", id: "kerze", x: 460, y: 560, lit: true },
    { type: "star", id: "stern", x: 1220, y: 360 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 1200, y: 500 }, { type: "trampoline", x: 860, y: 600 }, { type: "turbo", x: 940, y: 380, angle: -30, flip: true }, { type: "spring", x: 1220, y: 260, angle: -15 }],
  bonusSolution: [{ type: "bumper", x: 1220, y: 560 }, { type: "trampoline", x: 860, y: 600 }, { type: "turbo", x: 940, y: 380, angle: -30, flip: true }, { type: "spring", x: 1220, y: 260, angle: -15 }]
};
