export default {
  id: "level-189",
  name: "Andockmanöver",
  room: "weltraum",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Der Schwung bleibt beim Türwechsel erhalten. Dreh die Kanone zum Ziel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1000, y: 140 },
    { type: "shelf", x: 320, y: 240, w: 160 },
    { type: "basket", id: "korb", x: 320, y: 240 },
    { type: "star", id: "stern", x: 560, y: 120 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "cannon", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 1200, y: 340 }, { type: "portal", x: 560, y: 180 }, { type: "ramp", x: 1020, y: 220, angle: 30 }, { type: "ramp", x: 680, y: 420, angle: -15 }, { type: "cannon", x: 540, y: 440, angle: -105 }],
  bonusSolution: [{ type: "portal", x: 1200, y: 340 }, { type: "portal", x: 560, y: 120 }, { type: "ramp", x: 1020, y: 220, angle: 30 }, { type: "ramp", x: 680, y: 420, angle: -15 }, { type: "cannon", x: 540, y: 440, angle: -105 }]
};
