export default {
  id: "level-249",
  name: "Vorletzte Ehre",
  room: "schloss",
  task: "Puste die Kerze aus.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 120 },
    { type: "slide", x: 400, y: 260, flip: true },
    { type: "button", x: 460, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 800, y: 420, angle: -120, off: true },
    { type: "rubber", id: "kugel2", x: 240, y: 220 },
    { type: "rope", a: { x: 240, y: 100 }, b: { id: "kugel2", dy: -20 } },
    { type: "spring", x: 640, y: 540, angle: -30 },
    { type: "ramp", x: 920, y: 500, angle: 15 },
    { type: "horn", id: "troete", x: 1080, y: 120 },
    { type: "shelf", x: 1200, y: 180, w: 100 },
    { type: "candle", id: "kerze", x: 1200, y: 180, lit: true },
    { type: "star", id: "stern", x: 860, y: 120 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 1 }, { type: "lift", count: 3 }, { type: "bumper", count: 2 }, { type: "portal", count: 3 }, { type: "hammer", count: 1 }, { type: "funnel", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 10,
  solution: [{ type: "lens", x: 380, y: 160 }, { type: "lift", x: 1020, y: 380, flip: true }, { type: "portal", x: 620, y: 300 }, { type: "mirror", x: 640, y: 160, angle: 30 }, { type: "bumper", x: 920, y: 200 }, { type: "portal", x: 240, y: 520 }, { type: "lift", x: 140, y: 460, flip: true }, { type: "hammer", x: 1160, y: 500 }, { type: "lift", x: 1160, y: 440, flip: true }, { type: "bumper", x: 1160, y: 560 }],
  bonusSolution: [{ type: "lens", x: 380, y: 160 }, { type: "lift", x: 1020, y: 380, flip: true }, { type: "portal", x: 620, y: 300 }, { type: "mirror", x: 640, y: 160, angle: 30 }, { type: "bumper", x: 940, y: 220 }, { type: "portal", x: 240, y: 520 }, { type: "lift", x: 140, y: 460, flip: true }, { type: "hammer", x: 1160, y: 500 }, { type: "lift", x: 1160, y: 440, flip: true }, { type: "bumper", x: 1160, y: 560 }]
};
