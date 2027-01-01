export default {
  id: "level-213",
  name: "Erfinderglück",
  room: "labor",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 520, y: 140 },
    { type: "button", x: 40, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 200, y: 300, off: true },
    { type: "metalball", id: "kugel2", x: 900, y: 240 },
    { type: "rope", a: { x: 900, y: 120 }, b: { id: "kugel2", dy: -20 } },
    { type: "horn", id: "troete", x: 680, y: 400, flip: true },
    { type: "star", id: "stern", x: 780, y: 500 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 2 }, { type: "bumper", count: 2 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 760, y: 180 }, { type: "funnel", x: 540, y: 400 }, { type: "bumper", x: 700, y: 560 }, { type: "mirror", x: 320, y: 300, angle: -30 }, { type: "bumper", x: 1080, y: 340 }, { type: "mirror", x: 380, y: 180, angle: -30 }, { type: "ramp", x: 920, y: 300, angle: 15 }],
  bonusSolution: [{ type: "lens", x: 760, y: 180 }, { type: "funnel", x: 540, y: 400 }, { type: "bumper", x: 700, y: 560 }, { type: "mirror", x: 320, y: 300, angle: -30 }, { type: "bumper", x: 1060, y: 280 }, { type: "mirror", x: 380, y: 180, angle: -30 }, { type: "ramp", x: 920, y: 300, angle: 15 }]
};
