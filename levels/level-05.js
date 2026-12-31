export default {
  id: "level-05",
  name: "Boing!",
  room: "garage",
  task: "Bring den Gummiball in den Korb.",
  hint: "Die Feder schubst dorthin, wohin ihr Pfeil zeigt.",
  fixed: [
    { type: "rubber", id: "ball", x: 300, y: 130 },
    { type: "shelf", x: 560, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 740, y: 440, w: 320, h: 160 },
    { type: "basket", id: "korb", x: 720, y: 440 },
    { type: "shelf", x: 880, y: 240, w: 40, h: 200 },
    { type: "star", id: "stern", x: 520, y: 340 }
  ],
  inventory: [{ type: "spring", count: 1 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "spring", x: 300, y: 540, angle: 15 } ],
  bonusSolution: [ { type: "spring", x: 280, y: 540, angle: 45 } ]
};
