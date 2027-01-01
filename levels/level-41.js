export default {
  id: "level-41",
  name: "Manege frei",
  room: "rummel",
  task: "Bring den Gummiball in den Korb.",
  hint: "Erst die Kanone, dann das Trampolin.",
  fixed: [
    { type: "rubber", id: "ball", x: 100, y: 110 },
    { type: "shelf", x: 440, y: 360, w: 40, h: 240 },
    { type: "shelf", x: 1000, y: 440, w: 40, h: 160 },
    { type: "basket", id: "korb", x: 1130, y: 600 },
    { type: "shelf", x: 1240, y: 200, w: 40, h: 400 },
    { type: "star", id: "stern", x: 820, y: 500 }
  ],
  inventory: [{ type: "cannon", count: 1 }, { type: "trampoline", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "ball", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "cannon", x: 60, y: 480, angle: -60 }, { type: "trampoline", x: 740, y: 600 } ],
  bonusSolution: [ { type: "cannon", x: 120, y: 400, angle: -60 }, { type: "trampoline", x: 760, y: 600 } ]
};
