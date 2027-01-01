export default {
  id: "level-193",
  name: "Außenposten",
  room: "weltraum",
  task: "Wecke den Vogel.",
  hint: "Lass die Kugel in den Aufzug rollen. Triffst du den Pilz seitlich, geht es zur Seite.",
  fixed: [
    { type: "metalball", id: "kugel", x: 260, y: 140 },
    { type: "spring", x: 640, y: 520 },
    { type: "shelf", x: 780, y: 360, w: 120 },
    { type: "bird", id: "vogel", x: 780, y: 360, flip: true },
    { type: "star", id: "stern", x: 460, y: 400 }
  ],
  inventory: [{ type: "lift", count: 1 }, { type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "ramp", count: 2 }, { type: "trampoline", count: 1 }],
  goal: { type: "wake", target: "vogel" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "lift", x: 900, y: 600 }, { type: "ramp", x: 360, y: 460, angle: 45 }, { type: "portal", x: 560, y: 340 }, { type: "bumper", x: 240, y: 240 }, { type: "ramp", x: 540, y: 240, angle: -30 }, { type: "portal", x: 980, y: 400 }],
  bonusSolution: [{ type: "lift", x: 900, y: 600 }, { type: "ramp", x: 360, y: 460, angle: 45 }, { type: "portal", x: 560, y: 340 }, { type: "bumper", x: 240, y: 240 }, { type: "ramp", x: 620, y: 240, angle: -30 }, { type: "portal", x: 980, y: 400 }]
};
