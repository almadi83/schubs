export default {
  id: "level-168",
  name: "Druckausgleich",
  room: "fabrik",
  task: "Bring den Gummiball in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 900, y: 120 },
    { type: "ball", id: "kugel2", x: 1200, y: 260 },
    { type: "basket", id: "korb", x: 440, y: 600 },
    { type: "star", id: "stern", x: 460, y: 360 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 900, y: 480, angle: -120 }, { type: "bucketbelt", x: 440, y: 220, flip: true }, { type: "button", x: 1180, y: 600 }, { type: "conveyor", x: 740, y: 540, flip: true }, { type: "bumper", x: 740, y: 460 }],
  bonusSolution: [{ type: "cannon", x: 940, y: 460, angle: -105 }, { type: "bucketbelt", x: 440, y: 220, flip: true }, { type: "button", x: 1180, y: 600 }, { type: "conveyor", x: 740, y: 540, flip: true }, { type: "bumper", x: 740, y: 460 }]
};
