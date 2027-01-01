export default {
  id: "level-156",
  name: "Probelauf",
  room: "fabrik",
  task: "Wecke den Vogel.",
  hint: "Der Aufzug bringt die Kugel nach oben. Die Rutsche macht aus Fallen Rollen.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 120 },
    { type: "domino", x: 740, y: 600 },
    { type: "domino", x: 780, y: 600 },
    { type: "button", x: 900, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 480, y: 220 },
    { type: "ball", id: "kugel2", x: 480, y: 200 },
    { type: "shelf", x: 360, y: 340, w: 120 },
    { type: "bird", id: "vogel", x: 360, y: 340 },
    { type: "star", id: "stern", x: 980, y: 540 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "domino", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 120, y: 600 }, { type: "slide", x: 1040, y: 280, flip: true }, { type: "domino", x: 820, y: 600 }, { type: "bumper", x: 520, y: 280 }, { type: "turbo", x: 840, y: 420, angle: -30, flip: true }],
  bonusSolution: [{ type: "lift", x: 120, y: 600 }, { type: "slide", x: 1100, y: 280, flip: true }, { type: "domino", x: 820, y: 600 }, { type: "bumper", x: 520, y: 280 }, { type: "turbo", x: 840, y: 420, angle: -30, flip: true }]
};
