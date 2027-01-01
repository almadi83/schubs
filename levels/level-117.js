export default {
  id: "level-117",
  name: "Muschelglocke",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 140 },
    { type: "bell", id: "glocke", x: 220, y: 560 },
    { type: "star", id: "stern", x: 280, y: 480 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "spring", count: 3 }, { type: "turbo", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 140, y: 540 }, { type: "spring", x: 380, y: 220, angle: 45 }, { type: "turbo", x: 660, y: 100, angle: -15 }, { type: "spring", x: 80, y: 320, angle: 45 }, { type: "spring", x: 380, y: 480, angle: -30 }],
  bonusSolution: [{ type: "bumper", x: 140, y: 540 }, { type: "spring", x: 320, y: 220, angle: 60 }, { type: "turbo", x: 660, y: 100, angle: -15 }, { type: "spring", x: 80, y: 320, angle: 45 }, { type: "spring", x: 380, y: 480, angle: -30 }]
};
