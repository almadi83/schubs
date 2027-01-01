export default {
  id: "level-107",
  name: "Dachdecker",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 1180, y: 120 },
    { type: "conveyor", x: 1180, y: 240, flip: true },
    { type: "spring", x: 1020, y: 480 },
    { type: "bird", id: "vogel", x: 1180, y: 600 },
    { type: "star", id: "stern", x: 420, y: 500 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "pipe", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "slide", x: 800, y: 520 }, { type: "ramp", x: 440, y: 260, angle: -30 }, { type: "pipe", x: 880, y: 380, angle: -15 }, { type: "spring", x: 500, y: 460 }, { type: "board", x: 640, y: 440 }],
  bonusSolution: [{ type: "slide", x: 800, y: 520 }, { type: "ramp", x: 440, y: 260, angle: -30 }, { type: "pipe", x: 880, y: 380, angle: -15 }, { type: "spring", x: 440, y: 540 }, { type: "board", x: 640, y: 440 }]
};
