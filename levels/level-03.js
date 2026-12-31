export default {
  id: "level-03",
  name: "Trichterwetter",
  room: "garage",
  task: "Bring die Kugel in den Korb.",
  hint: "Der Trichter fängt die Kugel über dem Korb.",
  fixed: [
    { type: "shelf", x: 240, y: 200, w: 300, h: 16, angle: 15 },
    { type: "ball", id: "kugel", x: 150, y: 130 },
    { type: "basket", id: "korb", x: 460, y: 600 },
    { type: "shelf", x: 370, y: 460, w: 40, h: 140 },
    { type: "shelf", x: 550, y: 460, w: 40, h: 140 },
    { type: "shelf", x: 840, y: 440, w: 200, h: 160 },
    { type: "star", id: "stern", x: 380, y: 340 }
  ],
  inventory: [{ type: "funnel", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "funnel", x: 460, y: 380 } ],
  bonusSolution: [ { type: "funnel", x: 400, y: 320 } ]
};
