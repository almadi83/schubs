export default {
  id: "level-01",
  name: "Ab in den Korb",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Lass die Kugel von einer Rampe auf die nächste rollen.",
  fixed: [
    { type: "ball", id: "kugel", x: 240, y: 110 },
    { type: "shelf", x: 680, y: 480, w: 100, h: 120 },
    { type: "basket", id: "korb", x: 840, y: 600 },
    { type: "shelf", x: 1000, y: 480, w: 100, h: 120 },
    { type: "star", id: "stern", x: 460, y: 200 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 260, y: 220, angle: 30 }, { type: "ramp", x: 440, y: 340, angle: 30 } ],
  bonusSolution: [ { type: "ramp", x: 300, y: 160, angle: 15 }, { type: "ramp", x: 520, y: 340, angle: 45 } ]
};
