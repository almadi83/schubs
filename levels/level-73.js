export default {
  id: "level-73",
  name: "Gegenverkehr",
  room: "bahnhof",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 560, y: 120 },
    { type: "spring", x: 540, y: 220, angle: 30 },
    { type: "rubber", id: "kugel2", x: 500, y: 120 },
    { type: "shelf", x: 660, y: 460, w: 160 },
    { type: "basket", id: "korb", x: 660, y: 460 },
    { type: "star", id: "stern", x: 740, y: 160 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "button", x: 500, y: 600 }, { type: "ramp", x: 640, y: 220, angle: -45 }, { type: "bucketbelt", x: 1000, y: 140 }, { type: "spring", x: 780, y: 360, angle: -30 }],
  bonusSolution: [{ type: "button", x: 500, y: 600 }, { type: "ramp", x: 640, y: 220, angle: -45 }, { type: "bucketbelt", x: 960, y: 80 }, { type: "spring", x: 780, y: 360, angle: -30 }]
};
