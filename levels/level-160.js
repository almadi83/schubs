export default {
  id: "level-160",
  name: "Versandabteilung",
  room: "fabrik",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1000, y: 120 },
    { type: "ramp", x: 860, y: 280, angle: -30 },
    { type: "ball", id: "kugel2", x: 1040, y: 240 },
    { type: "button", x: 920, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 580, y: 160 },
    { type: "ball", id: "kugel3", x: 580, y: 140 },
    { type: "basket", id: "korb", x: 300, y: 600 },
    { type: "star", id: "stern", x: 1100, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "button", x: 1040, y: 480 }, { type: "bumper", x: 1180, y: 280 }, { type: "ramp", x: 560, y: 260, angle: -30 }, { type: "ramp", x: 980, y: 160, angle: 15 }, { type: "bucketbelt", x: 600, y: 440, flip: true }],
  bonusSolution: [{ type: "button", x: 1000, y: 480 }, { type: "bumper", x: 1180, y: 280 }, { type: "ramp", x: 560, y: 260, angle: -30 }, { type: "ramp", x: 980, y: 160, angle: 15 }, { type: "bucketbelt", x: 600, y: 440, flip: true }]
};
