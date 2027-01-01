export default {
  id: "level-144",
  name: "Schlagfertig",
  room: "fabrik",
  task: "Bring die Billardkugel in den Korb.",
  hint: "Der Prellpilz stößt immer von seiner Mitte weg. Der Hammer schlägt zu, sobald ihn etwas berührt.",
  fixed: [
    { type: "ball", id: "kugel", x: 960, y: 140 },
    { type: "shelf", x: 680, y: 500, w: 160 },
    { type: "basket", id: "korb", x: 680, y: 500 },
    { type: "star", id: "stern", x: 780, y: 300 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "hammer", count: 1 }, { type: "conveyor", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "hammer", x: 920, y: 340, flip: true }, { type: "ramp", x: 900, y: 140, angle: 45 }, { type: "conveyor", x: 1120, y: 420, flip: true }, { type: "ramp", x: 860, y: 400, angle: -15 }, { type: "bumper", x: 1140, y: 380 }],
  bonusSolution: [{ type: "hammer", x: 920, y: 340, flip: true }, { type: "ramp", x: 900, y: 140, angle: 45 }, { type: "conveyor", x: 1120, y: 420, flip: true }, { type: "ramp", x: 860, y: 400, angle: -15 }, { type: "bumper", x: 1100, y: 360 }]
};
