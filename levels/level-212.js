export default {
  id: "level-212",
  name: "Lichtleitung",
  room: "labor",
  task: "Zünde die Kerze an.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 620, y: 140 },
    { type: "button", x: 460, y: 420, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 860, y: 380, angle: -120, off: true },
    { type: "metalball", id: "kugel2", x: 1160, y: 300 },
    { type: "rope", a: { x: 1160, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "lift", x: 1080, y: 420 },
    { type: "button", x: 1240, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 340, y: 340, angle: 90, off: true },
    { type: "shelf", x: 720, y: 520, w: 100 },
    { type: "candle", id: "kerze", x: 720, y: 520, lit: false },
    { type: "star", id: "stern", x: 540, y: 460 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "ramp", count: 1 }, { type: "conveyor", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "light", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 580, y: 460 }, { type: "lift", x: 980, y: 580 }, { type: "mirror", x: 780, y: 240, angle: -60 }, { type: "ramp", x: 620, y: 320, angle: -15 }, { type: "lens", x: 1020, y: 240 }, { type: "slide", x: 1140, y: 460, flip: true }, { type: "mirror", x: 340, y: 460, angle: 45 }],
  bonusSolution: [{ type: "lens", x: 580, y: 460 }, { type: "lift", x: 980, y: 580 }, { type: "mirror", x: 780, y: 240, angle: -60 }, { type: "ramp", x: 660, y: 280, angle: -30 }, { type: "lens", x: 1020, y: 240 }, { type: "slide", x: 1140, y: 460, flip: true }, { type: "mirror", x: 340, y: 460, angle: 45 }]
};
