export default {
  id: "level-170",
  name: "Die große Maschine",
  room: "fabrik",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 500, y: 140 },
    { type: "ramp", x: 740, y: 460, angle: 15 },
    { type: "ramp", x: 1180, y: 380, angle: -30 },
    { type: "ramp", x: 1080, y: 460, angle: -30 },
    { type: "horn", id: "troete", x: 900, y: 560, flip: true },
    { type: "star", id: "stern", x: 980, y: 340 }
  ],
  inventory: [{ type: "bumper", count: 3 }, { type: "cannon", count: 1 }, { type: "conveyor", count: 2 }, { type: "pipe", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 880, y: 460, angle: -105 }, { type: "bumper", x: 360, y: 420 }, { type: "conveyor", x: 340, y: 520 }, { type: "conveyor", x: 720, y: 220 }, { type: "bumper", x: 780, y: 320 }, { type: "bumper", x: 540, y: 560 }],
  bonusSolution: [{ type: "cannon", x: 880, y: 460, angle: -105 }, { type: "bumper", x: 360, y: 420 }, { type: "conveyor", x: 340, y: 520 }, { type: "conveyor", x: 720, y: 220 }, { type: "bumper", x: 760, y: 340 }, { type: "bumper", x: 540, y: 560 }]
};
