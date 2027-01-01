export default {
  id: "level-82",
  name: "Um die Kurve",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 1040, y: 100 },
    { type: "turbo", x: 1060, y: 160, angle: 30, flip: true },
    { type: "bird", id: "vogel", x: 1040, y: 600, flip: true },
    { type: "star", id: "stern", x: 880, y: 460 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 1200, y: 440, flip: true }, { type: "ramp", x: 820, y: 400, angle: 15 }, { type: "ramp", x: 820, y: 140, angle: 30 }, { type: "spring", x: 1100, y: 520 }],
  bonusSolution: [{ type: "slide", x: 1200, y: 440, flip: true }, { type: "ramp", x: 800, y: 460, angle: 15 }, { type: "ramp", x: 820, y: 140, angle: 30 }, { type: "spring", x: 1100, y: 520 }]
};
