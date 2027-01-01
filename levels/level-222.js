export default {
  id: "level-222",
  name: "Lichtschalter",
  room: "labor",
  task: "Zünde die Kerze an.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 780, y: 140 },
    { type: "button", x: 1100, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 80, y: 320, angle: 30, off: true },
    { type: "ball", id: "kugel2", x: 500, y: 322 },
    { type: "rope", a: { x: 500, y: 160 }, b: { id: "kugel2", dy: -22 } },
    { type: "button", x: 380, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 880, y: 340, angle: -150, off: true },
    { type: "shelf", x: 160, y: 540, w: 100 },
    { type: "candle", id: "kerze", x: 160, y: 540, lit: false },
    { type: "star", id: "stern", x: 700, y: 480 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "light", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 280, y: 420, angle: -30 }, { type: "mirror", x: 640, y: 200 }, { type: "slide", x: 480, y: 460, flip: true }, { type: "lift", x: 920, y: 600, flip: true }, { type: "spring", x: 360, y: 520, angle: 45 }, { type: "lens", x: 380, y: 300, angle: -30 }, { type: "mirror", x: 200, y: 400 }, { type: "turbo", x: 780, y: 180, angle: -30 }],
  bonusSolution: [{ type: "lens", x: 280, y: 420, angle: -30 }, { type: "mirror", x: 640, y: 200 }, { type: "slide", x: 480, y: 460, flip: true }, { type: "lift", x: 840, y: 580, flip: true }, { type: "spring", x: 360, y: 520, angle: 45 }, { type: "lens", x: 380, y: 300, angle: -30 }, { type: "mirror", x: 200, y: 400 }, { type: "turbo", x: 780, y: 180, angle: -30 }]
};
