export default {
  id: "level-179",
  name: "Dunkler Planet",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "rubber", id: "kugel", x: 920, y: 120 },
    { type: "slide", x: 680, y: 320, flip: true },
    { type: "horn", id: "troete", x: 240, y: 480, flip: true },
    { type: "shelf", x: 100, y: 540, w: 100 },
    { type: "candle", id: "kerze", x: 100, y: 540, lit: true },
    { type: "star", id: "stern", x: 600, y: 120 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "funnel", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 760, y: 600, flip: true }, { type: "ramp", x: 1060, y: 540, angle: -15 }, { type: "ramp", x: 1200, y: 380, angle: -45 }, { type: "portal", x: 740, y: 200 }, { type: "turbo", x: 900, y: 440, angle: -15 }, { type: "portal", x: 520, y: 500 }],
  bonusSolution: [{ type: "lift", x: 760, y: 600, flip: true }, { type: "ramp", x: 1060, y: 540, angle: -15 }, { type: "ramp", x: 1200, y: 380, angle: -45 }, { type: "portal", x: 740, y: 200 }, { type: "turbo", x: 900, y: 440, angle: -15 }, { type: "portal", x: 460, y: 540 }]
};
