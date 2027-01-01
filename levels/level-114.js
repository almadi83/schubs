export default {
  id: "level-114",
  name: "Kanonenschlag",
  room: "strand",
  task: "Läute die Glocke.",
  hint: "Die Kanone schießt in Rohrrichtung. Eine Rampe lenkt die Kugel um.",
  fixed: [
    { type: "ball", id: "kugel", x: 760, y: 120 },
    { type: "turbo", x: 920, y: 380, angle: 15, flip: true },
    { type: "bell", id: "glocke", x: 1220, y: 540 },
    { type: "star", id: "stern", x: 1060, y: 420 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "ramp", count: 3 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 620, y: 320, angle: -105 }, { type: "ramp", x: 760, y: 180, angle: 45 }, { type: "ramp", x: 440, y: 260, angle: -15 }, { type: "ramp", x: 200, y: 480, angle: 30 }],
  bonusSolution: [{ type: "cannon", x: 620, y: 320, angle: -105 }, { type: "ramp", x: 820, y: 200, angle: 30 }, { type: "ramp", x: 440, y: 260, angle: -15 }, { type: "ramp", x: 200, y: 480, angle: 30 }]
};
