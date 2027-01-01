export default {
  id: "level-166",
  name: "Umspannwerk",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Die Rutsche macht aus Fallen Rollen. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1080, y: 120 },
    { type: "bumper", x: 720, y: 480 },
    { type: "bumper", x: 820, y: 520 },
    { type: "domino", x: 380, y: 600, flip: true },
    { type: "domino", x: 300, y: 600, count: 4, flip: true },
    { type: "button", x: 100, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 400, y: 240 },
    { type: "ball", id: "kugel2", x: 400, y: 220 },
    { type: "shelf", x: 180, y: 340, w: 120 },
    { type: "bird", id: "vogel", x: 180, y: 340, flip: true },
    { type: "star", id: "stern", x: 100, y: 540 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "cannon", count: 1 }, { type: "domino", count: 1 }, { type: "ramp", count: 3 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "domino", x: 340, y: 600 }, { type: "ramp", x: 1100, y: 240, angle: -30 }, { type: "cannon", x: 300, y: 340, angle: -135 }, { type: "ramp", x: 440, y: 280, angle: -30 }, { type: "ramp", x: 900, y: 420, angle: -30 }, { type: "slide", x: 80, y: 240 }],
  bonusSolution: [{ type: "domino", x: 340, y: 600 }, { type: "ramp", x: 1100, y: 240, angle: -30 }, { type: "cannon", x: 240, y: 420, angle: -120 }, { type: "ramp", x: 440, y: 280, angle: -30 }, { type: "ramp", x: 900, y: 420, angle: -30 }, { type: "slide", x: 80, y: 240 }]
};
