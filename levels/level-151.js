export default {
  id: "level-151",
  name: "Hammerwerk",
  room: "fabrik",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Hammer schlägt zu, sobald ihn etwas berührt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 1000, y: 120 },
    { type: "turbo", x: 720, y: 440, angle: -15, flip: true },
    { type: "basket", id: "korb", x: 120, y: 600 },
    { type: "star", id: "stern", x: 880, y: 160 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "hammer", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "hammer", x: 640, y: 520 }, { type: "conveyor", x: 1080, y: 200, flip: true }, { type: "ramp", x: 900, y: 320, angle: 45 }, { type: "ramp", x: 300, y: 560, angle: 15 }, { type: "bumper", x: 960, y: 300 }],
  bonusSolution: [{ type: "hammer", x: 640, y: 520 }, { type: "conveyor", x: 1000, y: 180, flip: true }, { type: "ramp", x: 900, y: 320, angle: 45 }, { type: "ramp", x: 300, y: 560, angle: 15 }, { type: "bumper", x: 960, y: 300 }]
};
