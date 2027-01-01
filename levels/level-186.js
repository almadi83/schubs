export default {
  id: "level-186",
  name: "Hamster im Orbit",
  room: "weltraum",
  task: "Wecke den Hamster.",
  hint: "Der Aufzug bringt die Kugel nach oben. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 960, y: 140 },
    { type: "hamster", id: "hamster", x: 820, y: 600 },
    { type: "star", id: "stern", x: 720, y: 540 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 320, y: 600, flip: true }, { type: "turbo", x: 960, y: 380, angle: 30, flip: true }, { type: "portal", x: 200, y: 440 }, { type: "ramp", x: 720, y: 320, angle: 30 }, { type: "portal", x: 740, y: 240 }, { type: "bumper", x: 1200, y: 560 }],
  bonusSolution: [{ type: "lift", x: 320, y: 600, flip: true }, { type: "turbo", x: 1020, y: 440, angle: 15, flip: true }, { type: "portal", x: 200, y: 440 }, { type: "ramp", x: 720, y: 320, angle: 30 }, { type: "portal", x: 740, y: 240 }, { type: "bumper", x: 1200, y: 560 }]
};
