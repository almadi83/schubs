export default {
  id: "level-34",
  name: "Kugel im Anflug",
  room: "kueche",
  task: "Bring die Kugel in den Korb.",
  hint: "Die Kanone schießt dorthin, wohin ihr Rohr zeigt.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 110 },
    { type: "shelf", x: 480, y: 400, w: 40, h: 200 },
    { type: "shelf", x: 1040, y: 360, w: 180, h: 240 },
    { type: "basket", id: "korb", x: 1040, y: 360 },
    { type: "shelf", x: 1160, y: 160, w: 40, h: 440 },
    { type: "star", id: "stern", x: 240, y: 260 }
  ],
  inventory: [{ type: "cannon", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "cannon", x: 180, y: 440, angle: -45 }, { type: "cannon", x: 700, y: 360, angle: -45 } ],
  bonusSolution: [ { type: "cannon", x: 160, y: 380, angle: -60 }, { type: "cannon", x: 720, y: 380, angle: -45 } ]
};
