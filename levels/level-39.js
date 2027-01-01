export default {
  id: "level-39",
  name: "Vollgas",
  room: "kueche",
  task: "Bring die Kugel in den Korb.",
  hint: "Der Turbostreifen macht alles schnell, was darüber rollt.",
  fixed: [
    { type: "ball", id: "kugel", x: 140, y: 110 },
    { type: "shelf", x: 560, y: 360, w: 40, h: 240 },
    { type: "shelf", x: 980, y: 320, w: 200, h: 280 },
    { type: "basket", id: "korb", x: 980, y: 320 },
    { type: "shelf", x: 1100, y: 100, w: 40, h: 500 },
    { type: "star", id: "stern", x: 280, y: 120 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 200, y: 220, angle: 15 }, { type: "turbo", x: 400, y: 220, angle: -30 } ],
  bonusSolution: [ { type: "ramp", x: 200, y: 160, angle: 15 }, { type: "turbo", x: 400, y: 220, angle: -30 } ]
};
