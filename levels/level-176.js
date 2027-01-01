export default {
  id: "level-176",
  name: "Funksignal",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Was in die eine Tür rollt, kommt aus der anderen. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1140, y: 100 },
    { type: "button", x: 1140, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1020, y: 300 },
    { type: "metalball", id: "kugel2", x: 1020, y: 280 },
    { type: "ramp", x: 1060, y: 380, angle: -15 },
    { type: "horn", id: "troete", x: 440, y: 460, flip: true },
    { type: "star", id: "stern", x: 600, y: 540 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 940, y: 320 }, { type: "spring", x: 960, y: 580 }, { type: "ramp", x: 300, y: 440, angle: 15 }, { type: "portal", x: 340, y: 220 }, { type: "spring", x: 880, y: 500, angle: 30 }],
  bonusSolution: [{ type: "portal", x: 940, y: 320 }, { type: "spring", x: 960, y: 580 }, { type: "ramp", x: 340, y: 380, angle: 30 }, { type: "portal", x: 340, y: 220 }, { type: "spring", x: 880, y: 500, angle: 30 }]
};
