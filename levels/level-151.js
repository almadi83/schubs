export default {
  id: "level-151",
  name: "Hammerwerk",
  room: "fabrik",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Der Hammer schlägt zu, sobald ihn etwas berührt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 600, y: 120 },
    { type: "ramp", x: 580, y: 180, angle: -30 },
    { type: "basket", id: "korb", x: 1020, y: 600 },
    { type: "star", id: "stern", x: 360, y: 460 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "hammer", count: 1 }, { type: "turbo", count: 1 }, { type: "conveyor", count: 2 }, { type: "ramp", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "hammer", x: 540, y: 340 }, { type: "conveyor", x: 860, y: 480 }, { type: "turbo", x: 420, y: 540, angle: -15 }, { type: "ramp", x: 680, y: 500, angle: -30 }, { type: "bumper", x: 340, y: 280 }, { type: "conveyor", x: 540, y: 240, flip: true }],
  bonusSolution: [{ type: "hammer", x: 540, y: 340 }, { type: "conveyor", x: 860, y: 480 }, { type: "turbo", x: 420, y: 540, angle: -15 }, { type: "ramp", x: 680, y: 500, angle: -30 }, { type: "bumper", x: 340, y: 300 }, { type: "conveyor", x: 540, y: 240, flip: true }]
};
