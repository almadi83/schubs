export default {
  id: "level-199",
  name: "Glocke am Rand des Alls",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Setz die Rutsche unter die fallende Kugel. Triffst du den Pilz seitlich, geht es zur Seite.",
  fixed: [
    { type: "rubber", id: "kugel", x: 580, y: 140 },
    { type: "lift", x: 1020, y: 600 },
    { type: "bell", id: "glocke", x: 1160, y: 340 },
    { type: "star", id: "stern", x: 480, y: 400 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 440, y: 280 }, { type: "portal", x: 860, y: 360 }, { type: "slide", x: 560, y: 220, flip: true }, { type: "spring", x: 1200, y: 580 }, { type: "bumper", x: 160, y: 560 }],
  bonusSolution: [{ type: "portal", x: 440, y: 280 }, { type: "portal", x: 860, y: 360 }, { type: "slide", x: 600, y: 280, flip: true }, { type: "spring", x: 1200, y: 580 }, { type: "bumper", x: 160, y: 560 }]
};
