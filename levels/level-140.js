export default {
  id: "level-140",
  name: "Volle Breitseite",
  room: "strand",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 500, y: 120 },
    { type: "ramp", x: 1060, y: 140, angle: -45 },
    { type: "bell", x: 1120, y: 340 },
    { type: "bird", x: 720, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 600, y: 280 },
    { type: "ball", id: "kugel2", x: 600, y: 260 },
    { type: "basket", id: "korb", x: 220, y: 600 },
    { type: "star", id: "stern", x: 880, y: 540 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 1200, y: 440, angle: -105 }, { type: "turbo", x: 480, y: 180 }, { type: "ramp", x: 1020, y: 420, angle: 15 }, { type: "spring", x: 680, y: 540, angle: -45 }, { type: "ramp", x: 560, y: 500, angle: 30 }],
  bonusSolution: [{ type: "cannon", x: 1200, y: 440, angle: -105 }, { type: "turbo", x: 480, y: 180 }, { type: "ramp", x: 1020, y: 400 }, { type: "spring", x: 680, y: 540, angle: -45 }, { type: "ramp", x: 560, y: 500, angle: 30 }]
};
