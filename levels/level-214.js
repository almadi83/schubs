export default {
  id: "level-214",
  name: "Reagenzglas",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 880, y: 140 },
    { type: "bucketbelt", x: 860, y: 180, flip: true },
    { type: "button", x: 1060, y: 380, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 440, y: 420, angle: -60, off: true },
    { type: "ball", id: "kugel2", x: 320, y: 282 },
    { type: "rope", a: { x: 320, y: 160 }, b: { id: "kugel2", dy: -22 } },
    { type: "button", x: 40, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 620, y: 140, angle: 90, off: true },
    { type: "shelf", x: 400, y: 276, w: 90 },
    { type: "balloon", id: "ballon", x: 400, y: 320 },
    { type: "star", id: "stern", x: 960, y: 520 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "tipper", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 540, y: 320 }, { type: "mirror", x: 620, y: 320, angle: -45 }, { type: "tipper", x: 840, y: 320 }, { type: "conveyor", x: 920, y: 340 }, { type: "ramp", x: 320, y: 440, angle: -30 }, { type: "mirror", x: 560, y: 220, angle: 60 }, { type: "lens", x: 460, y: 220 }],
  bonusSolution: [{ type: "lens", x: 540, y: 320 }, { type: "mirror", x: 620, y: 320, angle: -45 }, { type: "tipper", x: 840, y: 320 }, { type: "conveyor", x: 860, y: 340 }, { type: "ramp", x: 320, y: 440, angle: -30 }, { type: "mirror", x: 560, y: 220, angle: 60 }, { type: "lens", x: 460, y: 220 }]
};
