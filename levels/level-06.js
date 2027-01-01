export default {
  id: "level-06",
  name: "Bitte einsteigen",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Drei Förderbänder tragen die Kugel über die Mauern.",
  fixed: [
    { type: "ball", id: "kugel", x: 200, y: 130 },
    { type: "shelf", x: 460, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 700, y: 440, w: 40, h: 160 },
    { type: "basket", id: "korb", x: 900, y: 600 },
    { type: "shelf", x: 1020, y: 420, w: 40, h: 180 },
    { type: "star", id: "stern", x: 280, y: 200 }
  ],
  inventory: [{ type: "conveyor", count: 3 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "conveyor", x: 260, y: 300 }, { type: "conveyor", x: 480, y: 340 }, { type: "conveyor", x: 700, y: 380 } ],
  bonusSolution: [ { type: "conveyor", x: 220, y: 240 }, { type: "conveyor", x: 480, y: 340 }, { type: "conveyor", x: 700, y: 380 } ]
};
