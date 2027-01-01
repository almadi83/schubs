export default {
  id: "level-72",
  name: "Anschlusszug",
  room: "bahnhof",
  task: "Bring die Metallkugel aus der Kiste in den Korb.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 280, y: 140 },
    { type: "button", x: 260, y: 220, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 480, y: 260 },
    { type: "metalball", id: "kugel2", x: 480, y: 240 },
    { type: "ball", id: "kugel3", x: 1120, y: 240 },
    { type: "basket", id: "korb", x: 1120, y: 600 },
    { type: "star", id: "stern", x: 1200, y: 440 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "button", x: 1120, y: 400 }, { type: "turbo", x: 600, y: 520, angle: -30 }, { type: "bucketbelt", x: 360, y: 400, flip: true }, { type: "ramp", x: 520, y: 300, angle: -45 }],
  bonusSolution: [{ type: "button", x: 1080, y: 360 }, { type: "turbo", x: 600, y: 520, angle: -30 }, { type: "bucketbelt", x: 360, y: 400, flip: true }, { type: "ramp", x: 520, y: 300, angle: -45 }]
};
