export default {
  id: "level-43",
  name: "Achterbahn",
  room: "rummel",
  task: "Bring die Kugel in den Korb.",
  hint: "Erst Schwung holen, dann durchs Rohr nach oben schießen.",
  fixed: [
    { type: "ball", id: "kugel", x: 120, y: 110 },
    { type: "shelf", x: 620, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 1060, y: 380, w: 200, h: 220 },
    { type: "basket", id: "korb", x: 1060, y: 380 },
    { type: "shelf", x: 1180, y: 140, w: 40, h: 460 },
    { type: "star", id: "stern", x: 800, y: 180 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "turbo", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 100, y: 200, angle: 15 }, { type: "turbo", x: 300, y: 200, angle: -30 }, { type: "pipe", x: 700, y: 160, angle: 0 } ],
  bonusSolution: [ { type: "ramp", x: 100, y: 200, angle: 15 }, { type: "turbo", x: 300, y: 200, angle: -30 }, { type: "pipe", x: 760, y: 220, angle: -15 } ]
};
