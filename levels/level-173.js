export default {
  id: "level-173",
  name: "Sternentor",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Der Schwung bleibt beim Türwechsel erhalten. Such zuerst die Stelle für die Rampe.",
  fixed: [
    { type: "ball", id: "kugel", x: 1080, y: 100 },
    { type: "turbo", x: 960, y: 320, angle: -30, flip: true },
    { type: "basket", id: "korb", x: 300, y: 600 },
    { type: "star", id: "stern", x: 260, y: 320 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 660, y: 320 }, { type: "portal", x: 280, y: 200 }, { type: "ramp", x: 820, y: 360, angle: 15 }, { type: "ramp", x: 140, y: 360, angle: 45 }, { type: "ramp", x: 1080, y: 220, angle: -30 }],
  bonusSolution: [{ type: "portal", x: 660, y: 320 }, { type: "portal", x: 280, y: 200 }, { type: "ramp", x: 820, y: 360, angle: 15 }, { type: "ramp", x: 220, y: 320, angle: 60 }, { type: "ramp", x: 1080, y: 220, angle: -30 }]
};
