export default {
  id: "level-243",
  name: "Schatzkammer",
  room: "schloss",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 1020, y: 120 },
    { type: "spring", x: 920, y: 540, angle: 45 },
    { type: "button", x: 1100, y: 200, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 460, y: 300 },
    { type: "ball", id: "kugel2", x: 460, y: 280 },
    { type: "portal", x: 460, y: 360 },
    { type: "portal", x: 360, y: 220 },
    { type: "button", x: 700, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 580, y: 140, angle: 60, off: true },
    { type: "mirror", x: 620, y: 220, angle: 30 },
    { type: "rubber", id: "kugel3", x: 840, y: 280 },
    { type: "rope", a: { x: 840, y: 160 }, b: { id: "kugel3", dy: -20 } },
    { type: "horn", id: "troete", x: 680, y: 120, flip: true },
    { type: "star", id: "stern", x: 60, y: 540 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "portal", count: 2 }, { type: "cannon", count: 4 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 10,
  solution: [{ type: "lens", x: 700, y: 220 }, { type: "portal", x: 580, y: 280 }, { type: "cannon", x: 920, y: 260, angle: -120 }, { type: "bucketbelt", x: 980, y: 380 }, { type: "cannon", x: 180, y: 340, angle: -150 }, { type: "tipper", x: 1020, y: 520 }, { type: "conveyor", x: 800, y: 320 }, { type: "cannon", x: 1220, y: 440, angle: -105 }, { type: "portal", x: 40, y: 260 }, { type: "cannon", x: 360, y: 500, angle: -135 }],
  bonusSolution: [{ type: "lens", x: 700, y: 220 }, { type: "portal", x: 520, y: 200 }, { type: "cannon", x: 920, y: 260, angle: -120 }, { type: "bucketbelt", x: 980, y: 380 }, { type: "cannon", x: 180, y: 340, angle: -150 }, { type: "tipper", x: 1020, y: 520 }, { type: "conveyor", x: 800, y: 320 }, { type: "cannon", x: 1220, y: 440, angle: -105 }, { type: "portal", x: 40, y: 260 }, { type: "cannon", x: 360, y: 500, angle: -135 }]
};
