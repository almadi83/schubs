export default {
  id: "level-173",
  name: "Sternentor",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "ball", id: "kugel", x: 1000, y: 140 },
    { type: "portal", x: 880, y: 140 },
    { type: "basket", id: "korb", x: 440, y: 600 },
    { type: "star", id: "stern", x: 500, y: 280 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 1 }, { type: "spring", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "trampoline", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 620, y: 320 }, { type: "ramp", x: 280, y: 420, angle: 30 }, { type: "spring", x: 620, y: 540, angle: -30 }, { type: "spring", x: 1020, y: 180, angle: -15 }, { type: "turbo", x: 900, y: 200 }, { type: "bumper", x: 200, y: 320 }],
  bonusSolution: [{ type: "portal", x: 620, y: 320 }, { type: "ramp", x: 280, y: 420, angle: 30 }, { type: "spring", x: 560, y: 520, angle: -15 }, { type: "spring", x: 1020, y: 180, angle: -15 }, { type: "turbo", x: 900, y: 200 }, { type: "bumper", x: 200, y: 320 }]
};
