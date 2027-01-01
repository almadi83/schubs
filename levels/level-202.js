export default {
  id: "level-202",
  name: "Versuch Nummer eins",
  room: "labor",
  task: "Zünde die Kerze an.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 480, y: 140 },
    { type: "button", x: 480, y: 120, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 420, y: 380, angle: -120, off: true },
    { type: "lens", x: 740, y: 240 },
    { type: "ball", id: "kugel2", x: 880, y: 302 },
    { type: "rope", a: { x: 880, y: 180 }, b: { id: "kugel2", dy: -22 } },
    { type: "button", x: 40, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 280, y: 340, angle: -30, off: true },
    { type: "shelf", x: 620, y: 420, w: 100 },
    { type: "candle", id: "kerze", x: 620, y: 420, lit: false },
    { type: "star", id: "stern", x: 700, y: 160 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 2 }, { type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "spring", count: 2 }, { type: "pipe", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "light", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 620, y: 220, angle: 90 }, { type: "slide", x: 1080, y: 280, flip: true }, { type: "spring", x: 860, y: 380, angle: 15 }, { type: "spring", x: 480, y: 320 }, { type: "lift", x: 960, y: 360, flip: true }, { type: "mirror", x: 340, y: 240, angle: -60 }, { type: "mirror", x: 620, y: 140, angle: 30 }],
  bonusSolution: [{ type: "lens", x: 620, y: 220, angle: 90 }, { type: "slide", x: 1080, y: 280, flip: true }, { type: "spring", x: 860, y: 380, angle: 15 }, { type: "spring", x: 480, y: 300, angle: 15 }, { type: "lift", x: 960, y: 360, flip: true }, { type: "mirror", x: 340, y: 240, angle: -60 }, { type: "mirror", x: 620, y: 140, angle: 30 }]
};
