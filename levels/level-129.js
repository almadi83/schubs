export default {
  id: "level-129",
  name: "Zwei Sprungtücher",
  room: "strand",
  task: "Puste die Kerze aus.",
  hint: "Setz die Rutsche unter die fallende Kugel. Triffst du den Pilz seitlich, geht es zur Seite.",
  fixed: [
    { type: "rubber", id: "kugel", x: 620, y: 100 },
    { type: "horn", id: "troete", x: 900, y: 480, flip: true },
    { type: "shelf", x: 800, y: 540, w: 100 },
    { type: "candle", id: "kerze", x: 800, y: 540, lit: true },
    { type: "star", id: "stern", x: 480, y: 440 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 100, y: 420 }, { type: "slide", x: 600, y: 200, flip: true }, { type: "turbo", x: 640, y: 520, angle: -30 }, { type: "trampoline", x: 1020, y: 600 }],
  bonusSolution: [{ type: "bumper", x: 60, y: 460 }, { type: "slide", x: 600, y: 200, flip: true }, { type: "turbo", x: 640, y: 520, angle: -30 }, { type: "trampoline", x: 1020, y: 600 }]
};
