export default {
  id: "level-35",
  name: "Drehwurm",
  room: "kueche",
  task: "Läute die Glocke.",
  hint: "Trifft die Kugel das Drehkreuz, drehen sich alle vier Arme.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 110 },
    { type: "pinwheel", id: "kreuz", x: 740, y: 400 },
    { type: "shelf", x: 840, y: 250, w: 150, h: 16 },
    { type: "bell", id: "glocke", x: 826, y: 340 },
    { type: "shelf", x: 920, y: 250, w: 20, h: 200 },
    { type: "star", id: "stern", x: 640, y: 540 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "pipe", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 220, y: 180, angle: 15 }, { type: "ramp", x: 440, y: 300, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 220, y: 180, angle: 30 }, { type: "ramp", x: 420, y: 320, angle: 0 } ]
};
