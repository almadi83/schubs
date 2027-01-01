export default {
  id: "level-164",
  name: "Feinjustierung",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Was vom Band fällt, landet im Eimer. Der Kipper leert den Eimer unter dem Band.",
  fixed: [
    { type: "rubber", id: "kugel", x: 320, y: 100 },
    { type: "ramp", x: 480, y: 500, angle: -15 },
    { type: "button", x: 760, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1020, y: 220 },
    { type: "rubber", id: "kugel2", x: 1020, y: 200 },
    { type: "shelf", x: 880, y: 560, w: 120 },
    { type: "bird", id: "vogel", x: 880, y: 560 },
    { type: "star", id: "stern", x: 640, y: 420 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "tipper", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bucketbelt", x: 960, y: 360 }, { type: "ramp", x: 300, y: 440, angle: -15 }, { type: "tipper", x: 1000, y: 500 }, { type: "bumper", x: 80, y: 560 }, { type: "turbo", x: 120, y: 360, angle: 30 }],
  bonusSolution: [{ type: "bucketbelt", x: 960, y: 360 }, { type: "ramp", x: 220, y: 500 }, { type: "tipper", x: 1000, y: 500 }, { type: "bumper", x: 80, y: 560 }, { type: "turbo", x: 120, y: 360, angle: 30 }]
};
