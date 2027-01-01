export default {
  id: "level-179",
  name: "Dunkler Planet",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "rubber", id: "kugel", x: 720, y: 100 },
    { type: "bumper", x: 340, y: 540 },
    { type: "horn", id: "troete", x: 900, y: 340 },
    { type: "shelf", x: 1060, y: 400, w: 100 },
    { type: "candle", id: "kerze", x: 1060, y: 400, lit: true },
    { type: "star", id: "stern", x: 940, y: 540 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 160, y: 420 }, { type: "portal", x: 520, y: 560 }, { type: "spring", x: 460, y: 480 }, { type: "portal", x: 960, y: 260 }, { type: "ramp", x: 720, y: 540, angle: -15 }],
  bonusSolution: [{ type: "lift", x: 160, y: 420 }, { type: "portal", x: 520, y: 560 }, { type: "spring", x: 460, y: 480 }, { type: "portal", x: 960, y: 260 }, { type: "ramp", x: 680, y: 520, angle: -15 }]
};
