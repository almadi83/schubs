export default {
  id: "level-185",
  name: "Landeanflug",
  room: "weltraum",
  task: "Wecke den Vogel.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "metalball", id: "kugel", x: 720, y: 140 },
    { type: "slide", x: 760, y: 240 },
    { type: "bird", id: "vogel", x: 60, y: 600 },
    { type: "star", id: "stern", x: 480, y: 400 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "portal", x: 1020, y: 180 }, { type: "portal", x: 180, y: 260 }, { type: "spring", x: 960, y: 360 }, { type: "lift", x: 720, y: 600, flip: true }, { type: "ramp", x: 800, y: 320, angle: -15 }],
  bonusSolution: [{ type: "portal", x: 1020, y: 180 }, { type: "portal", x: 180, y: 260 }, { type: "spring", x: 980, y: 340, angle: 15 }, { type: "lift", x: 720, y: 600, flip: true }, { type: "ramp", x: 800, y: 320, angle: -15 }]
};
