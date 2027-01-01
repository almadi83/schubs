export default {
  id: "level-226",
  name: "Blitzgescheit",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 360, y: 140 },
    { type: "ramp", x: 220, y: 360, angle: 15 },
    { type: "button", x: 200, y: 460, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 560, y: 300, angle: -90, off: true },
    { type: "rubber", id: "kugel2", x: 1020, y: 220 },
    { type: "rope", a: { x: 1020, y: 100 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 1160, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 500, y: 460, angle: 30, off: true },
    { type: "shelf", x: 880, y: 356, w: 90 },
    { type: "balloon", id: "ballon", x: 880, y: 400 },
    { type: "star", id: "stern", x: 1220, y: 540 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "pipe", count: 1 }, { type: "bumper", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 880, y: 160 }, { type: "mirror", x: 560, y: 160, angle: -45 }, { type: "mirror", x: 640, y: 540 }, { type: "cannon", x: 280, y: 520, angle: -105 }, { type: "ramp", x: 120, y: 520, angle: 15 }, { type: "turbo", x: 1000, y: 540, angle: 30 }, { type: "lens", x: 760, y: 480, angle: -30 }, { type: "ramp", x: 360, y: 260, angle: -30 }],
  bonusSolution: [{ type: "lens", x: 880, y: 160 }, { type: "mirror", x: 560, y: 160, angle: -45 }, { type: "mirror", x: 640, y: 540 }, { type: "cannon", x: 280, y: 520, angle: -105 }, { type: "ramp", x: 120, y: 520, angle: 15 }, { type: "turbo", x: 1040, y: 520, angle: 15 }, { type: "lens", x: 760, y: 480, angle: -30 }, { type: "ramp", x: 360, y: 260, angle: -30 }]
};
