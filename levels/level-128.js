export default {
  id: "level-128",
  name: "Hohe Wellen",
  room: "strand",
  task: "Wecke den Hamster.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 560, y: 120 },
    { type: "spring", x: 600, y: 540, angle: 45 },
    { type: "bell", x: 700, y: 380 },
    { type: "bird", x: 1060, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 660, y: 300 },
    { type: "ball", id: "kugel2", x: 660, y: 280 },
    { type: "hamster", id: "hamster", x: 1200, y: 600 },
    { type: "star", id: "stern", x: 300, y: 300 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 460, y: 520, angle: -150 }, { type: "ramp", x: 580, y: 200, angle: -15 }, { type: "funnel", x: 460, y: 340 }, { type: "ramp", x: 160, y: 420, angle: -45 }, { type: "spring", x: 140, y: 520, angle: 45 }],
  bonusSolution: [{ type: "cannon", x: 460, y: 520, angle: -150 }, { type: "ramp", x: 500, y: 240, angle: -15 }, { type: "funnel", x: 460, y: 340 }, { type: "ramp", x: 160, y: 420, angle: -45 }, { type: "spring", x: 140, y: 520, angle: 45 }]
};
