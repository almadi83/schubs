export default {
  id: "level-216",
  name: "Doppelt beleuchtet",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 300, y: 120 },
    { type: "button", x: 100, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 600, y: 420, angle: -60, off: true },
    { type: "rubber", id: "kugel2", x: 460, y: 280 },
    { type: "rope", a: { x: 460, y: 160 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 200, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 880, y: 500, angle: -120, off: true },
    { type: "shelf", x: 1020, y: 256, w: 90 },
    { type: "balloon", id: "ballon", x: 1020, y: 300 },
    { type: "star", id: "stern", x: 80, y: 200 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 2 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 880, y: 300 }, { type: "cannon", x: 460, y: 540, angle: -105 }, { type: "ramp", x: 460, y: 200, angle: -15 }, { type: "bumper", x: 480, y: 340 }, { type: "conveyor", x: 280, y: 500 }, { type: "mirror", x: 760, y: 300, angle: -60 }, { type: "mirror", x: 720, y: 220, angle: 60 }, { type: "lens", x: 600, y: 220 }],
  bonusSolution: [{ type: "lens", x: 880, y: 300 }, { type: "cannon", x: 420, y: 460, angle: -120 }, { type: "ramp", x: 460, y: 200, angle: -15 }, { type: "bumper", x: 480, y: 340 }, { type: "conveyor", x: 280, y: 500 }, { type: "mirror", x: 760, y: 300, angle: -60 }, { type: "mirror", x: 720, y: 220, angle: 60 }, { type: "lens", x: 600, y: 220 }]
};
