export default {
  id: "level-201",
  name: "Es werde Licht",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Spiegel lenken das Licht, die Lupe macht es heiß. In echt: Lupe und Sonne nur zusammen mit Erwachsenen!",
  fixed: [
    { type: "ball", id: "kugel", x: 700, y: 140 },
    { type: "conveyor", x: 740, y: 160, flip: true },
    { type: "conveyor", x: 360, y: 340 },
    { type: "button", x: 640, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 700, y: 360, angle: -90, off: true },
    { type: "metalball", id: "kugel2", x: 920, y: 340 },
    { type: "rope", a: { x: 920, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 1200, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 220, y: 120, angle: 120, off: true },
    { type: "shelf", x: 320, y: 376, w: 90 },
    { type: "balloon", id: "ballon", x: 320, y: 420 },
    { type: "star", id: "stern", x: 620, y: 320 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "slide", count: 1 }, { type: "board", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "mirror", x: 120, y: 300, angle: 75 }, { type: "lens", x: 200, y: 360, angle: 30 }, { type: "tipper", x: 1040, y: 560 }, { type: "mirror", x: 700, y: 240, angle: -45 }, { type: "bucketbelt", x: 980, y: 420, flip: true }, { type: "slide", x: 560, y: 240, flip: true }, { type: "lens", x: 780, y: 240 }],
  bonusSolution: [{ type: "mirror", x: 120, y: 300, angle: 75 }, { type: "lens", x: 200, y: 360, angle: 30 }, { type: "tipper", x: 1040, y: 560 }, { type: "mirror", x: 700, y: 240, angle: -45 }, { type: "bucketbelt", x: 980, y: 420, flip: true }, { type: "slide", x: 520, y: 220, flip: true }, { type: "lens", x: 780, y: 240 }]
};
