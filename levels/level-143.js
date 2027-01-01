export default {
  id: "level-143",
  name: "Am Fließband",
  room: "fabrik",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 140, y: 100 },
    { type: "bumper", x: 120, y: 240 },
    { type: "button", x: 60, y: 420, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 820, y: 200 },
    { type: "rubber", id: "kugel2", x: 820, y: 180 },
    { type: "basket", id: "korb", x: 1100, y: 600 },
    { type: "star", id: "stern", x: 180, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "conveyor", x: 280, y: 100 }, { type: "tipper", x: 1160, y: 480 }, { type: "bucketbelt", x: 1100, y: 340 }, { type: "bumper", x: 780, y: 400 }],
  bonusSolution: [{ type: "conveyor", x: 260, y: 140 }, { type: "tipper", x: 1160, y: 480 }, { type: "bucketbelt", x: 1100, y: 340 }, { type: "bumper", x: 780, y: 400 }]
};
