export default {
  id: "level-193",
  name: "Außenposten",
  room: "weltraum",
  task: "Wecke den Vogel.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "rubber", id: "kugel", x: 1080, y: 120 },
    { type: "bumper", x: 1060, y: 540 },
    { type: "shelf", x: 60, y: 400, w: 120 },
    { type: "bird", id: "vogel", x: 60, y: 400 },
    { type: "star", id: "stern", x: 180, y: 120 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 2 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "lift", x: 420, y: 600, flip: true }, { type: "portal", x: 400, y: 160 }, { type: "portal", x: 100, y: 540 }, { type: "turbo", x: 360, y: 320, flip: true }, { type: "turbo", x: 920, y: 500, angle: -30, flip: true }],
  bonusSolution: [{ type: "lift", x: 420, y: 600, flip: true }, { type: "portal", x: 400, y: 160 }, { type: "portal", x: 100, y: 540 }, { type: "turbo", x: 420, y: 320, flip: true, angle: 15 }, { type: "turbo", x: 920, y: 500, angle: -30, flip: true }]
};
