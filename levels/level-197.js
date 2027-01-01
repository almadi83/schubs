export default {
  id: "level-197",
  name: "Milchstraße",
  room: "weltraum",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Der Schwung bleibt beim Türwechsel erhalten. Dreh die Feder passend.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 100 },
    { type: "button", x: 1180, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 660, y: 260 },
    { type: "metalball", id: "kugel2", x: 660, y: 240 },
    { type: "ramp", x: 300, y: 360, angle: -30 },
    { type: "basket", id: "korb", x: 200, y: 600 },
    { type: "star", id: "stern", x: 260, y: 160 }
  ],
  inventory: [{ type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 180, y: 400 }, { type: "turbo", x: 140, y: 220, angle: 15 }, { type: "portal", x: 400, y: 380 }, { type: "ramp", x: 320, y: 500, angle: 15 }, { type: "spring", x: 500, y: 500 }, { type: "ramp", x: 660, y: 360, angle: -30 }],
  bonusSolution: [{ type: "portal", x: 180, y: 400 }, { type: "turbo", x: 100, y: 180 }, { type: "portal", x: 400, y: 380 }, { type: "ramp", x: 320, y: 500, angle: 15 }, { type: "spring", x: 500, y: 500 }, { type: "ramp", x: 660, y: 360, angle: -30 }]
};
