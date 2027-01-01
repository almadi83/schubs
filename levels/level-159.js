export default {
  id: "level-159",
  name: "Kurzschluss",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Setz die Rutsche unter die fallende Kugel. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "metalball", id: "kugel", x: 520, y: 120 },
    { type: "turbo", x: 340, y: 500, angle: 15, flip: true },
    { type: "bumper", x: 440, y: 380 },
    { type: "bell", id: "glocke", x: 460, y: 560 },
    { type: "star", id: "stern", x: 120, y: 300 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "hammer", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "funnel", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "hammer", x: 500, y: 420 }, { type: "ramp", x: 540, y: 160, angle: 15 }, { type: "turbo", x: 220, y: 560 }, { type: "ramp", x: 540, y: 360, angle: 15 }, { type: "slide", x: 660, y: 280, flip: true }, { type: "bumper", x: 140, y: 460 }],
  bonusSolution: [{ type: "hammer", x: 500, y: 420 }, { type: "ramp", x: 540, y: 160, angle: 15 }, { type: "turbo", x: 220, y: 560 }, { type: "ramp", x: 540, y: 360, angle: 15 }, { type: "slide", x: 660, y: 280, flip: true }, { type: "bumper", x: 100, y: 500 }]
};
