export default {
  id: "level-67",
  name: "Bahnhofsglocke",
  room: "bahnhof",
  task: "Läute die Glocke.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 1000, y: 140 },
    { type: "ball", id: "kugel2", x: 340, y: 260 },
    { type: "ramp", x: 740, y: 340, angle: -15 },
    { type: "bell", id: "glocke", x: 1240, y: 540 },
    { type: "star", id: "stern", x: 880, y: 400 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 320, y: 600 }, { type: "ramp", x: 540, y: 520, angle: 30 }, { type: "bucketbelt", x: 940, y: 200 }],
  bonusSolution: [{ type: "button", x: 320, y: 600 }, { type: "ramp", x: 540, y: 520, angle: 30 }, { type: "bucketbelt", x: 860, y: 140 }]
};
