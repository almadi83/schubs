export default {
  id: "level-90",
  name: "Baustellenwecker",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 860, y: 120 },
    { type: "bird", id: "vogel", x: 80, y: 600, flip: true },
    { type: "star", id: "stern", x: 1220, y: 400 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 1080, y: 360, flip: true }, { type: "ramp", x: 1080, y: 160, angle: 30 }, { type: "ramp", x: 820, y: 140, angle: 30 }, { type: "turbo", x: 980, y: 260, angle: -30 }],
  bonusSolution: [{ type: "slide", x: 1080, y: 360, flip: true }, { type: "ramp", x: 1080, y: 160, angle: 30 }, { type: "ramp", x: 820, y: 140, angle: 30 }, { type: "turbo", x: 980, y: 280, angle: -15 }]
};
