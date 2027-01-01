export default {
  id: "level-246",
  name: "Hinter der Tapetentür",
  room: "schloss",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 220, y: 100 },
    { type: "cannon", x: 360, y: 180, angle: -75 },
    { type: "conveyor", x: 500, y: 560 },
    { type: "button", x: 1180, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 820, y: 480, angle: -120, off: true },
    { type: "metalball", id: "kugel2", x: 1080, y: 300 },
    { type: "rope", a: { x: 1080, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "metalball", id: "kugel3", x: 160, y: 220 },
    { type: "button", x: 300, y: 600, opens: "lampe4" },
    { type: "sunlamp", id: "lampe4", x: 40, y: 120, angle: 90, off: true },
    { type: "shelf", x: 600, y: 356, w: 90 },
    { type: "balloon", id: "ballon", x: 600, y: 400 },
    { type: "star", id: "stern", x: 280, y: 420 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 3 }, { type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "portal", count: 2 }, { type: "ramp", count: 2 }, { type: "slide", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 10,
  solution: [{ type: "lens", x: 460, y: 400 }, { type: "portal", x: 360, y: 360 }, { type: "mirror", x: 680, y: 240, angle: -60 }, { type: "button", x: 160, y: 600 }, { type: "bucketbelt", x: 1080, y: 360 }, { type: "ramp", x: 200, y: 140, angle: 15 }, { type: "ramp", x: 380, y: 500, angle: -45 }, { type: "portal", x: 900, y: 540 }, { type: "mirror", x: 40, y: 400, angle: 45 }, { type: "lens", x: 940, y: 240 }],
  bonusSolution: [{ type: "lens", x: 460, y: 400 }, { type: "portal", x: 280, y: 400 }, { type: "mirror", x: 680, y: 240, angle: -60 }, { type: "button", x: 160, y: 600 }, { type: "bucketbelt", x: 1080, y: 360 }, { type: "ramp", x: 200, y: 140, angle: 15 }, { type: "ramp", x: 380, y: 500, angle: -45 }, { type: "portal", x: 900, y: 540 }, { type: "mirror", x: 40, y: 400, angle: 45 }, { type: "lens", x: 940, y: 240 }]
};
