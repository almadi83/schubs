export default {
  id: "level-37",
  name: "Schwer oder leicht?",
  room: "kueche",
  task: "Bring beide Kugeln in ihre Körbe.",
  hint: "Die Klappe trägt nur leichte Dinge.",
  fixed: [
    { type: "shelf", x: 260, y: 230, w: 360, h: 16, angle: 10 },
    { type: "rubber", id: "leicht", x: 330, y: 200 },
    { type: "ball", id: "schwer", x: 120, y: 150 },
    { type: "shelf", x: 760, y: 310, w: 360, h: 16, angle: 10 },
    { type: "basket", id: "korb1", x: 560, y: 600 },
    { type: "basket", id: "korb2", x: 1060, y: 600 },
    { type: "shelf", x: 1180, y: 320, w: 40, h: 280 },
    { type: "star", id: "stern", x: 480, y: 360 }
  ],
  inventory: [{ type: "trapdoor", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "all", goals: [{ type: "inside", object: "schwer", target: "korb1" }, { type: "inside", object: "leicht", target: "korb2" }] },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "trapdoor", x: 500, y: 280 }, { type: "funnel", x: 560, y: 440 } ],
  bonusSolution: [ { type: "trapdoor", x: 500, y: 280 }, { type: "funnel", x: 500, y: 360 } ]
};
