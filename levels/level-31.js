export default {
  id: "level-31",
  name: "Trampolinspringer",
  room: "kueche",
  task: "Bring den Gummiball in den Korb.",
  hint: "Das Trampolin wirft den Ball fast so hoch, wie er gefallen ist.",
  fixed: [
    { type: "rubber", id: "ball", x: 140, y: 110 },
    { type: "shelf", x: 560, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 900, y: 440, w: 40, h: 160 },
    { type: "basket", id: "korb", x: 1020, y: 600 },
    { type: "shelf", x: 1140, y: 240, w: 40, h: 360 },
    { type: "star", id: "stern", x: 300, y: 540 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "trampoline", count: 2 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 80, y: 200, angle: 45 }, { type: "trampoline", x: 400, y: 600 }, { type: "trampoline", x: 720, y: 600 } ],
  bonusSolution: [ { type: "ramp", x: 80, y: 200, angle: 60 }, { type: "trampoline", x: 320, y: 600 }, { type: "trampoline", x: 700, y: 600 } ]
};
