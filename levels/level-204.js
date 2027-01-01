export default {
  id: "level-204",
  name: "Um die Ecke geleuchtet",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "rubber", id: "kugel", x: 320, y: 120 },
    { type: "button", x: 500, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 760, y: 240, angle: 60, off: true },
    { type: "metalball", id: "kugel2", x: 1120, y: 320 },
    { type: "rope", a: { x: 1120, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 1120, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 1140, y: 180, angle: -150, off: true },
    { type: "shelf", x: 560, y: 356, w: 90 },
    { type: "balloon", id: "ballon", x: 560, y: 400 },
    { type: "star", id: "stern", x: 340, y: 420 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "slide", count: 1 }, { type: "funnel", count: 1 }, { type: "trampoline", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 680, y: 340, angle: -30 }, { type: "bucketbelt", x: 260, y: 160, flip: true }, { type: "slide", x: 220, y: 340, flip: true }, { type: "tipper", x: 180, y: 300 }, { type: "lens", x: 1000, y: 320, angle: -30 }, { type: "mirror", x: 1040, y: 120 }, { type: "mirror", x: 840, y: 400, angle: 15 }],
  bonusSolution: [{ type: "lens", x: 680, y: 340, angle: -30 }, { type: "bucketbelt", x: 260, y: 160, flip: true }, { type: "slide", x: 220, y: 340, flip: true }, { type: "tipper", x: 220, y: 320 }, { type: "lens", x: 1000, y: 320, angle: -30 }, { type: "mirror", x: 1040, y: 120 }, { type: "mirror", x: 840, y: 400, angle: 15 }]
};
