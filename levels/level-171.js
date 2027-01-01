export default {
  id: "level-171",
  name: "Erster Kontakt",
  room: "weltraum",
  task: "Puste die Kerze aus.",
  hint: "Lass die Kugel in den Aufzug rollen. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "metalball", id: "kugel", x: 340, y: 120 },
    { type: "horn", id: "troete", x: 1160, y: 240, flip: true },
    { type: "shelf", x: 1000, y: 300, w: 100 },
    { type: "candle", id: "kerze", x: 1000, y: 300, lit: true },
    { type: "star", id: "stern", x: 780, y: 240 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 180, y: 560 }, { type: "ramp", x: 340, y: 500, angle: -15 }, { type: "spring", x: 1120, y: 480 }, { type: "bumper", x: 400, y: 560 }, { type: "lift", x: 1000, y: 600 }, { type: "portal", x: 900, y: 180 }],
  bonusSolution: [{ type: "portal", x: 180, y: 560 }, { type: "ramp", x: 340, y: 500, angle: -15 }, { type: "spring", x: 1120, y: 480 }, { type: "bumper", x: 400, y: 560 }, { type: "lift", x: 1000, y: 600 }, { type: "portal", x: 840, y: 140 }]
};
