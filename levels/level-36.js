export default {
  id: "level-36",
  name: "Hau den Ball",
  room: "kueche",
  task: "Bring den Gummiball in den Korb.",
  hint: "Der Hammer schwingt los, sobald ihn etwas berührt.",
  fixed: [
    { type: "ball", id: "stoss", x: 340, y: 110 },
    { type: "rubber", id: "kugel", x: 680, y: 420 },
    { type: "shelf", x: 700, y: 440, w: 120, h: 160 },
    { type: "basket", id: "korb", x: 825, y: 600 },
    { type: "shelf", x: 910, y: 300, w: 40, h: 300 },
    { type: "star", id: "stern", x: 600, y: 360 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "hammer", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 380, y: 180, angle: 30 }, { type: "hammer", x: 680, y: 280 } ],
  bonusSolution: [ { type: "ramp", x: 380, y: 180, angle: 30 }, { type: "hammer", x: 640, y: 280 } ]
};
