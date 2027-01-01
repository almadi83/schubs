export default {
  id: "level-66",
  name: "Fernbedienung",
  room: "bahnhof",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 400, y: 140 },
    { type: "button", x: 300, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 720, y: 220 },
    { type: "ball", id: "kugel2", x: 720, y: 200 },
    { type: "rubber", id: "kugel3", x: 1200, y: 160 },
    { type: "basket", id: "korb", x: 520, y: 600 },
    { type: "star", id: "stern", x: 580, y: 420 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "ramp", x: 200, y: 280, angle: -15 }, { type: "button", x: 1220, y: 600 }, { type: "bucketbelt", x: 740, y: 280 }, { type: "ramp", x: 400, y: 180, angle: -15 }],
  bonusSolution: [{ type: "ramp", x: 200, y: 280, angle: -15 }, { type: "button", x: 1220, y: 600 }, { type: "bucketbelt", x: 780, y: 340 }, { type: "ramp", x: 400, y: 180, angle: -15 }]
};
