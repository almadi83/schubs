export default {
  id: "level-110",
  name: "Richtfest",
  room: "baustelle",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Die Feder schießt in ihre Richtung. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "rubber", id: "kugel", x: 300, y: 140 },
    { type: "button", x: 520, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 560, y: 320 },
    { type: "rubber", id: "kugel2", x: 560, y: 300 },
    { type: "domino", x: 1000, y: 600 },
    { type: "domino", x: 1040, y: 600 },
    { type: "domino", x: 1080, y: 600 },
    { type: "button", x: 1160, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 720, y: 280 },
    { type: "ball", id: "kugel3", x: 720, y: 260 },
    { type: "shelf", x: 840, y: 500, w: 160 },
    { type: "basket", id: "korb", x: 840, y: 500 },
    { type: "star", id: "stern", x: 120, y: 400 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "turbo", x: 740, y: 380, angle: -30 }, { type: "ramp", x: 1080, y: 300, angle: 30 }, { type: "spring", x: 60, y: 560, angle: -30 }, { type: "ramp", x: 980, y: 360, angle: -30 }, { type: "conveyor", x: 240, y: 500, flip: true }],
  bonusSolution: [{ type: "turbo", x: 740, y: 380, angle: -30 }, { type: "ramp", x: 1080, y: 300, angle: 30 }, { type: "spring", x: 60, y: 560, angle: -30 }, { type: "ramp", x: 980, y: 360, angle: -30 }, { type: "conveyor", x: 220, y: 420, flip: true }]
};
