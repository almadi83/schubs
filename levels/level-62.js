export default {
  id: "level-62",
  name: "Weichen stellen",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Der Turbostreifen macht schnell. Der Trichter sammelt die Kugel ein.",
  fixed: [
    { type: "ball", id: "kugel", x: 1080, y: 120 },
    { type: "funnel", x: 1180, y: 280 },
    { type: "bell", x: 1240, y: 540 },
    { type: "bird", x: 840, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 120, y: 180 },
    { type: "metalball", id: "kugel2", x: 120, y: 160 },
    { type: "hamster", id: "hamster", x: 140, y: 600 },
    { type: "star", id: "stern", x: 320, y: 440 }
  ],
  inventory: [{ type: "turbo", count: 1 }, { type: "funnel", count: 1 }, { type: "conveyor", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "conveyor", x: 100, y: 280 }, { type: "conveyor", x: 1120, y: 420 }, { type: "funnel", x: 220, y: 380 }, { type: "turbo", x: 1120, y: 200, angle: -15 }],
  bonusSolution: [{ type: "conveyor", x: 100, y: 280 }, { type: "conveyor", x: 1120, y: 420 }, { type: "funnel", x: 300, y: 440 }, { type: "turbo", x: 1120, y: 200, angle: -15 }]
};
