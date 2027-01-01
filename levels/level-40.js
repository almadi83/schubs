export default {
  id: "level-40",
  name: "Stachelige Hilfe",
  room: "kueche",
  task: "Lass beide Ballons platzen.",
  hint: "Triffst du den Igel, rollt er los. Seine Stacheln pieksen.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 110 },
    { type: "balloon", id: "ballon1", x: 860, y: 528 },
    { type: "rope", id: "seil1", a: { x: 860, y: 598 }, b: { id: "ballon1", dy: 28 } },
    { type: "balloon", id: "ballon2", x: 1060, y: 440, color: 1 },
    { type: "shelf", x: 1060, y: 480, w: 120, h: 120 },
    { type: "shelf", x: 1120, y: 260, w: 200, h: 16, angle: 10 },
    { type: "star", id: "stern", x: 380, y: 480 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "hedgehog", count: 1 }, { type: "needle", count: 1, angle: 180 }],
  goal: { type: "pop", targets: ["ballon1", "ballon2"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 100, y: 260, angle: 30 }, { type: "hedgehog", x: 380, y: 600 }, { type: "needle", x: 1000, y: 140, angle: 180 } ],
  bonusSolution: [ { type: "ramp", x: 200, y: 240, angle: 45 }, { type: "hedgehog", x: 440, y: 600 }, { type: "needle", x: 980, y: 160, angle: 180 } ]
};
