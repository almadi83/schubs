export default {
  id: "level-42",
  name: "Hau den Lukas",
  room: "rummel",
  task: "Läute die Glocke.",
  hint: "Schneide das Seil durch. Die schwere Kugel fällt auf die Wippe.",
  fixed: [
    { type: "ball", id: "kugel", x: 340, y: 100 },
    { type: "metalball", id: "metall", x: 790, y: 320 },
    { type: "rope", id: "seil", a: { x: 790, y: 90 }, b: { id: "metall", dy: -20 } },
    { type: "seesaw", id: "wippe", x: 680, y: 600 },
    { type: "rubber", id: "ball", x: 590, y: 558 },
    { type: "bell", id: "glocke", x: 680, y: 380 },
    { type: "star", id: "stern", x: 520, y: 260 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "scissors", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 360, y: 140, angle: 15 }, { type: "ramp", x: 580, y: 220, angle: 15 }, { type: "scissors", x: 780, y: 220, angle: -15 } ],
  bonusSolution: [ { type: "ramp", x: 360, y: 140, angle: 15 }, { type: "ramp", x: 520, y: 300, angle: 15 }, { type: "scissors", x: 740, y: 240, angle: 0 } ]
};
