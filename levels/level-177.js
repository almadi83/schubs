export default {
  id: "level-177",
  name: "Astronautenkost",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 280, y: 140 },
    { type: "button", x: 40, y: 340, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 720, y: 320 },
    { type: "rubber", id: "kugel2", x: 720, y: 300 },
    { type: "horn", id: "troete", x: 900, y: 500, flip: true },
    { type: "shelf", x: 760, y: 560, w: 100 },
    { type: "candle", id: "kerze", x: 760, y: 560, lit: true },
    { type: "star", id: "stern", x: 140, y: 280 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "spring", count: 2 }, { type: "ramp", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 80, y: 540, angle: -105 }, { type: "bumper", x: 320, y: 540 }, { type: "spring", x: 720, y: 360 }, { type: "ramp", x: 740, y: 200, angle: 30 }, { type: "spring", x: 480, y: 560 }, { type: "ramp", x: 480, y: 240, angle: -45 }],
  bonusSolution: [{ type: "cannon", x: 80, y: 540, angle: -105 }, { type: "bumper", x: 300, y: 460 }, { type: "spring", x: 720, y: 360 }, { type: "ramp", x: 740, y: 200, angle: 30 }, { type: "spring", x: 480, y: 560 }, { type: "ramp", x: 480, y: 240, angle: -45 }]
};
