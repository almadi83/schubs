export default {
  id: "level-152",
  name: "Ersatzteile",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Die Rutsche macht aus Fallen Rollen. Der Prellpilz stößt immer von seiner Mitte weg.",
  fixed: [
    { type: "metalball", id: "kugel", x: 640, y: 120 },
    { type: "conveyor", x: 460, y: 280, flip: true },
    { type: "bumper", x: 420, y: 420 },
    { type: "domino", x: 460, y: 600, count: 2 },
    { type: "button", x: 580, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1060, y: 280 },
    { type: "ball", id: "kugel2", x: 1060, y: 260 },
    { type: "bell", id: "glocke", x: 300, y: 500 },
    { type: "star", id: "stern", x: 620, y: 360 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "domino", count: 2 }, { type: "turbo", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "domino", x: 420, y: 600 }, { type: "domino", x: 380, y: 600 }, { type: "slide", x: 620, y: 220, flip: true }, { type: "bumper", x: 1100, y: 540 }, { type: "turbo", x: 780, y: 500, flip: true }, { type: "turbo", x: 280, y: 420 }],
  bonusSolution: [{ type: "domino", x: 420, y: 600 }, { type: "domino", x: 380, y: 600 }, { type: "slide", x: 620, y: 220, flip: true }, { type: "bumper", x: 1100, y: 540 }, { type: "turbo", x: 780, y: 500, flip: true }, { type: "turbo", x: 260, y: 400, angle: -15 }]
};
