export default {
  id: "level-184",
  name: "Notruf aus dem All",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 880, y: 120 },
    { type: "turbo", x: 1100, y: 500, angle: -30, flip: true },
    { type: "button", x: 500, y: 360, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 200, y: 220 },
    { type: "metalball", id: "kugel2", x: 200, y: 200 },
    { type: "horn", id: "troete", x: 580, y: 440 },
    { type: "star", id: "stern", x: 1160, y: 280 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "board", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 880, y: 480, angle: -135 }, { type: "turbo", x: 980, y: 420, angle: 30 }, { type: "ramp", x: 260, y: 420, angle: 30 }, { type: "spring", x: 460, y: 580 }, { type: "ramp", x: 200, y: 520, angle: -45 }, { type: "spring", x: 720, y: 560 }],
  bonusSolution: [{ type: "cannon", x: 900, y: 520, angle: -150 }, { type: "turbo", x: 980, y: 420, angle: 30 }, { type: "ramp", x: 260, y: 420, angle: 30 }, { type: "spring", x: 460, y: 580 }, { type: "ramp", x: 200, y: 520, angle: -45 }, { type: "spring", x: 720, y: 560 }]
};
