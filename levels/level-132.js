export default {
  id: "level-132",
  name: "Schatzinsel",
  room: "strand",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 620, y: 120 },
    { type: "spring", x: 420, y: 360 },
    { type: "ramp", x: 500, y: 140, angle: 30 },
    { type: "bird", id: "vogel", x: 840, y: 600, flip: true },
    { type: "star", id: "stern", x: 700, y: 380 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 140, y: 280, angle: -30 }, { type: "ramp", x: 340, y: 160, angle: 30 }, { type: "spring", x: 240, y: 520, angle: -30 }, { type: "slide", x: 600, y: 200, flip: true }, { type: "spring", x: 80, y: 460 }],
  bonusSolution: [{ type: "cannon", x: 140, y: 280, angle: -30 }, { type: "ramp", x: 340, y: 160, angle: 30 }, { type: "spring", x: 240, y: 520, angle: -30 }, { type: "slide", x: 540, y: 260, flip: true }, { type: "spring", x: 80, y: 460 }]
};
