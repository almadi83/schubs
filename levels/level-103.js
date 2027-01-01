export default {
  id: "level-103",
  name: "Bauplan B",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Dreh die Feder passend. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 80, y: 100 },
    { type: "button", x: 60, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 580, y: 160 },
    { type: "metalball", id: "kugel2", x: 580, y: 140 },
    { type: "horn", id: "troete", x: 700, y: 380, flip: true },
    { type: "shelf", x: 580, y: 440, w: 100 },
    { type: "candle", id: "kerze", x: 580, y: 440, lit: true },
    { type: "star", id: "stern", x: 640, y: 540 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "turbo", x: 1080, y: 400, angle: 15, flip: true }, { type: "turbo", x: 600, y: 340, angle: -30 }, { type: "spring", x: 980, y: 280 }, { type: "ramp", x: 1100, y: 140, angle: 15 }],
  bonusSolution: [{ type: "turbo", x: 1040, y: 460, angle: 15, flip: true }, { type: "turbo", x: 600, y: 340, angle: -30 }, { type: "spring", x: 980, y: 280 }, { type: "ramp", x: 1100, y: 140, angle: 15 }]
};
