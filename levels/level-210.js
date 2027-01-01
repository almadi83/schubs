export default {
  id: "level-210",
  name: "Geistesblitz",
  room: "labor",
  task: "Zünde die Kerze an.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 340, y: 100 },
    { type: "metalball", id: "kugel2", x: 740, y: 260 },
    { type: "button", x: 620, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 800, y: 480, angle: -90, off: true },
    { type: "rubber", id: "kugel3", x: 1060, y: 240 },
    { type: "rope", a: { x: 1060, y: 100 }, b: { id: "kugel3", dy: -20 } },
    { type: "button", x: 1040, y: 560, opens: "lampe4" },
    { type: "sunlamp", id: "lampe4", x: 620, y: 400, angle: -90, off: true },
    { type: "shelf", x: 940, y: 360, w: 100 },
    { type: "candle", id: "kerze", x: 940, y: 360, lit: false },
    { type: "star", id: "stern", x: 460, y: 340 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "ramp", count: 1 }, { type: "slide", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "light", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 820, y: 240, angle: 30 }, { type: "button", x: 740, y: 600 }, { type: "ramp", x: 400, y: 140, angle: -45 }, { type: "mirror", x: 620, y: 120, angle: -30 }, { type: "bucketbelt", x: 200, y: 300, flip: true }, { type: "mirror", x: 800, y: 320, angle: -60 }, { type: "lens", x: 940, y: 240, angle: -30 }],
  bonusSolution: [{ type: "lens", x: 820, y: 240, angle: 30 }, { type: "button", x: 740, y: 600 }, { type: "ramp", x: 400, y: 140, angle: -45 }, { type: "mirror", x: 620, y: 120, angle: -30 }, { type: "bucketbelt", x: 240, y: 260, flip: true }, { type: "mirror", x: 800, y: 320, angle: -60 }, { type: "lens", x: 940, y: 240, angle: -30 }]
};
