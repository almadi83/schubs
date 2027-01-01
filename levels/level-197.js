export default {
  id: "level-197",
  name: "Milchstraße",
  room: "weltraum",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Schwung bleibt beim Türwechsel erhalten.",
  fixed: [
    { type: "rubber", id: "kugel", x: 640, y: 140 },
    { type: "button", x: 520, y: 440, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 540, y: 260 },
    { type: "ball", id: "kugel2", x: 540, y: 240 },
    { type: "bumper", x: 1100, y: 560 },
    { type: "basket", id: "korb", x: 980, y: 600 },
    { type: "star", id: "stern", x: 1120, y: 180 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "portal", count: 2 }, { type: "turbo", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "turbo", x: 900, y: 460, angle: 30, flip: true }, { type: "ramp", x: 640, y: 420, angle: 30 }, { type: "bumper", x: 300, y: 460 }, { type: "portal", x: 360, y: 560 }, { type: "portal", x: 1160, y: 240 }],
  bonusSolution: [{ type: "turbo", x: 900, y: 460, angle: 30, flip: true }, { type: "ramp", x: 640, y: 420, angle: 30 }, { type: "bumper", x: 300, y: 460 }, { type: "portal", x: 360, y: 560 }, { type: "portal", x: 1120, y: 180 }]
};
