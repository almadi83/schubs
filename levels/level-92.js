export default {
  id: "level-92",
  name: "Funkenflug",
  room: "baustelle",
  task: "Puste die Kerze aus.",
  hint: "Die Feder schießt in ihre Richtung. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 680, y: 120 },
    { type: "ramp", x: 140, y: 280, angle: -15 },
    { type: "button", x: 320, y: 420, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 720, y: 260 },
    { type: "ball", id: "kugel2", x: 720, y: 240 },
    { type: "horn", id: "troete", x: 860, y: 400 },
    { type: "shelf", x: 1020, y: 460, w: 100 },
    { type: "candle", id: "kerze", x: 1020, y: 460, lit: true },
    { type: "star", id: "stern", x: 280, y: 160 }
  ],
  inventory: [{ type: "spring", count: 2 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "spring", x: 700, y: 540, angle: 30 }, { type: "spring", x: 220, y: 440 }, { type: "ramp", x: 420, y: 320, angle: -15 }, { type: "conveyor", x: 640, y: 160, flip: true }],
  bonusSolution: [{ type: "spring", x: 700, y: 540, angle: 30 }, { type: "spring", x: 220, y: 420 }, { type: "ramp", x: 420, y: 320, angle: -15 }, { type: "conveyor", x: 640, y: 160, flip: true }]
};
