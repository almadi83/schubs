export default {
  id: "level-207",
  name: "Heiße Spur",
  room: "labor",
  task: "Puste die Kerze aus.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "metalball", id: "kugel", x: 240, y: 100 },
    { type: "button", x: 880, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 460, y: 520, angle: -150, off: true },
    { type: "ball", id: "kugel2", x: 800, y: 222 },
    { type: "rope", a: { x: 800, y: 100 }, b: { id: "kugel2", dy: -22 } },
    { type: "button", x: 1220, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 1200, y: 320, angle: -90, off: true },
    { type: "rubber", id: "kugel3", x: 960, y: 300 },
    { type: "rope", a: { x: 960, y: 140 }, b: { id: "kugel3", dy: -20 } },
    { type: "horn", id: "troete", x: 960, y: 260 },
    { type: "shelf", x: 1080, y: 320, w: 100 },
    { type: "candle", id: "kerze", x: 1080, y: 320, lit: true },
    { type: "star", id: "stern", x: 1160, y: 380 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 680, y: 240, angle: -30 }, { type: "mirror", x: 1200, y: 200, angle: 45 }, { type: "spring", x: 960, y: 580 }, { type: "conveyor", x: 320, y: 160 }, { type: "mirror", x: 320, y: 440, angle: -90 }, { type: "slide", x: 840, y: 380 }, { type: "lens", x: 1100, y: 200 }],
  bonusSolution: [{ type: "lens", x: 680, y: 240, angle: -30 }, { type: "mirror", x: 1200, y: 200, angle: 45 }, { type: "spring", x: 980, y: 560 }, { type: "conveyor", x: 320, y: 160 }, { type: "mirror", x: 320, y: 440, angle: -90 }, { type: "slide", x: 840, y: 380 }, { type: "lens", x: 1100, y: 200 }]
};
