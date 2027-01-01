export default {
  id: "level-234",
  name: "Schlüsselmoment",
  room: "schloss",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 540, y: 100 },
    { type: "button", x: 520, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 660, y: 420, angle: -90, off: true },
    { type: "ball", id: "kugel2", x: 220, y: 222 },
    { type: "rope", a: { x: 220, y: 100 }, b: { id: "kugel2", dy: -22 } },
    { type: "button", x: 920, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 940, y: 320, angle: -90, off: true },
    { type: "shelf", x: 1180, y: 176, w: 90 },
    { type: "balloon", id: "ballon", x: 1180, y: 220 },
    { type: "star", id: "stern", x: 160, y: 460 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "slide", count: 1 }, { type: "portal", count: 3 }, { type: "cannon", count: 1 }, { type: "conveyor", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 9,
  solution: [{ type: "lens", x: 1040, y: 220 }, { type: "portal", x: 440, y: 240 }, { type: "slide", x: 320, y: 400 }, { type: "cannon", x: 40, y: 520, angle: -75 }, { type: "mirror", x: 940, y: 220, angle: -45 }, { type: "portal", x: 220, y: 420 }, { type: "mirror", x: 660, y: 160, angle: 45 }, { type: "conveyor", x: 400, y: 540, flip: true }, { type: "lens", x: 360, y: 160 }],
  bonusSolution: [{ type: "lens", x: 1040, y: 220 }, { type: "portal", x: 440, y: 240 }, { type: "slide", x: 300, y: 340 }, { type: "cannon", x: 40, y: 520, angle: -75 }, { type: "mirror", x: 940, y: 220, angle: -45 }, { type: "portal", x: 220, y: 420 }, { type: "mirror", x: 660, y: 160, angle: 45 }, { type: "conveyor", x: 400, y: 540, flip: true }, { type: "lens", x: 360, y: 160 }]
};
