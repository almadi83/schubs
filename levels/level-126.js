export default {
  id: "level-126",
  name: "Strandspaziergang",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 280, y: 140 },
    { type: "funnel", x: 320, y: 220 },
    { type: "ramp", x: 700, y: 520, angle: 15 },
    { type: "shelf", x: 860, y: 380, w: 120 },
    { type: "bird", id: "vogel", x: 860, y: 380, flip: true },
    { type: "star", id: "stern", x: 120, y: 520 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 820, y: 520, angle: -120 }, { type: "spring", x: 480, y: 300, angle: 15 }, { type: "turbo", x: 220, y: 520, angle: -15 }, { type: "ramp", x: 560, y: 480, angle: -30 }, { type: "ramp", x: 380, y: 400, angle: -15 }],
  bonusSolution: [{ type: "cannon", x: 820, y: 520, angle: -120 }, { type: "spring", x: 480, y: 300, angle: 15 }, { type: "turbo", x: 220, y: 520, angle: -15 }, { type: "ramp", x: 560, y: 480, angle: -30 }, { type: "ramp", x: 320, y: 420, angle: -15 }]
};
