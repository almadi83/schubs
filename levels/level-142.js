export default {
  id: "level-142",
  name: "Maschinenraum",
  room: "fabrik",
  task: "Puste die Kerze aus.",
  hint: "Der Aufzug bringt die Kugel nach oben. Der Prellpilz stößt immer von seiner Mitte weg.",
  fixed: [
    { type: "ball", id: "kugel", x: 840, y: 140 },
    { type: "domino", x: 240, y: 600, flip: true },
    { type: "domino", x: 200, y: 600, flip: true },
    { type: "domino", x: 160, y: 600, count: 2, flip: true },
    { type: "button", x: 40, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 240, y: 300 },
    { type: "rubber", id: "kugel2", x: 240, y: 280 },
    { type: "horn", id: "troete", x: 1040, y: 520 },
    { type: "shelf", x: 1200, y: 580, w: 100 },
    { type: "candle", id: "kerze", x: 1200, y: 580, lit: true },
    { type: "star", id: "stern", x: 1040, y: 140 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "turbo", count: 2 }, { type: "conveyor", count: 1 }],
  goal: { type: "blowout", target: "kerze" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 340, y: 540 }, { type: "turbo", x: 500, y: 440 }, { type: "bumper", x: 880, y: 300 }, { type: "turbo", x: 900, y: 560, angle: 15, flip: true }, { type: "conveyor", x: 720, y: 440 }],
  bonusSolution: [{ type: "lift", x: 340, y: 540 }, { type: "turbo", x: 500, y: 440 }, { type: "bumper", x: 820, y: 260 }, { type: "turbo", x: 900, y: 560, angle: 15, flip: true }, { type: "conveyor", x: 720, y: 440 }]
};
