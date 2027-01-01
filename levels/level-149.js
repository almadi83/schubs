export default {
  id: "level-149",
  name: "Qualitätsprüfung",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Lass die Kugel in den Aufzug rollen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 620, y: 120 },
    { type: "domino", x: 540, y: 600, flip: true },
    { type: "domino", x: 500, y: 600, flip: true },
    { type: "domino", x: 460, y: 600, flip: true },
    { type: "button", x: 380, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 440, y: 280 },
    { type: "ball", id: "kugel2", x: 440, y: 260 },
    { type: "bird", id: "vogel", x: 120, y: 600, flip: true },
    { type: "star", id: "stern", x: 540, y: 440 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 2 }, { type: "bumper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 1100, y: 600 }, { type: "ramp", x: 1180, y: 300, angle: 15 }, { type: "slide", x: 420, y: 380, flip: true }, { type: "bumper", x: 1200, y: 480 }, { type: "slide", x: 660, y: 320 }],
  bonusSolution: [{ type: "lift", x: 1100, y: 600 }, { type: "ramp", x: 1180, y: 300, angle: 15 }, { type: "slide", x: 420, y: 380, flip: true }, { type: "bumper", x: 1200, y: 480 }, { type: "slide", x: 700, y: 260 }]
};
