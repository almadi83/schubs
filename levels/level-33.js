export default {
  id: "level-33",
  name: "Weich gelandet",
  room: "kueche",
  task: "Bring die Kugel in den Korb.",
  hint: "Das Kissen bremst alles, was dagegen rollt.",
  fixed: [
    { type: "ball", id: "kugel", x: 120, y: 110 },
    { type: "shelf", x: 440, y: 400, w: 280, h: 200 },
    { type: "basket", id: "korb", x: 660, y: 600 },
    { type: "shelf", x: 1000, y: 460, w: 520, h: 140 },
    { type: "star", id: "stern", x: 280, y: 260 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "pillow", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "turbo", x: 140, y: 340, angle: 15 }, { type: "pillow", x: 820, y: 460 } ],
  bonusSolution: [ { type: "turbo", x: 80, y: 280, angle: 0 }, { type: "pillow", x: 820, y: 460 } ]
};
