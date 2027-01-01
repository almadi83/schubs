export default {
  id: "level-60",
  name: "Sonderzug",
  room: "bahnhof",
  task: "Bring die Tröte zum Tröten.",
  hint: "Die Feder schießt in ihre Richtung. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "metalball", id: "kugel", x: 440, y: 140 },
    { type: "button", x: 1120, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 580, y: 300 },
    { type: "metalball", id: "kugel2", x: 580, y: 280 },
    { type: "horn", id: "troete", x: 800, y: 340 },
    { type: "star", id: "stern", x: 180, y: 200 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "turbo", x: 380, y: 160, angle: 15, flip: true }, { type: "ramp", x: 100, y: 140, angle: 15 }, { type: "ramp", x: 540, y: 380, angle: 45 }, { type: "spring", x: 660, y: 520, angle: 15 }],
  bonusSolution: [{ type: "turbo", x: 380, y: 160, angle: 15, flip: true }, { type: "ramp", x: 100, y: 200, angle: 15 }, { type: "ramp", x: 540, y: 380, angle: 45 }, { type: "spring", x: 660, y: 520, angle: 15 }]
};
