export default {
  id: "level-73",
  name: "Gegenverkehr",
  room: "bahnhof",
  task: "Bring den Gummiball in den Korb.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Such zuerst die Stelle für die Rampe.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1120, y: 100 },
    { type: "bucketbelt", x: 1100, y: 240 },
    { type: "ball", id: "kugel2", x: 140, y: 160 },
    { type: "basket", id: "korb", x: 1160, y: 600 },
    { type: "star", id: "stern", x: 60, y: 540 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "button", x: 120, y: 400 }, { type: "ramp", x: 820, y: 540, angle: 30 }, { type: "ramp", x: 980, y: 540, angle: -15 }],
  bonusSolution: [{ type: "button", x: 180, y: 480 }, { type: "ramp", x: 820, y: 540, angle: 30 }, { type: "ramp", x: 980, y: 540, angle: -15 }]
};
