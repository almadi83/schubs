export default {
  id: "level-91",
  name: "Kran gesucht",
  room: "baustelle",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Lass die Kugel in den Aufzug rollen. Dreh die Feder passend.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1140, y: 120 },
    { type: "spring", x: 240, y: 500, angle: 45 },
    { type: "basket", id: "korb", x: 1000, y: 600 },
    { type: "star", id: "stern", x: 680, y: 220 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "lift", x: 860, y: 600 }, { type: "turbo", x: 1180, y: 160, flip: true }, { type: "spring", x: 660, y: 560 }],
  bonusSolution: [{ type: "lift", x: 860, y: 600 }, { type: "turbo", x: 1180, y: 160, flip: true }, { type: "spring", x: 680, y: 500, angle: 15 }]
};
