export default {
  id: "level-161",
  name: "Kugelmaschine",
  room: "fabrik",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "metalball", id: "kugel", x: 540, y: 100 },
    { type: "bucketbelt", x: 320, y: 320 },
    { type: "ball", id: "kugel2", x: 860, y: 220 },
    { type: "ramp", x: 240, y: 540, angle: -15 },
    { type: "basket", id: "korb", x: 400, y: 600 },
    { type: "star", id: "stern", x: 940, y: 540 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "slide", count: 2 }, { type: "bumper", count: 1 }, { type: "cannon", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "cannon", x: 680, y: 400, angle: -135 }, { type: "bumper", x: 760, y: 300 }, { type: "conveyor", x: 180, y: 280 }, { type: "slide", x: 580, y: 200 }, { type: "slide", x: 140, y: 460 }, { type: "button", x: 840, y: 480 }],
  bonusSolution: [{ type: "cannon", x: 680, y: 400, angle: -135 }, { type: "bumper", x: 760, y: 300 }, { type: "conveyor", x: 180, y: 280 }, { type: "slide", x: 580, y: 200 }, { type: "slide", x: 140, y: 460 }, { type: "button", x: 820, y: 460 }]
};
