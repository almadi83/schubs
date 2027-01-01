export default {
  id: "level-78",
  name: "Schlafwagen",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Was vom Band fällt, landet im Eimer. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "metalball", id: "kugel", x: 960, y: 120 },
    { type: "button", x: 140, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 480, y: 240 },
    { type: "ball", id: "kugel2", x: 480, y: 220 },
    { type: "rubber", id: "kugel3", x: 1200, y: 120 },
    { type: "hamster", id: "hamster", x: 60, y: 600 },
    { type: "star", id: "stern", x: 1040, y: 540 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "turbo", x: 280, y: 520, flip: true }, { type: "button", x: 1220, y: 480 }, { type: "bucketbelt", x: 520, y: 360 }, { type: "ramp", x: 980, y: 380, angle: -15 }],
  bonusSolution: [{ type: "turbo", x: 280, y: 520, flip: true }, { type: "button", x: 1160, y: 420 }, { type: "bucketbelt", x: 520, y: 360 }, { type: "ramp", x: 980, y: 380, angle: -15 }]
};
