export default {
  id: "level-156",
  name: "Probelauf",
  room: "fabrik",
  task: "Bring den Gummiball aus der Kiste in den Korb.",
  hint: "Der Aufzug bringt die Kugel nach oben. Nicht jedes Teil wird gebraucht.",
  fixed: [
    { type: "metalball", id: "kugel", x: 100, y: 140 },
    { type: "domino", x: 360, y: 600, flip: true },
    { type: "domino", x: 320, y: 600, flip: true },
    { type: "domino", x: 280, y: 600, count: 3, flip: true },
    { type: "button", x: 120, y: 600, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 560, y: 180 },
    { type: "rubber", id: "kugel2", x: 560, y: 160 },
    { type: "shelf", x: 120, y: 500, w: 160 },
    { type: "basket", id: "korb", x: 120, y: 500 },
    { type: "star", id: "stern", x: 940, y: 440 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 3 }, { type: "conveyor", count: 2 }, { type: "slide", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 740, y: 600 }, { type: "conveyor", x: 380, y: 400 }, { type: "bumper", x: 880, y: 460 }, { type: "bumper", x: 1040, y: 460 }, { type: "conveyor", x: 180, y: 260 }, { type: "bumper", x: 600, y: 380 }],
  bonusSolution: [{ type: "lift", x: 740, y: 600 }, { type: "conveyor", x: 380, y: 400 }, { type: "bumper", x: 880, y: 460 }, { type: "bumper", x: 1100, y: 480 }, { type: "conveyor", x: 180, y: 260 }, { type: "bumper", x: 600, y: 380 }]
};
