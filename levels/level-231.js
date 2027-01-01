export default {
  id: "level-231",
  name: "Zugbrücke",
  room: "schloss",
  task: "Läute die Glocke.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "rubber", id: "kugel", x: 300, y: 140 },
    { type: "button", x: 140, y: 600, opens: "lampe2" },
    { type: "sunlamp", id: "lampe2", x: 920, y: 480, off: true },
    { type: "ball", id: "kugel2", x: 860, y: 322 },
    { type: "rope", a: { x: 860, y: 200 }, b: { id: "kugel2", dy: -22 } },
    { type: "bell", id: "glocke", x: 1000, y: 520 },
    { type: "star", id: "stern", x: 1220, y: 400 }
  ],
  inventory: [{ type: "lens", count: 2 }, { type: "mirror", count: 2 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "bumper", count: 2 }, { type: "portal", count: 2 }, { type: "funnel", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 9,
  solution: [{ type: "lens", x: 1000, y: 260 }, { type: "mirror", x: 1080, y: 480, angle: -45 }, { type: "mirror", x: 1080, y: 260, angle: 45 }, { type: "tipper", x: 560, y: 480 }, { type: "portal", x: 940, y: 340 }, { type: "bumper", x: 340, y: 540 }, { type: "bumper", x: 880, y: 400 }, { type: "portal", x: 640, y: 520 }, { type: "bucketbelt", x: 600, y: 340, flip: true }],
  bonusSolution: [{ type: "lens", x: 1000, y: 260 }, { type: "mirror", x: 1080, y: 480, angle: -45 }, { type: "mirror", x: 1080, y: 260, angle: 45 }, { type: "tipper", x: 560, y: 480 }, { type: "portal", x: 940, y: 340 }, { type: "bumper", x: 340, y: 540 }, { type: "bumper", x: 880, y: 400 }, { type: "portal", x: 660, y: 560 }, { type: "bucketbelt", x: 600, y: 340, flip: true }]
};
