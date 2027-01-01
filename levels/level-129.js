export default {
  id: "level-129",
  name: "Zwei Sprungtücher",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 940, y: 120 },
    { type: "horn", id: "troete", x: 240, y: 500 },
    { type: "shelf", x: 380, y: 560, w: 100 },
    { type: "candle", id: "kerze", x: 380, y: 560, lit: true },
    { type: "star", id: "stern", x: 340, y: 500 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 940, y: 480 }, { type: "trampoline", x: 120, y: 600 }, { type: "ramp", x: 100, y: 380, angle: -30 }, { type: "spring", x: 680, y: 400, angle: -45 }, { type: "funnel", x: 920, y: 200 }],
  bonusSolution: [{ type: "bumper", x: 940, y: 480 }, { type: "trampoline", x: 120, y: 600 }, { type: "ramp", x: 100, y: 420, angle: -15 }, { type: "spring", x: 680, y: 400, angle: -45 }, { type: "funnel", x: 920, y: 200 }]
};
