export default {
  id: "level-110",
  name: "Richtfest",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Feder schießt in ihre Richtung. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 180, y: 140 },
    { type: "button", x: 60, y: 200, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 660, y: 220 },
    { type: "rubber", id: "kugel2", x: 660, y: 200 },
    { type: "horn", id: "troete", x: 1120, y: 340 },
    { type: "shelf", x: 1220, y: 400, w: 100 },
    { type: "candle", id: "kerze", x: 1220, y: 400, lit: true },
    { type: "star", id: "stern", x: 60, y: 540 }
  ],
  inventory: [{ type: "spring", count: 2 }, { type: "turbo", count: 2 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "spring", x: 200, y: 240, angle: -45 }, { type: "spring", x: 1040, y: 540, angle: 30 }, { type: "turbo", x: 880, y: 560, angle: -15 }, { type: "turbo", x: 620, y: 520, angle: 30 }],
  bonusSolution: [{ type: "spring", x: 180, y: 320, angle: -45 }, { type: "spring", x: 1040, y: 540, angle: 30 }, { type: "turbo", x: 880, y: 560, angle: -15 }, { type: "turbo", x: 620, y: 520, angle: 30 }]
};
