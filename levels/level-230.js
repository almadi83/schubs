export default {
  id: "level-230",
  name: "Die große Formel",
  room: "labor",
  task: "Zünde die Kerze an.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "rubber", id: "kugel", x: 880, y: 120 },
    { type: "rubber", id: "kugel2", x: 1060, y: 140 },
    { type: "ramp", x: 740, y: 400, angle: 15 },
    { type: "button", x: 720, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 80, y: 420, angle: -90, off: true },
    { type: "ball", id: "kugel3", x: 280, y: 342 },
    { type: "rope", a: { x: 280, y: 180 }, b: { id: "kugel3", dy: -22 } },
    { type: "button", x: 620, y: 600, opens: "lampe4" },
    { type: "sunlamp", id: "lampe4", x: 600, y: 260, angle: 120, off: true },
    { type: "shelf", x: 300, y: 420, w: 100 },
    { type: "candle", id: "kerze", x: 300, y: 420, lit: false },
    { type: "star", id: "stern", x: 800, y: 480 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 1 }, { type: "board", count: 2 }],
  goal: { type: "light", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 160, y: 180, angle: 30 }, { type: "mirror", x: 80, y: 120, angle: -30 }, { type: "turbo", x: 200, y: 560 }, { type: "bumper", x: 1200, y: 260 }, { type: "mirror", x: 540, y: 360, angle: -30 }, { type: "lens", x: 440, y: 360 }, { type: "bucketbelt", x: 940, y: 160, flip: true }, { type: "button", x: 1060, y: 400 }],
  bonusSolution: [{ type: "lens", x: 160, y: 180, angle: 30 }, { type: "mirror", x: 80, y: 120, angle: -30 }, { type: "turbo", x: 200, y: 560 }, { type: "bumper", x: 1180, y: 220 }, { type: "mirror", x: 540, y: 360, angle: -30 }, { type: "lens", x: 440, y: 360 }, { type: "bucketbelt", x: 940, y: 160, flip: true }, { type: "button", x: 1060, y: 400 }]
};
