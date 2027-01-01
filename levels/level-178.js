export default {
  id: "level-178",
  name: "Schwerelos",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Der Aufzug bringt die Kugel nach oben. Der Prellpilz stößt immer von seiner Mitte weg.",
  fixed: [
    { type: "metalball", id: "kugel", x: 280, y: 140 },
    { type: "spring", x: 300, y: 260, angle: -45 },
    { type: "shelf", x: 220, y: 540, w: 140 },
    { type: "hamster", id: "hamster", x: 220, y: 540 },
    { type: "star", id: "stern", x: 640, y: 360 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 2 }, { type: "pipe", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 380, y: 420 }, { type: "lift", x: 1100, y: 600 }, { type: "portal", x: 200, y: 180 }, { type: "bumper", x: 80, y: 440 }, { type: "spring", x: 1200, y: 440, angle: -30 }, { type: "spring", x: 900, y: 340, angle: -30 }],
  bonusSolution: [{ type: "portal", x: 380, y: 420 }, { type: "lift", x: 1100, y: 600 }, { type: "portal", x: 200, y: 180 }, { type: "bumper", x: 80, y: 440 }, { type: "spring", x: 1200, y: 440, angle: -30 }, { type: "spring", x: 860, y: 420, angle: -45 }]
};
