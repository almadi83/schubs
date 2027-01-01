export default {
  id: "level-53",
  name: "Weckdienst",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Wo der Kipper steht, kippt der Eimer aus. Such zuerst die Stelle für die Rampe.",
  fixed: [
    { type: "metalball", id: "kugel", x: 240, y: 140 },
    { type: "bucketbelt", x: 300, y: 180 },
    { type: "bird", id: "vogel", x: 1220, y: 600 },
    { type: "star", id: "stern", x: 340, y: 440 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "tipper", x: 360, y: 320 }, { type: "ramp", x: 300, y: 560, angle: 15 }],
  bonusSolution: [{ type: "tipper", x: 420, y: 320 }, { type: "ramp", x: 300, y: 560, angle: 15 }]
};
