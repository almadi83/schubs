export default {
  id: "level-223",
  name: "Versuch und Irrtum",
  room: "labor",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 460, y: 120 },
    { type: "button", x: 700, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 780, y: 460, angle: -30, off: true },
    { type: "ball", id: "kugel2", x: 1040, y: 242 },
    { type: "rope", a: { x: 1040, y: 100 }, b: { id: "kugel2", dy: -22 } },
    { type: "funnel", x: 1080, y: 320 },
    { type: "horn", id: "troete", x: 840, y: 220, flip: true },
    { type: "star", id: "stern", x: 200, y: 440 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 2 }, { type: "bumper", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 2 }, { type: "turbo", count: 1 }, { type: "pipe", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 900, y: 160 }, { type: "spring", x: 680, y: 480, angle: 30 }, { type: "bumper", x: 80, y: 540 }, { type: "spring", x: 1020, y: 540, angle: -15 }, { type: "ramp", x: 480, y: 340, angle: -45 }, { type: "mirror", x: 720, y: 160, angle: -60 }, { type: "ramp", x: 1140, y: 400, angle: -45 }, { type: "mirror", x: 860, y: 400, angle: -75 }],
  bonusSolution: [{ type: "lens", x: 900, y: 160 }, { type: "spring", x: 680, y: 480, angle: 30 }, { type: "bumper", x: 80, y: 540 }, { type: "spring", x: 1020, y: 540, angle: -15 }, { type: "ramp", x: 420, y: 280, angle: -30 }, { type: "mirror", x: 720, y: 160, angle: -60 }, { type: "ramp", x: 1140, y: 400, angle: -45 }, { type: "mirror", x: 860, y: 400, angle: -75 }]
};
