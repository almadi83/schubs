export default {
  id: "level-06",
  name: "Bitte einsteigen",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Das Förderband trägt die Kugel über die Kante.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 130 },
    { type: "shelf", x: 420, y: 500, w: 260, h: 100 },
    { type: "basket", id: "korb", x: 680, y: 600 },
    { type: "shelf", x: 790, y: 440, w: 40, h: 160 },
    { type: "star", id: "stern", x: 540, y: 400 }
  ],
  inventory: [{ type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "conveyor", x: 480, y: 340 } ],
  bonusSolution: [ { type: "conveyor", x: 500, y: 420 } ]
};
