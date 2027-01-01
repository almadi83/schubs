export default {
  id: "level-161",
  name: "Kugelmaschine",
  room: "fabrik",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 380, y: 140 },
    { type: "conveyor", x: 400, y: 280 },
    { type: "ball", id: "kugel2", x: 540, y: 140 },
    { type: "basket", id: "korb", x: 480, y: 600 },
    { type: "star", id: "stern", x: 420, y: 340 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "cannon", x: 600, y: 400, angle: -60 }, { type: "turbo", x: 760, y: 320, flip: true }, { type: "button", x: 540, y: 480 }, { type: "bumper", x: 320, y: 480 }, { type: "bucketbelt", x: 940, y: 160 }],
  bonusSolution: [{ type: "cannon", x: 600, y: 400, angle: -60 }, { type: "turbo", x: 760, y: 320, flip: true }, { type: "button", x: 540, y: 480 }, { type: "bumper", x: 380, y: 500 }, { type: "bucketbelt", x: 940, y: 160 }]
};
