export default {
  id: "level-217",
  name: "Testreihe",
  room: "labor",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1120, y: 120 },
    { type: "button", x: 920, y: 520, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 200, y: 420, angle: -120, off: true },
    { type: "metalball", id: "kugel2", x: 620, y: 280 },
    { type: "rope", a: { x: 620, y: 140 }, b: { id: "kugel2", dy: -20 } },
    { type: "bumper", x: 380, y: 540 },
    { type: "button", x: 720, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 1020, y: 400, angle: -60, off: true },
    { type: "ball", id: "kugel3", x: 840, y: 242 },
    { type: "rope", a: { x: 840, y: 120 }, b: { id: "kugel3", dy: -22 } },
    { type: "horn", id: "troete", x: 460, y: 520, flip: true },
    { type: "star", id: "stern", x: 840, y: 540 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "slide", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 2 }, { type: "spring", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 960, y: 260, angle: 30 }, { type: "mirror", x: 1060, y: 320, angle: 75 }, { type: "conveyor", x: 680, y: 340 }, { type: "ramp", x: 1140, y: 220, angle: -30 }, { type: "lens", x: 480, y: 200 }, { type: "ramp", x: 660, y: 540, angle: 15 }, { type: "mirror", x: 80, y: 200, angle: -60 }, { type: "slide", x: 820, y: 460, flip: true }],
  bonusSolution: [{ type: "lens", x: 960, y: 260, angle: 30 }, { type: "mirror", x: 1060, y: 320, angle: 75 }, { type: "conveyor", x: 680, y: 340 }, { type: "ramp", x: 1140, y: 220, angle: -30 }, { type: "lens", x: 480, y: 200 }, { type: "ramp", x: 660, y: 540, angle: 15 }, { type: "mirror", x: 80, y: 200, angle: -60 }, { type: "slide", x: 820, y: 440, flip: true }]
};
