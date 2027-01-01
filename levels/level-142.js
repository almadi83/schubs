export default {
  id: "level-142",
  name: "Maschinenraum",
  room: "fabrik",
  task: "Puste die Kerze aus.",
  hint: "Der Aufzug bringt die Kugel nach oben. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "ball", id: "kugel", x: 640, y: 120 },
    { type: "domino", x: 1080, y: 600 },
    { type: "domino", x: 1120, y: 600 },
    { type: "domino", x: 1160, y: 600 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 900, y: 220 },
    { type: "metalball", id: "kugel2", x: 900, y: 200 },
    { type: "horn", id: "troete", x: 1040, y: 440 },
    { type: "shelf", x: 1160, y: 500, w: 100 },
    { type: "candle", id: "kerze", x: 1160, y: 500, lit: true },
    { type: "star", id: "stern", x: 960, y: 460 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 360, y: 600 }, { type: "ramp", x: 880, y: 360, angle: 15 }, { type: "slide", x: 620, y: 500, flip: true }, { type: "bumper", x: 460, y: 480 }],
  bonusSolution: [{ type: "lift", x: 360, y: 600 }, { type: "ramp", x: 840, y: 300, angle: 30 }, { type: "slide", x: 620, y: 500, flip: true }, { type: "bumper", x: 460, y: 480 }]
};
