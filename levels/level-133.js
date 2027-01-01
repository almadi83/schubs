export default {
  id: "level-133",
  name: "Glocke unter Deck",
  room: "strand",
  task: "Läute beide Glocken.",
  hint: "Setz die Rutsche unter die fallende Kugel. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 900, y: 100 },
    { type: "bell", x: 900, y: 160, id: "glocke2" },
    { type: "bird", x: 980, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 580, y: 160 },
    { type: "ball", id: "kugel2", x: 580, y: 140 },
    { type: "trampoline", x: 240, y: 600 },
    { type: "bell", id: "glocke", x: 120, y: 540 },
    { type: "star", id: "stern", x: 1140, y: 520 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "funnel", count: 1 }],
  goal: { type: "ring", targets: ["glocke2", "glocke"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 820, y: 280, flip: true }, { type: "turbo", x: 680, y: 560, angle: 15, flip: true }, { type: "spring", x: 560, y: 280, angle: 45 }, { type: "funnel", x: 680, y: 420 }],
  bonusSolution: [{ type: "slide", x: 820, y: 280, flip: true }, { type: "turbo", x: 680, y: 560, angle: 15, flip: true }, { type: "spring", x: 520, y: 240, angle: 30 }, { type: "funnel", x: 680, y: 420 }]
};
