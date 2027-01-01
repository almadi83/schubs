export default {
  id: "level-54",
  name: "Kiste auf Abruf",
  room: "bahnhof",
  task: "Wecke den Hamster.",
  hint: "Eine Rampe lenkt die Kugel um. Der rote Knopf öffnet die Kiste.",
  fixed: [
    { type: "metalball", id: "kugel", x: 820, y: 140 },
    { type: "button", x: 60, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 340, y: 200 },
    { type: "ball", id: "kugel2", x: 340, y: 180 },
    { type: "shelf", x: 320, y: 520, w: 140 },
    { type: "hamster", id: "hamster", x: 320, y: 520 },
    { type: "star", id: "stern", x: 880, y: 320 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "wake", target: "hamster" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "ramp", x: 1000, y: 560, angle: -15 }, { type: "ramp", x: 800, y: 180, angle: 30 }],
  bonusSolution: [{ type: "ramp", x: 1000, y: 560, angle: -15 }, { type: "ramp", x: 760, y: 200, angle: 45 }]
};
