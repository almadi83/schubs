export default {
  id: "level-128",
  name: "Hohe Wellen",
  room: "strand",
  task: "Wecke den Hamster.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 360, y: 120 },
    { type: "spring", x: 860, y: 420, angle: -15 },
    { type: "bell", x: 860, y: 160 },
    { type: "bird", x: 440, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 960, y: 180 },
    { type: "ball", id: "kugel2", x: 960, y: 160 },
    { type: "hamster", id: "hamster", x: 1200, y: 600 },
    { type: "star", id: "stern", x: 660, y: 540 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 160, y: 300, angle: -45 }, { type: "spring", x: 380, y: 220, angle: -30 }, { type: "spring", x: 60, y: 520 }, { type: "ramp", x: 960, y: 320, angle: 30 }],
  bonusSolution: [{ type: "cannon", x: 160, y: 300, angle: -45 }, { type: "spring", x: 380, y: 220, angle: -30 }, { type: "spring", x: 60, y: 520 }, { type: "ramp", x: 900, y: 260, angle: 30 }]
};
