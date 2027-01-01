export default {
  id: "level-221",
  name: "Achtmal nachgedacht",
  room: "labor",
  task: "Läute die Glocke.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 280, y: 140 },
    { type: "button", x: 1180, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 560, y: 460, angle: -120, off: true },
    { type: "metalball", id: "kugel2", x: 840, y: 220 },
    { type: "rope", a: { x: 840, y: 100 }, b: { id: "kugel2", dy: -20 } },
    { type: "ramp", x: 400, y: 560, angle: -15 },
    { type: "bell", id: "glocke", x: 60, y: 560 },
    { type: "star", id: "stern", x: 320, y: 420 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 1 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "slide", count: 2 }, { type: "spring", count: 3 }, { type: "bumper", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 8,
  solution: [{ type: "lens", x: 700, y: 160 }, { type: "mirror", x: 400, y: 160, angle: -60 }, { type: "tipper", x: 1080, y: 220 }, { type: "slide", x: 980, y: 300, flip: true }, { type: "spring", x: 260, y: 340, angle: 45 }, { type: "bucketbelt", x: 1060, y: 80 }, { type: "spring", x: 820, y: 280, angle: 15 }, { type: "spring", x: 780, y: 480, angle: -45 }],
  bonusSolution: [{ type: "lens", x: 700, y: 160 }, { type: "mirror", x: 400, y: 160, angle: -60 }, { type: "tipper", x: 1080, y: 220 }, { type: "slide", x: 980, y: 300, flip: true }, { type: "spring", x: 260, y: 340, angle: 45 }, { type: "bucketbelt", x: 1060, y: 80 }, { type: "spring", x: 820, y: 280, angle: 15 }, { type: "spring", x: 800, y: 420, angle: -60 }]
};
