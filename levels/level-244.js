export default {
  id: "level-244",
  name: "Königliche Post",
  room: "schloss",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 400, y: 120 },
    { type: "button", x: 420, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 540, y: 300, angle: -60, off: true },
    { type: "ball", id: "kugel2", x: 300, y: 282 },
    { type: "rope", a: { x: 300, y: 120 }, b: { id: "kugel2", dy: -22 } },
    { type: "portal", x: 120, y: 240 },
    { type: "cannon", x: 40, y: 300, angle: -75 },
    { type: "button", x: 840, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 1200, y: 140, angle: 120, off: true },
    { type: "shelf", x: 740, y: 216, w: 90 },
    { type: "balloon", id: "ballon", x: 740, y: 260 },
    { type: "star", id: "stern", x: 460, y: 440 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "slide", count: 1 }, { type: "portal", count: 3 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 10,
  solution: [{ type: "lens", x: 880, y: 260 }, { type: "spring", x: 140, y: 440, angle: -30 }, { type: "slide", x: 200, y: 320, flip: true }, { type: "ramp", x: 980, y: 480, angle: -15 }, { type: "portal", x: 300, y: 480 }, { type: "portal", x: 40, y: 460 }, { type: "mirror", x: 600, y: 180, angle: 60 }, { type: "portal", x: 960, y: 200 }, { type: "mirror", x: 1120, y: 260, angle: -30 }, { type: "lens", x: 440, y: 180 }],
  bonusSolution: [{ type: "lens", x: 880, y: 260 }, { type: "spring", x: 140, y: 440, angle: -30 }, { type: "slide", x: 200, y: 320, flip: true }, { type: "ramp", x: 980, y: 480, angle: -15 }, { type: "portal", x: 300, y: 480 }, { type: "portal", x: 40, y: 460 }, { type: "mirror", x: 600, y: 180, angle: 60 }, { type: "portal", x: 960, y: 200 }, { type: "mirror", x: 1120, y: 260, angle: -30 }, { type: "lens", x: 400, y: 260, angle: -15 }]
};
