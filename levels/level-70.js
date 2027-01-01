export default {
  id: "level-70",
  name: "Hamster im Abteil",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1000, y: 140 },
    { type: "ramp", x: 660, y: 200, angle: 30 },
    { type: "ball", id: "kugel2", x: 440, y: 140 },
    { type: "hamster", id: "hamster", x: 60, y: 600 },
    { type: "star", id: "stern", x: 580, y: 120 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "spring", count: 1 }, { type: "conveyor", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bucketbelt", x: 780, y: 260 }, { type: "button", x: 440, y: 600 }, { type: "spring", x: 1020, y: 260, angle: -15 }, { type: "conveyor", x: 640, y: 400, flip: true }],
  bonusSolution: [{ type: "bucketbelt", x: 780, y: 260 }, { type: "button", x: 440, y: 600 }, { type: "spring", x: 1060, y: 300, angle: -30 }, { type: "conveyor", x: 640, y: 400, flip: true }]
};
