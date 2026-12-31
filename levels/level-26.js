export default {
  id: "level-26",
  name: "Peng, peng, peng",
  room: "dachboden",
  task: "Lass alle drei Ballons platzen.",
  hint: "Ist das Seil durch, steigt der Ballon zur Nadel.",
  fixed: [
    { type: "ball", id: "kugel", x: 200, y: 100 },
    { type: "scissors", id: "schere1", x: 226, y: 220, angle: 15 },
    { type: "balloon", id: "ballon1", x: 280, y: 180 },
    { type: "rope", id: "seil1", a: { x: 280, y: 300 }, b: { id: "ballon1", dy: 28 } },
    { type: "needle", x: 280, y: 96, angle: 180 },
    { type: "balloon", id: "ballon2", x: 620, y: 300, color: 1 },
    { type: "rope", id: "seil2", a: { x: 620, y: 450 }, b: { id: "ballon2", dy: 28 } },
    { type: "needle", x: 620, y: 180, angle: 180 },
    { type: "shelf", x: 540, y: 510, w: 260, h: 16, angle: 10 },
    { type: "balloon", id: "ballon3", x: 1000, y: 380, color: 3 },
    { type: "rope", id: "seil3", a: { x: 1000, y: 590 }, b: { id: "ballon3", dy: 28 } },
    { type: "needle", x: 1000, y: 240, angle: 180 },
    { type: "star", id: "stern", x: 380, y: 260 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "scissors", count: 2 }],
  goal: { type: "pop", targets: ["ballon1", "ballon2", "ballon3"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 360, y: 380, angle: 15 }, { type: "scissors", x: 560, y: 420, angle: 0 }, { type: "scissors", x: 940, y: 560, angle: 0 } ],
  bonusSolution: [ { type: "ramp", x: 360, y: 300, angle: 15 }, { type: "scissors", x: 560, y: 320, angle: 15 }, { type: "scissors", x: 940, y: 560, angle: 0 } ]
};
