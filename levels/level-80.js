export default {
  id: "level-80",
  name: "Endstation Korb",
  room: "bahnhof",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 100, y: 120 },
    { type: "bell", x: 260, y: 200 },
    { type: "bird", x: 220, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 800, y: 200 },
    { type: "ball", id: "kugel2", x: 800, y: 180 },
    { type: "metalball", id: "kugel3", x: 540, y: 120 },
    { type: "spring", x: 980, y: 440, angle: 45 },
    { type: "basket", id: "korb", x: 1140, y: 600 },
    { type: "star", id: "stern", x: 600, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "ramp", x: 100, y: 160, angle: 15 }, { type: "ramp", x: 1200, y: 380, angle: 45 }, { type: "bucketbelt", x: 780, y: 300, flip: true }, { type: "button", x: 540, y: 600 }],
  bonusSolution: [{ type: "ramp", x: 100, y: 160, angle: 15 }, { type: "ramp", x: 1200, y: 380, angle: 45 }, { type: "bucketbelt", x: 780, y: 300, flip: true }, { type: "button", x: 500, y: 520 }]
};
