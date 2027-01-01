export default {
  id: "level-172",
  name: "Umlaufbahn",
  room: "weltraum",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Der Aufzug bringt die Kugel nach oben. Was in die eine Tür rollt, kommt aus der anderen.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 120 },
    { type: "turbo", x: 1100, y: 460, angle: 15, flip: true },
    { type: "shelf", x: 460, y: 480, w: 160 },
    { type: "basket", id: "korb", x: 460, y: 480 },
    { type: "star", id: "stern", x: 680, y: 520 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 980, y: 600 }, { type: "ramp", x: 380, y: 180, angle: -45 }, { type: "turbo", x: 200, y: 400, angle: -30 }, { type: "portal", x: 720, y: 240 }, { type: "portal", x: 840, y: 420 }],
  bonusSolution: [{ type: "lift", x: 980, y: 600 }, { type: "ramp", x: 400, y: 200, angle: -45 }, { type: "turbo", x: 200, y: 400, angle: -30 }, { type: "portal", x: 720, y: 240 }, { type: "portal", x: 840, y: 420 }]
};
