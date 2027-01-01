export default {
  id: "level-46",
  name: "Geisterbahn",
  room: "rummel",
  task: "Schick den Schlitten durchs Tor.",
  hint: "Der Igel lässt den Ballon platzen. Der Knall weckt den Vogel.",
  fixed: [
    { type: "ball", id: "anstoss", x: 120, y: 110 },
    { type: "balloon", id: "ballon", x: 700, y: 528 },
    { type: "rope", id: "seil", a: { x: 700, y: 598 }, b: { id: "ballon", dy: 28 } },
    { type: "shelf", x: 560, y: 200, w: 100, h: 16 },
    { type: "bird", id: "vogel", x: 560, y: 200, pulls: "schlitten" },
    { type: "shelf", x: 740, y: 320, w: 300, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 660, y: 298, angle: 15, held: true },
    { type: "shelf", x: 1160, y: 440, w: 240, h: 160 },
    { type: "gate", id: "tor", x: 1180, y: 440 },
    { type: "star", id: "stern", x: 200, y: 400 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "hedgehog", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "schlitten", target: "tor", hold: 2 },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 140, y: 240, angle: 45 }, { type: "hedgehog", x: 360, y: 600 }, { type: "board", x: 900, y: 400 } ],
  bonusSolution: [ { type: "ramp", x: 120, y: 320, angle: 60 }, { type: "hedgehog", x: 360, y: 600 }, { type: "board", x: 900, y: 400 } ]
};
