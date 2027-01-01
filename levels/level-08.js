export default {
  id: "level-08",
  name: "Hoch damit",
  room: "garage",
  task: "Bring den Gummiball in den Korb.",
  hint: "Die schwere Kugel muss auf die hohe Seite der Wippe.",
  fixed: [
    { type: "ball", id: "kugel", x: 340, y: 100 },
    { type: "seesaw", id: "wippe", x: 720, y: 600 },
    { type: "rubber", id: "ball", x: 630, y: 558 },
    { type: "shelf", x: 1010, y: 480, w: 280, h: 16, angle: 10 },
    { type: "basket", id: "korb", x: 1205, y: 600 },
    { type: "star", id: "stern", x: 500, y: 180 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 340, y: 160, angle: 60 }, { type: "ramp", x: 480, y: 300, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 400, y: 180, angle: 30 }, { type: "ramp", x: 480, y: 260, angle: 15 } ]
};
