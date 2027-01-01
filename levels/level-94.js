export default {
  id: "level-94",
  name: "Baulärm",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 760, y: 140 },
    { type: "conveyor", x: 1160, y: 120, flip: true },
    { type: "spring", x: 1200, y: 500, angle: -15 },
    { type: "shelf", x: 1080, y: 400, w: 120 },
    { type: "bird", id: "vogel", x: 1080, y: 400 },
    { type: "star", id: "stern", x: 1080, y: 200 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 940, y: 440 }, { type: "ramp", x: 1060, y: 520, angle: -15 }, { type: "turbo", x: 780, y: 200, angle: -30 }, { type: "ramp", x: 1080, y: 280, angle: -30 }],
  bonusSolution: [{ type: "slide", x: 940, y: 440 }, { type: "ramp", x: 1060, y: 520, angle: -15 }, { type: "turbo", x: 800, y: 260, angle: -15 }, { type: "ramp", x: 1080, y: 280, angle: -30 }]
};
