export default {
  id: "level-150",
  name: "Endmontage",
  room: "fabrik",
  task: "Läute die Glocke.",
  hint: "Der Kipper leert den Eimer unter dem Band. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 1100, y: 100 },
    { type: "button", x: 1000, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 280, y: 220 },
    { type: "ball", id: "kugel2", x: 280, y: 200 },
    { type: "bucketbelt", x: 280, y: 300, flip: true },
    { type: "bell", id: "glocke", x: 200, y: 520 },
    { type: "star", id: "stern", x: 960, y: 300 }
  ],
  inventory: [{ type: "tipper", count: 1 }, { type: "bumper", count: 3 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "bumper", x: 1180, y: 560 }, { type: "bumper", x: 740, y: 440 }, { type: "bumper", x: 660, y: 560 }, { type: "turbo", x: 1060, y: 540, angle: 30, flip: true }, { type: "tipper", x: 260, y: 440 }, { type: "ramp", x: 340, y: 500, angle: -15 }],
  bonusSolution: [{ type: "bumper", x: 1180, y: 560 }, { type: "bumper", x: 760, y: 460 }, { type: "bumper", x: 660, y: 560 }, { type: "turbo", x: 1060, y: 540, angle: 30, flip: true }, { type: "tipper", x: 260, y: 440 }, { type: "ramp", x: 340, y: 500, angle: -15 }]
};
