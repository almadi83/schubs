export default {
  id: "level-206",
  name: "Lupenrein",
  room: "labor",
  task: "Lass den Ballon platzen.",
  hint: "Die Lupe bündelt das Licht. Am kleinen Kreis wird es heiß. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 840, y: 120 },
    { type: "lift", x: 1160, y: 540, flip: true },
    { type: "button", x: 1240, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 680, y: 380, angle: -60, off: true },
    { type: "rubber", id: "kugel2", x: 280, y: 300 },
    { type: "rope", a: { x: 280, y: 180 }, b: { id: "kugel2", dy: -20 } },
    { type: "button", x: 960, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 100, y: 480, angle: -90, off: true },
    { type: "shelf", x: 480, y: 276, w: 90 },
    { type: "balloon", id: "ballon", x: 480, y: 320 },
    { type: "star", id: "stern", x: 1220, y: 180 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "slide", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "pop", target: "ballon" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 420, y: 240 }, { type: "mirror", x: 100, y: 320, angle: -45 }, { type: "mirror", x: 760, y: 240, angle: 60 }, { type: "ramp", x: 260, y: 500, angle: 15 }, { type: "cannon", x: 840, y: 440, angle: -75 }, { type: "turbo", x: 980, y: 560, angle: 15 }, { type: "lens", x: 340, y: 320 }],
  bonusSolution: [{ type: "lens", x: 420, y: 240 }, { type: "mirror", x: 100, y: 320, angle: -45 }, { type: "mirror", x: 760, y: 240, angle: 60 }, { type: "ramp", x: 260, y: 500, angle: 15 }, { type: "cannon", x: 840, y: 400, angle: -60 }, { type: "turbo", x: 980, y: 560, angle: 15 }, { type: "lens", x: 340, y: 320 }]
};
