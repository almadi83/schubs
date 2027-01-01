export default {
  id: "level-133",
  name: "Glocke unter Deck",
  room: "strand",
  task: "Läute beide Glocken.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1160, y: 120 },
    { type: "bell", x: 940, y: 420, id: "glocke2" },
    { type: "bird", x: 940, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 860, y: 260 },
    { type: "metalball", id: "kugel2", x: 860, y: 240 },
    { type: "spring", x: 880, y: 320, angle: -30 },
    { type: "bell", id: "glocke", x: 820, y: 560 },
    { type: "star", id: "stern", x: 500, y: 400 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 3 }],
  goal: { type: "ring", targets: ["glocke2", "glocke"] },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "ramp", x: 1060, y: 340, angle: -45 }, { type: "ramp", x: 440, y: 220, angle: 15 }, { type: "spring", x: 160, y: 320, angle: 30 }, { type: "trampoline", x: 300, y: 600 }, { type: "ramp", x: 1180, y: 140, angle: -45 }],
  bonusSolution: [{ type: "ramp", x: 1060, y: 340, angle: -45 }, { type: "ramp", x: 440, y: 220, angle: 15 }, { type: "spring", x: 140, y: 400, angle: 30 }, { type: "trampoline", x: 300, y: 600 }, { type: "ramp", x: 1180, y: 140, angle: -45 }]
};
