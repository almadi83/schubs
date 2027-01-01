export default {
  id: "level-96",
  name: "Steine klopfen",
  room: "baustelle",
  task: "Läute die Glocke.",
  hint: "Die Rutsche macht aus Fallen Rollen. In der Reihe fehlt ein Stein.",
  fixed: [
    { type: "metalball", id: "kugel", x: 420, y: 100 },
    { type: "domino", x: 720, y: 600 },
    { type: "button", x: 800, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 680, y: 240 },
    { type: "rubber", id: "kugel2", x: 680, y: 220 },
    { type: "board", x: 940, y: 580 },
    { type: "bell", id: "glocke", x: 1140, y: 560 },
    { type: "star", id: "stern", x: 260, y: 420 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "domino", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 400, y: 200, flip: true }, { type: "ramp", x: 220, y: 300, angle: 45 }, { type: "domino", x: 680, y: 600 }, { type: "domino", x: 640, y: 600 }],
  bonusSolution: [{ type: "slide", x: 400, y: 200, flip: true }, { type: "ramp", x: 200, y: 360, angle: 60 }, { type: "domino", x: 680, y: 600 }, { type: "domino", x: 640, y: 600 }]
};
