export default {
  id: "level-192",
  name: "Raumsirene",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Aufzug bringt die Kugel nach oben. Der Prellpilz stößt immer von seiner Mitte weg.",
  fixed: [
    { type: "rubber", id: "kugel", x: 360, y: 140 },
    { type: "horn", id: "troete", x: 920, y: 420, flip: true },
    { type: "star", id: "stern", x: 60, y: 360 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 540, y: 260 }, { type: "portal", x: 1240, y: 520 }, { type: "turbo", x: 340, y: 320, angle: -30 }, { type: "bumper", x: 80, y: 560 }, { type: "lift", x: 820, y: 600 }],
  bonusSolution: [{ type: "portal", x: 540, y: 260 }, { type: "portal", x: 1240, y: 520 }, { type: "turbo", x: 340, y: 320, angle: -30 }, { type: "bumper", x: 160, y: 560 }, { type: "lift", x: 820, y: 600 }]
};
