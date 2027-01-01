export default {
  id: "level-233",
  name: "Hofmusikanten",
  room: "schloss",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Brennpunkt der Lupe muss genau das Seil, die Kerze oder den Ballon treffen. Fang die Kugel mit dem Eimerband.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 100 },
    { type: "button", x: 700, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 780, y: 180 },
    { type: "ball", id: "kugel2", x: 780, y: 160 },
    { type: "cannon", x: 320, y: 360, angle: -135 },
    { type: "button", x: 1200, y: 600, opens: "lampe3" },
    { type: "sunlamp", id: "lampe3", x: 1060, y: 480, angle: -120, off: true },
    { type: "mirror", x: 900, y: 200, angle: -60 },
    { type: "ball", id: "kugel3", x: 1160, y: 282 },
    { type: "rope", a: { x: 1160, y: 140 }, b: { id: "kugel3", dy: -22 } },
    { type: "lift", x: 960, y: 600, flip: true },
    { type: "spring", x: 1180, y: 340, angle: -15 },
    { type: "horn", id: "troete", x: 700, y: 540, flip: true },
    { type: "star", id: "stern", x: 720, y: 340 }
  ],
  inventory: [{ type: "lens", count: 1 }, { type: "bucketbelt", count: 1 }, { type: "tipper", count: 2 }, { type: "bumper", count: 2 }, { type: "portal", count: 2 }, { type: "cannon", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 9,
  solution: [{ type: "lens", x: 1020, y: 200 }, { type: "bucketbelt", x: 380, y: 140, flip: true }, { type: "tipper", x: 480, y: 280 }, { type: "bumper", x: 820, y: 540 }, { type: "portal", x: 220, y: 340 }, { type: "portal", x: 600, y: 340 }, { type: "cannon", x: 660, y: 460, angle: -150 }, { type: "cannon", x: 80, y: 460, angle: -45 }, { type: "bumper", x: 1180, y: 480 }],
  bonusSolution: [{ type: "lens", x: 1020, y: 200 }, { type: "bucketbelt", x: 380, y: 140, flip: true }, { type: "tipper", x: 480, y: 280 }, { type: "bumper", x: 820, y: 540 }, { type: "portal", x: 220, y: 340 }, { type: "portal", x: 540, y: 400 }, { type: "cannon", x: 660, y: 460, angle: -150 }, { type: "cannon", x: 80, y: 460, angle: -45 }, { type: "bumper", x: 1180, y: 480 }]
};
