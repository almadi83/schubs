export default {
  id: "level-134",
  name: "Sturmwarnung",
  room: "strand",
  task: "Bring die Tröte zum Tröten.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 260, y: 140 },
    { type: "bell", x: 700, y: 300 },
    { type: "bird", x: 1160, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1000, y: 180 },
    { type: "rubber", id: "kugel2", x: 1000, y: 160 },
    { type: "slide", x: 1040, y: 280 },
    { type: "horn", id: "troete", x: 1080, y: 440 },
    { type: "star", id: "stern", x: 720, y: 540 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "cannon", x: 480, y: 400, angle: -30 }, { type: "spring", x: 940, y: 560, angle: 30 }, { type: "ramp", x: 280, y: 260, angle: 15 }, { type: "spring", x: 1240, y: 560 }],
  bonusSolution: [{ type: "cannon", x: 480, y: 400, angle: -30 }, { type: "spring", x: 940, y: 540, angle: 45 }, { type: "ramp", x: 280, y: 260, angle: 15 }, { type: "spring", x: 1240, y: 560 }]
};
