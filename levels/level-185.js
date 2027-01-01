export default {
  id: "level-185",
  name: "Landeanflug",
  room: "weltraum",
  task: "Wecke den Vogel.",
  hint: "Lass die Kugel in den Aufzug rollen. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "metalball", id: "kugel", x: 600, y: 140 },
    { type: "spring", x: 500, y: 560, angle: -30 },
    { type: "bird", id: "vogel", x: 420, y: 600 },
    { type: "star", id: "stern", x: 280, y: 360 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "portal", count: 2 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "portal", x: 680, y: 520 }, { type: "ramp", x: 900, y: 460, angle: -15 }, { type: "turbo", x: 1120, y: 280, angle: -30, flip: true }, { type: "lift", x: 180, y: 520, flip: true }, { type: "spring", x: 580, y: 180, angle: 45 }, { type: "portal", x: 700, y: 280 }],
  bonusSolution: [{ type: "portal", x: 740, y: 480 }, { type: "ramp", x: 900, y: 460, angle: -15 }, { type: "turbo", x: 1120, y: 280, angle: -30, flip: true }, { type: "lift", x: 180, y: 520, flip: true }, { type: "spring", x: 580, y: 180, angle: 45 }, { type: "portal", x: 700, y: 280 }]
};
