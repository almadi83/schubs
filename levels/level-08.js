export default {
  id: "level-08",
  name: "Hoch damit",
  room: "garage",
  task: "Bring den Gummiball in den Korb.",
  hint: "Die schwere Kugel muss auf die hohe Seite der Wippe.",
  fixed: [
    { type: "ball", id: "kugel", x: 480, y: 100 },
    { type: "seesaw", id: "wippe", x: 680, y: 600 },
    { type: "rubber", id: "ball", x: 590, y: 558 },
    { type: "shelf", x: 980, y: 460, w: 280, h: 16, angle: 10 },
    { type: "basket", id: "korb", x: 1190, y: 600 },
    { type: "star", id: "stern", x: 480, y: 200 }
  ],
  inventory: [{ type: "ramp", count: 1 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "ramp", x: 500, y: 140, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 500, y: 200, angle: 15 } ]
};
