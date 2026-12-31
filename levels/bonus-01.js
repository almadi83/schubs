export default {
  id: "bonus-01",
  name: "Federball",
  room: "garten",
  task: "Bring den Gummiball in den Korb.",
  hint: "Von Feder zu Feder, immer höher.",
  unlock: 30,
  fixed: [
    { type: "rubber", id: "ball", x: 160, y: 110 },
    { type: "shelf", x: 400, y: 460, w: 40, h: 140 },
    { type: "shelf", x: 760, y: 440, w: 40, h: 160 },
    { type: "shelf", x: 1080, y: 360, w: 180, h: 240 },
    { type: "basket", id: "korb", x: 1080, y: 360 },
    { type: "shelf", x: 1200, y: 160, w: 40, h: 440 },
    { type: "star", id: "stern", x: 360, y: 160 }
  ],
  inventory: [{ type: "spring", count: 4 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "spring", x: 160, y: 540, angle: 15 }, { type: "spring", x: 560, y: 460, angle: 15 } ],
  bonusSolution: [ { type: "spring", x: 160, y: 460, angle: 15 }, { type: "spring", x: 600, y: 500, angle: 15 } ]
};
