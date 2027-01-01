export default {
  id: "level-106",
  name: "Steinschlag",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 760, y: 120 },
    { type: "domino", x: 460, y: 600, count: 2, flip: true },
    { type: "domino", x: 380, y: 600, flip: true },
    { type: "domino", x: 340, y: 600, count: 2, flip: true },
    { type: "button", x: 220, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 460, y: 240 },
    { type: "rubber", id: "kugel2", x: 460, y: 220 },
    { type: "shelf", x: 100, y: 160, w: 120 },
    { type: "bird", id: "vogel", x: 100, y: 160 },
    { type: "star", id: "stern", x: 240, y: 500 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 800, y: 240 }, { type: "spring", x: 920, y: 320, angle: -15 }, { type: "spring", x: 400, y: 440 }, { type: "ramp", x: 520, y: 360, angle: -45 }],
  bonusSolution: [{ type: "slide", x: 800, y: 240 }, { type: "spring", x: 920, y: 320, angle: -15 }, { type: "spring", x: 320, y: 440 }, { type: "ramp", x: 520, y: 360, angle: -45 }]
};
