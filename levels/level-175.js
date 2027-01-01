export default {
  id: "level-175",
  name: "Komet",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "rubber", id: "kugel", x: 480, y: 140 },
    { type: "cannon", x: 580, y: 540, angle: -60 },
    { type: "bell", id: "glocke", x: 180, y: 440 },
    { type: "star", id: "stern", x: 940, y: 440 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 480, y: 560 }, { type: "portal", x: 240, y: 260 }, { type: "spring", x: 1100, y: 560, angle: -15 }, { type: "ramp", x: 180, y: 500, angle: 30 }, { type: "bumper", x: 920, y: 520 }],
  bonusSolution: [{ type: "portal", x: 480, y: 560 }, { type: "portal", x: 240, y: 260 }, { type: "spring", x: 1100, y: 560, angle: -15 }, { type: "ramp", x: 180, y: 500, angle: 15 }, { type: "bumper", x: 920, y: 520 }]
};
