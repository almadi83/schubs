export default {
  id: "level-200",
  name: "Das allergrößte Finale",
  room: "weltraum",
  task: "Bring die Tröte zum Tröten.",
  hint: "Der Aufzug bringt die Kugel nach oben. Der Prellpilz stößt immer von seiner Mitte weg.",
  fixed: [
    { type: "rubber", id: "kugel", x: 220, y: 140 },
    { type: "slide", x: 380, y: 460 },
    { type: "horn", id: "troete", x: 880, y: 320, flip: true },
    { type: "star", id: "stern", x: 60, y: 520 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "honk", target: "troete" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 1020, y: 600 }, { type: "ramp", x: 160, y: 260, angle: 15 }, { type: "spring", x: 120, y: 200, angle: 45 }, { type: "bumper", x: 1120, y: 440 }, { type: "portal", x: 340, y: 200 }, { type: "portal", x: 560, y: 500 }],
  bonusSolution: [{ type: "lift", x: 1020, y: 600 }, { type: "ramp", x: 160, y: 260, angle: 15 }, { type: "spring", x: 120, y: 200, angle: 45 }, { type: "bumper", x: 1100, y: 440 }, { type: "portal", x: 340, y: 200 }, { type: "portal", x: 560, y: 500 }]
};
