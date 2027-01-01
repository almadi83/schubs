export default {
  id: "level-61",
  name: "Pünktlich um neun",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 980, y: 100 },
    { type: "ball", id: "kugel2", x: 180, y: 140 },
    { type: "spring", x: 660, y: 500 },
    { type: "bird", id: "vogel", x: 60, y: 600, flip: true },
    { type: "star", id: "stern", x: 120, y: 460 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 180, y: 400 }, { type: "bucketbelt", x: 1020, y: 200 }, { type: "conveyor", x: 860, y: 340, flip: true }],
  bonusSolution: [{ type: "button", x: 220, y: 440 }, { type: "bucketbelt", x: 1020, y: 200 }, { type: "conveyor", x: 860, y: 340, flip: true }]
};
