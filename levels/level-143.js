export default {
  id: "level-143",
  name: "Am Fließband",
  room: "fabrik",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Wo der Kipper steht, kippt der Eimer aus.",
  fixed: [
    { type: "metalball", id: "kugel", x: 720, y: 120 },
    { type: "bumper", x: 140, y: 520 },
    { type: "button", x: 660, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 880, y: 320 },
    { type: "ball", id: "kugel2", x: 880, y: 300 },
    { type: "basket", id: "korb", x: 960, y: 600 },
    { type: "star", id: "stern", x: 320, y: 420 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "turbo", x: 240, y: 560 }, { type: "bucketbelt", x: 940, y: 400 }, { type: "turbo", x: 580, y: 520, angle: 15, flip: true }, { type: "bumper", x: 760, y: 560 }, { type: "tipper", x: 860, y: 540 }],
  bonusSolution: [{ type: "turbo", x: 240, y: 560 }, { type: "bucketbelt", x: 940, y: 400 }, { type: "turbo", x: 520, y: 480, angle: 15, flip: true }, { type: "bumper", x: 760, y: 560 }, { type: "tipper", x: 860, y: 540 }]
};
