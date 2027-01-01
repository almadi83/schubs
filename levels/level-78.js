export default {
  id: "level-78",
  name: "Schlafwagen",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "rubber", id: "kugel", x: 660, y: 140 },
    { type: "button", x: 660, y: 320, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 720, y: 180 },
    { type: "ball", id: "kugel2", x: 720, y: 160 },
    { type: "rubber", id: "kugel3", x: 1000, y: 120 },
    { type: "hamster", id: "hamster", x: 100, y: 600, flip: true },
    { type: "star", id: "stern", x: 1220, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "turbo", x: 480, y: 560, angle: 15, flip: true }, { type: "button", x: 980, y: 480 }, { type: "bucketbelt", x: 740, y: 440 }],
  bonusSolution: [{ type: "turbo", x: 480, y: 560, angle: 15, flip: true }, { type: "button", x: 940, y: 460 }, { type: "bucketbelt", x: 740, y: 440 }]
};
