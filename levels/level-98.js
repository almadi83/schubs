export default {
  id: "level-98",
  name: "Zwei Kisten, ein Vogel",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Eine Rampe lenkt die Kugel um. Der rote Knopf öffnet die Kiste.",
  fixed: [
    { type: "metalball", id: "kugel", x: 480, y: 140 },
    { type: "button", x: 1240, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1040, y: 160 },
    { type: "rubber", id: "kugel2", x: 1040, y: 140 },
    { type: "domino", x: 360, y: 600, count: 3, flip: true },
    { type: "domino", x: 240, y: 600, flip: true },
    { type: "domino", x: 200, y: 600, count: 2, flip: true },
    { type: "button", x: 80, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 200, y: 160 },
    { type: "ball", id: "kugel3", x: 200, y: 140 },
    { type: "shelf", x: 100, y: 480, w: 120 },
    { type: "bird", id: "vogel", x: 100, y: 480 },
    { type: "star", id: "stern", x: 420, y: 340 }
  ],
  inventory: [{ type: "ramp", count: 3 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [{ type: "ramp", x: 500, y: 200, angle: 30 }, { type: "ramp", x: 220, y: 380, angle: -45 }, { type: "ramp", x: 1080, y: 500, angle: -15 }],
  bonusSolution: [{ type: "ramp", x: 560, y: 240, angle: 30 }, { type: "ramp", x: 220, y: 380, angle: -45 }, { type: "ramp", x: 1080, y: 500, angle: -15 }]
};
