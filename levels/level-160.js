export default {
  id: "level-160",
  name: "Versandabteilung",
  room: "fabrik",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 620, y: 100 },
    { type: "ball", id: "kugel2", x: 1000, y: 120 },
    { type: "conveyor", x: 300, y: 320 },
    { type: "button", x: 820, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 320, y: 200 },
    { type: "metalball", id: "kugel3", x: 320, y: 180 },
    { type: "basket", id: "korb", x: 360, y: 600 },
    { type: "star", id: "stern", x: 860, y: 520 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 2 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 1 }, { type: "spring", count: 1 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "button", x: 1000, y: 600 }, { type: "ramp", x: 600, y: 320, angle: -45 }, { type: "bumper", x: 440, y: 400 }, { type: "bucketbelt", x: 580, y: 140 }, { type: "bumper", x: 280, y: 280 }, { type: "conveyor", x: 540, y: 520, flip: true }],
  bonusSolution: [{ type: "button", x: 1000, y: 600 }, { type: "ramp", x: 580, y: 380, angle: -45 }, { type: "bumper", x: 440, y: 400 }, { type: "bucketbelt", x: 580, y: 140 }, { type: "bumper", x: 280, y: 280 }, { type: "conveyor", x: 540, y: 520, flip: true }]
};
