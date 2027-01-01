export default {
  id: "level-184",
  name: "Notruf aus dem All",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Die Kanone schießt in Rohrrichtung.",
  fixed: [
    { type: "metalball", id: "kugel", x: 120, y: 100 },
    { type: "spring", x: 600, y: 440, angle: 45 },
    { type: "button", x: 820, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1100, y: 220 },
    { type: "rubber", id: "kugel2", x: 1100, y: 200 },
    { type: "horn", id: "troete", x: 760, y: 300, flip: true },
    { type: "star", id: "stern", x: 440, y: 400 }
  ],
  inventory: [{ type: "bumper", count: 2 }, { type: "cannon", count: 1 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 120, y: 440, angle: -60 }, { type: "bumper", x: 1220, y: 380 }, { type: "spring", x: 920, y: 560, angle: -15 }, { type: "ramp", x: 1080, y: 420, angle: 30 }, { type: "bumper", x: 1160, y: 560 }],
  bonusSolution: [{ type: "cannon", x: 160, y: 460, angle: -75 }, { type: "bumper", x: 1220, y: 380 }, { type: "spring", x: 920, y: 560, angle: -15 }, { type: "ramp", x: 1080, y: 420, angle: 30 }, { type: "bumper", x: 1160, y: 560 }]
};
