export default {
  id: "level-224",
  name: "Professor Kugel",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 1080, y: 120 },
    { type: "ramp", x: 1140, y: 520, angle: -30 },
    { type: "button", x: 1200, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 280, y: 280, angle: -60, off: true },
    { type: "ball", id: "kugel2", x: 580, y: 302 },
    { type: "rope", a: { x: 580, y: 160 }, b: { id: "kugel2", dy: -22 } },
    { type: "button", x: 340, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 120, y: 260, angle: 60, off: true },
    { type: "shelf", x: 460, y: 276, w: 90 },
    { type: "balloon", id: "ballon", x: 460, y: 320 },
    { type: "star", id: "stern", x: 400, y: 500 }
  ],
  inventory: [{ type: "lens", count: 3 }, { type: "mirror", count: 2 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 340, y: 400, angle: -30 }, { type: "bucketbelt", x: 1020, y: 160 }, { type: "ramp", x: 640, y: 340, angle: -15 }, { type: "mirror", x: 240, y: 460, angle: 15 }, { type: "mirror", x: 380, y: 100, angle: -15 }, { type: "tipper", x: 1080, y: 300 }, { type: "lens", x: 460, y: 160, angle: 30 }, { type: "turbo", x: 980, y: 480, angle: 15 }],
  bonusSolution: [{ type: "lens", x: 340, y: 400, angle: -30 }, { type: "bucketbelt", x: 1020, y: 160 }, { type: "ramp", x: 580, y: 380, angle: -15 }, { type: "mirror", x: 240, y: 460, angle: 15 }, { type: "mirror", x: 380, y: 100, angle: -15 }, { type: "tipper", x: 1080, y: 300 }, { type: "lens", x: 460, y: 160, angle: 30 }, { type: "turbo", x: 980, y: 480, angle: 15 }]
};
