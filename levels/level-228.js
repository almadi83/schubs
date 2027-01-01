export default {
  id: "level-228",
  name: "Dreimal abgebogen",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "rubber", id: "kugel", x: 600, y: 140 },
    { type: "ramp", x: 540, y: 500, angle: 30 },
    { type: "button", x: 520, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 680, y: 300, angle: -90, off: true },
    { type: "rubber", id: "kugel2", x: 960, y: 240 },
    { type: "rope", a: { x: 960, y: 100 }, b: { id: "kugel2", dy: -20 } },
    { type: "turbo", x: 1020, y: 340, angle: -15 },
    { type: "spring", x: 1080, y: 440, angle: 15 },
    { type: "portal", x: 980, y: 540 },
    { type: "button", x: 320, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 900, y: 400, angle: -90, off: true },
    { type: "shelf", x: 1140, y: 156, w: 90 },
    { type: "balloon", id: "ballon", x: 1140, y: 200 },
    { type: "star", id: "stern", x: 400, y: 200 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bumper", count: 2 }, { type: "portal", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }, { type: "slide", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 820, y: 160 }, { type: "bumper", x: 460, y: 540 }, { type: "bumper", x: 400, y: 400 }, { type: "turbo", x: 300, y: 520, angle: -30 }, { type: "lens", x: 1000, y: 200 }, { type: "mirror", x: 680, y: 160, angle: -45 }, { type: "mirror", x: 900, y: 200, angle: -45 }, { type: "portal", x: 380, y: 260 }],
  bonusSolution: [{ type: "lens", x: 820, y: 160 }, { type: "bumper", x: 460, y: 540 }, { type: "bumper", x: 400, y: 400 }, { type: "turbo", x: 300, y: 520, angle: -30 }, { type: "lens", x: 1000, y: 200 }, { type: "mirror", x: 680, y: 160, angle: -45 }, { type: "mirror", x: 900, y: 200, angle: -45 }, { type: "portal", x: 400, y: 200 }]
};
