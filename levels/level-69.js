export default {
  id: "level-69",
  name: "Rückfahrkarte",
  room: "bahnhof",
  task: "Wecke den Vogel.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "ball", id: "kugel", x: 940, y: 120 },
    { type: "bucketbelt", x: 1000, y: 160, flip: true },
    { type: "metalball", id: "kugel2", x: 240, y: 240 },
    { type: "bird", id: "vogel", x: 1200, y: 600 },
    { type: "star", id: "stern", x: 320, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "tipper", x: 980, y: 300 }, { type: "button", x: 260, y: 480 }, { type: "turbo", x: 720, y: 540, angle: 15 }, { type: "bucketbelt", x: 1000, y: 420 }],
  bonusSolution: [{ type: "tipper", x: 980, y: 300 }, { type: "button", x: 200, y: 460 }, { type: "turbo", x: 720, y: 540, angle: 15 }, { type: "bucketbelt", x: 1000, y: 420 }]
};
