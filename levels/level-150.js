export default {
  id: "level-150",
  name: "Endmontage",
  room: "fabrik",
  task: "Puste die Kerze aus.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 120 },
    { type: "button", x: 280, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1140, y: 240 },
    { type: "ball", id: "kugel2", x: 1140, y: 220 },
    { type: "horn", id: "troete", x: 820, y: 460, flip: true },
    { type: "shelf", x: 660, y: 520, w: 100 },
    { type: "candle", id: "kerze", x: 660, y: 520, lit: true },
    { type: "star", id: "stern", x: 740, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "slide", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "tipper", x: 1060, y: 480 }, { type: "bucketbelt", x: 1060, y: 340 }, { type: "conveyor", x: 220, y: 400 }, { type: "turbo", x: 960, y: 520, angle: 15, flip: true }, { type: "slide", x: 380, y: 300, flip: true }],
  bonusSolution: [{ type: "tipper", x: 1060, y: 480 }, { type: "bucketbelt", x: 1060, y: 340 }, { type: "conveyor", x: 220, y: 400 }, { type: "turbo", x: 900, y: 560, angle: 15, flip: true }, { type: "slide", x: 380, y: 300, flip: true }]
};
