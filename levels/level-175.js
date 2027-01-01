export default {
  id: "level-175",
  name: "Komet",
  room: "weltraum",
  task: "Läute die Glocke.",
  hint: "Der Schwung bleibt beim Türwechsel erhalten. Dreh die Kanone zum Ziel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 540, y: 120 },
    { type: "turbo", x: 1040, y: 360, angle: 15 },
    { type: "bell", id: "glocke", x: 160, y: 440 },
    { type: "star", id: "stern", x: 1160, y: 260 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 1240, y: 160 }, { type: "ramp", x: 440, y: 500, angle: -15 }, { type: "cannon", x: 280, y: 540, angle: -135 }, { type: "spring", x: 1180, y: 420 }, { type: "portal", x: 480, y: 340 }, { type: "turbo", x: 560, y: 200 }],
  bonusSolution: [{ type: "portal", x: 1240, y: 160 }, { type: "ramp", x: 440, y: 500, angle: -15 }, { type: "cannon", x: 280, y: 540, angle: -135 }, { type: "spring", x: 1160, y: 380, angle: -15 }, { type: "portal", x: 480, y: 340 }, { type: "turbo", x: 560, y: 200 }]
};
