export default {
  id: "level-117",
  name: "Muschelglocke",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 780, y: 120 },
    { type: "bell", id: "glocke", x: 600, y: 300 },
    { type: "star", id: "stern", x: 520, y: 420 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "spring", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 760, y: 320 }, { type: "spring", x: 760, y: 580 }, { type: "funnel", x: 920, y: 240 }, { type: "ramp", x: 940, y: 420, angle: -30 }],
  bonusSolution: [{ type: "bumper", x: 760, y: 320 }, { type: "spring", x: 760, y: 580 }, { type: "funnel", x: 920, y: 240 }, { type: "ramp", x: 920, y: 360, angle: -15 }]
};
