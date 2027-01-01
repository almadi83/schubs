export default {
  id: "level-82",
  name: "Um die Kurve",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Eine Rampe lenkt die Kugel um.",
  fixed: [
    { type: "ball", id: "kugel", x: 560, y: 120 },
    { type: "board", x: 400, y: 540 },
    { type: "bird", id: "vogel", x: 1100, y: 600, flip: true },
    { type: "star", id: "stern", x: 660, y: 440 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "slide", x: 540, y: 340, flip: true }, { type: "ramp", x: 280, y: 480, angle: 30 }],
  bonusSolution: [{ type: "slide", x: 480, y: 300, flip: true }, { type: "ramp", x: 280, y: 480, angle: 30 }]
};
