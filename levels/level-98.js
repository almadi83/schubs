export default {
  id: "level-98",
  name: "Zwei Kisten, ein Vogel",
  room: "baustelle",
  task: "Wecke den Vogel.",
  hint: "Die Feder schießt in ihre Richtung. Das Förderband bestimmt die Richtung.",
  fixed: [
    { type: "ball", id: "kugel", x: 860, y: 120 },
    { type: "button", x: 1200, y: 380, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 100, y: 160 },
    { type: "metalball", id: "kugel2", x: 100, y: 140 },
    { type: "domino", x: 560, y: 600 },
    { type: "domino", x: 600, y: 600 },
    { type: "domino", x: 640, y: 600, count: 2 },
    { type: "button", x: 760, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 680, y: 200 },
    { type: "rubber", id: "kugel3", x: 680, y: 180 },
    { type: "shelf", x: 520, y: 420, w: 120 },
    { type: "bird", id: "vogel", x: 520, y: 420 },
    { type: "star", id: "stern", x: 360, y: 300 }
  ],
  inventory: [{ type: "spring", count: 1 }, { type: "conveyor", count: 2 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "board", x: 1080, y: 340 }, { type: "conveyor", x: 920, y: 300 }, { type: "conveyor", x: 140, y: 480 }, { type: "spring", x: 660, y: 260, angle: 15 }],
  bonusSolution: [{ type: "board", x: 1080, y: 340 }, { type: "conveyor", x: 920, y: 300 }, { type: "conveyor", x: 140, y: 480 }, { type: "spring", x: 700, y: 300, angle: 15 }]
};
