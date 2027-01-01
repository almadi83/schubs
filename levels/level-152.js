export default {
  id: "level-152",
  name: "Ersatzteile",
  room: "fabrik",
  task: "Bring den Gummiball in den Korb.",
  hint: "Die Rutsche macht aus Fallen Rollen. Der Hammer schlägt zu, sobald ihn etwas berührt.",
  fixed: [
    { type: "rubber", id: "kugel", x: 300, y: 120 },
    { type: "conveyor", x: 260, y: 520 },
    { type: "basket", id: "korb", x: 700, y: 600 },
    { type: "star", id: "stern", x: 540, y: 380 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "hammer", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "hammer", x: 300, y: 300, flip: true }, { type: "conveyor", x: 540, y: 480 }, { type: "ramp", x: 580, y: 320, angle: -15 }, { type: "slide", x: 340, y: 200 }],
  bonusSolution: [{ type: "hammer", x: 300, y: 300, flip: true }, { type: "conveyor", x: 540, y: 480 }, { type: "ramp", x: 640, y: 280, angle: -30 }, { type: "slide", x: 340, y: 200 }]
};
