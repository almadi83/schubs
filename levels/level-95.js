export default {
  id: "level-95",
  name: "Oben einsteigen",
  room: "baustelle",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 200, y: 140 },
    { type: "slide", x: 960, y: 320 },
    { type: "shelf", x: 1140, y: 480, w: 160 },
    { type: "basket", id: "korb", x: 1140, y: 480 },
    { type: "star", id: "stern", x: 340, y: 400 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "board", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "lift", x: 540, y: 600 }, { type: "ramp", x: 240, y: 180, angle: 15 }, { type: "spring", x: 840, y: 480 }, { type: "board", x: 700, y: 440 }],
  bonusSolution: [{ type: "lift", x: 540, y: 600 }, { type: "ramp", x: 160, y: 200, angle: 30 }, { type: "spring", x: 840, y: 480 }, { type: "board", x: 700, y: 440 }]
};
