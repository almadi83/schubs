export default {
  id: "level-211",
  name: "Formel Kugel",
  room: "labor",
  task: "Läute die Glocke.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Der Spiegel lenkt den Lichtstrahl um.",
  fixed: [
    { type: "ball", id: "kugel", x: 420, y: 120 },
    { type: "button", x: 120, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 280, y: 480, angle: -90, off: true },
    { type: "rubber", id: "kugel2", x: 800, y: 280 },
    { type: "rope", a: { x: 800, y: 120 }, b: { id: "kugel2", dy: -20 } },
    { type: "bucketbelt", x: 1080, y: 100, flip: true },
    { type: "bell", id: "glocke", x: 1000, y: 500 },
    { type: "star", id: "stern", x: 800, y: 120 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "mirror", count: 2 }, { type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 7,
  solution: [{ type: "lens", x: 660, y: 180 }, { type: "tipper", x: 1000, y: 240 }, { type: "conveyor", x: 700, y: 480, flip: true }, { type: "mirror", x: 280, y: 180, angle: -45 }, { type: "spring", x: 780, y: 380, angle: 15 }, { type: "conveyor", x: 1160, y: 500, flip: true }, { type: "bumper", x: 400, y: 380 }],
  bonusSolution: [{ type: "lens", x: 660, y: 180 }, { type: "tipper", x: 1000, y: 240 }, { type: "conveyor", x: 700, y: 480, flip: true }, { type: "mirror", x: 280, y: 180, angle: -45 }, { type: "spring", x: 760, y: 340 }, { type: "conveyor", x: 1160, y: 500, flip: true }, { type: "bumper", x: 400, y: 380 }]
};
