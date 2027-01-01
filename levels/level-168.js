export default {
  id: "level-168",
  name: "Druckausgleich",
  room: "fabrik",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "ball", id: "kugel", x: 1180, y: 100 },
    { type: "metalball", id: "kugel2", x: 1040, y: 200 },
    { type: "ramp", x: 140, y: 420, angle: -30 },
    { type: "basket", id: "korb", x: 500, y: 600 },
    { type: "star", id: "stern", x: 1100, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 2 }, { type: "spring", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 1180, y: 340, angle: -135 }, { type: "bucketbelt", x: 620, y: 260, flip: true }, { type: "ramp", x: 860, y: 340, angle: -30 }, { type: "turbo", x: 660, y: 540, angle: 30, flip: true }, { type: "button", x: 1020, y: 480 }, { type: "ramp", x: 300, y: 440, angle: 15 }],
  bonusSolution: [{ type: "cannon", x: 1180, y: 340, angle: -135 }, { type: "bucketbelt", x: 620, y: 260, flip: true }, { type: "ramp", x: 860, y: 340, angle: -30 }, { type: "turbo", x: 660, y: 540, angle: 30, flip: true }, { type: "button", x: 1000, y: 520 }, { type: "ramp", x: 300, y: 440, angle: 15 }]
};
