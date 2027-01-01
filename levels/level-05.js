export default {
  id: "level-05",
  name: "Boing!",
  room: "garage",
  task: "Bring den Gummiball in den Korb.",
  hint: "Die Feder schubst dorthin, wohin ihr Pfeil zeigt.",
  fixed: [
    { type: "rubber", id: "ball", x: 120, y: 110 },
    { type: "shelf", x: 480, y: 440, w: 40, h: 160 },
    { type: "shelf", x: 820, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 1040, y: 440, w: 320, h: 160 },
    { type: "basket", id: "korb", x: 1000, y: 440 },
    { type: "shelf", x: 1150, y: 160, w: 40, h: 280 },
    { type: "star", id: "stern", x: 600, y: 240 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "spring", count: 2 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 80, y: 280, angle: 45 }, { type: "spring", x: 280, y: 540, angle: 15 }, { type: "spring", x: 580, y: 520, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 80, y: 280, angle: 45 }, { type: "spring", x: 320, y: 500, angle: 15 }, { type: "spring", x: 580, y: 520, angle: 45 } ]
};
