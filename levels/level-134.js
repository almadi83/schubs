export default {
  id: "level-134",
  name: "Sturmwarnung",
  room: "strand",
  task: "Bring die Tröte zum Tröten.",
  hint: "Die Kanone schießt in Rohrrichtung. Die Feder schießt in ihre Richtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 660, y: 120 },
    { type: "bell", x: 1200, y: 280 },
    { type: "bird", x: 600, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 540, y: 300 },
    { type: "ball", id: "kugel2", x: 540, y: 280 },
    { type: "slide", x: 580, y: 160 },
    { type: "horn", id: "troete", x: 80, y: 420, flip: true },
    { type: "star", id: "stern", x: 60, y: 300 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 720, y: 340, angle: -30 }, { type: "spring", x: 540, y: 340 }, { type: "funnel", x: 700, y: 200 }, { type: "ramp", x: 400, y: 320, angle: -15 }, { type: "turbo", x: 180, y: 480, angle: 15, flip: true }],
  bonusSolution: [{ type: "cannon", x: 720, y: 340, angle: -30 }, { type: "spring", x: 540, y: 340 }, { type: "funnel", x: 700, y: 200 }, { type: "ramp", x: 400, y: 320, angle: -15 }, { type: "turbo", x: 200, y: 400, angle: 30, flip: true }]
};
