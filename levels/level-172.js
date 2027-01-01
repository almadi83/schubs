export default {
  id: "level-172",
  name: "Umlaufbahn",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Der Aufzug bringt die Kugel nach oben. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "ball", id: "kugel", x: 480, y: 120 },
    { type: "ramp", x: 900, y: 460, angle: -15 },
    { type: "basket", id: "korb", x: 720, y: 600 },
    { type: "star", id: "stern", x: 380, y: 460 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 3 }, { type: "pipe", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 260, y: 600, flip: true }, { type: "spring", x: 1120, y: 460 }, { type: "spring", x: 460, y: 440, angle: 45 }, { type: "spring", x: 1240, y: 280, angle: -45 }, { type: "portal", x: 160, y: 420 }, { type: "portal", x: 940, y: 320 }],
  bonusSolution: [{ type: "lift", x: 260, y: 600, flip: true }, { type: "spring", x: 1120, y: 460 }, { type: "spring", x: 520, y: 360, angle: 45 }, { type: "spring", x: 1240, y: 280, angle: -45 }, { type: "portal", x: 160, y: 420 }, { type: "portal", x: 940, y: 320 }]
};
