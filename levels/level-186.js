export default {
  id: "level-186",
  name: "Hamster im Orbit",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Der Aufzug bringt die Kugel nach oben. Der Prellpilz stößt immer von seiner Mitte weg.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1000, y: 120 },
    { type: "shelf", x: 660, y: 480, w: 140 },
    { type: "hamster", id: "hamster", x: 660, y: 480 },
    { type: "star", id: "stern", x: 1220, y: 500 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 80, y: 560 }, { type: "bumper", x: 980, y: 540 }, { type: "portal", x: 640, y: 540 }, { type: "spring", x: 1020, y: 160, angle: -45 }, { type: "portal", x: 820, y: 280 }],
  bonusSolution: [{ type: "lift", x: 80, y: 560 }, { type: "bumper", x: 980, y: 540 }, { type: "portal", x: 640, y: 540 }, { type: "spring", x: 980, y: 220, angle: -30 }, { type: "portal", x: 820, y: 280 }]
};
