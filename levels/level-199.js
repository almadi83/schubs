export default {
  id: "level-199",
  name: "Glocke am Rand des Alls",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "ball", id: "kugel", x: 100, y: 100 },
    { type: "lift", x: 1160, y: 600 },
    { type: "bell", id: "glocke", x: 360, y: 440 },
    { type: "star", id: "stern", x: 640, y: 520 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 280, y: 480 }, { type: "ramp", x: 480, y: 400, angle: -30 }, { type: "portal", x: 1060, y: 300 }, { type: "ramp", x: 100, y: 280, angle: 45 }, { type: "bumper", x: 1240, y: 420 }, { type: "spring", x: 200, y: 540, angle: 30 }],
  bonusSolution: [{ type: "portal", x: 280, y: 480 }, { type: "ramp", x: 480, y: 400, angle: -30 }, { type: "portal", x: 1060, y: 300 }, { type: "ramp", x: 160, y: 220, angle: 30 }, { type: "bumper", x: 1240, y: 420 }, { type: "spring", x: 200, y: 540, angle: 30 }]
};
