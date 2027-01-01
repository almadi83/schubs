export default {
  id: "level-137",
  name: "Sonnenuntergang",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "ball", id: "kugel", x: 1000, y: 140 },
    { type: "ramp", x: 960, y: 160, angle: 30 },
    { type: "horn", id: "troete", x: 220, y: 360 },
    { type: "shelf", x: 340, y: 420, w: 100 },
    { type: "candle", id: "kerze", x: 340, y: 420, lit: true },
    { type: "star", id: "stern", x: 80, y: 540 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 1240, y: 440 }, { type: "trampoline", x: 540, y: 600 }, { type: "spring", x: 1060, y: 420, angle: -45 }, { type: "ramp", x: 920, y: 360, angle: 30 }, { type: "spring", x: 1140, y: 440, angle: 15 }],
  bonusSolution: [{ type: "bumper", x: 1240, y: 440 }, { type: "trampoline", x: 540, y: 600 }, { type: "spring", x: 1120, y: 360, angle: -60 }, { type: "ramp", x: 920, y: 360, angle: 30 }, { type: "spring", x: 1140, y: 440, angle: 15 }]
};
