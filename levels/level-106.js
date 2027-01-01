export default {
  id: "level-106",
  name: "Steinschlag",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 120 },
    { type: "domino", x: 560, y: 600, count: 2 },
    { type: "domino", x: 640, y: 600 },
    { type: "domino", x: 680, y: 600, count: 3 },
    { type: "button", x: 840, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 820, y: 220 },
    { type: "rubber", id: "kugel2", x: 820, y: 200 },
    { type: "shelf", x: 1100, y: 580, w: 120 },
    { type: "bird", id: "vogel", x: 1100, y: 580 },
    { type: "star", id: "stern", x: 960, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "slide", x: 100, y: 420 }, { type: "ramp", x: 1120, y: 400, angle: -30 }, { type: "ramp", x: 240, y: 240, angle: -30 }, { type: "conveyor", x: 840, y: 340 }, { type: "spring", x: 1000, y: 420, angle: 15 }],
  bonusSolution: [{ type: "slide", x: 100, y: 420 }, { type: "ramp", x: 1120, y: 400, angle: -30 }, { type: "ramp", x: 240, y: 240, angle: -30 }, { type: "conveyor", x: 760, y: 340 }, { type: "spring", x: 1000, y: 420, angle: 15 }]
};
