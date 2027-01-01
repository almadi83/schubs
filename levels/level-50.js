export default {
  id: "level-50",
  name: "Das Riesenfinale",
  room: "rummel",
  task: "Bring die Kugel vom Förderband in den Korb.",
  hint: "Igel, Ballon, Vogel, Schlitten, Hamster: einer nach dem anderen.",
  fixed: [
    { type: "ball", id: "anstoss", x: 100, y: 110 },
    { type: "balloon", id: "ballon", x: 520, y: 528 },
    { type: "rope", id: "seil", a: { x: 520, y: 598 }, b: { id: "ballon", dy: 28 } },
    { type: "shelf", x: 560, y: 170, w: 100, h: 16 },
    { type: "bird", id: "vogel", x: 560, y: 170, pulls: "schlitten" },
    { type: "shelf", x: 760, y: 240, w: 300, h: 16, angle: 15 },
    { type: "sled", id: "schlitten", x: 680, y: 218, angle: 15, held: true },
    { type: "shelf", x: 1205, y: 440, w: 150, h: 16 },
    { type: "hamster", id: "hamster", x: 1205, y: 440 },
    { type: "conveyor", id: "band", x: 720, y: 400, w: 200, powered: "hamster" },
    { type: "ball", id: "kugel", x: 680, y: 378 },
    { type: "shelf", x: 1030, y: 540, w: 30, h: 60 },
    { type: "basket", id: "korb", x: 1130, y: 600 },
    { type: "star", id: "stern", x: 80, y: 460 }
  ],
  inventory: [{ type: "ramp", count: 2 }, { type: "hedgehog", count: 1 }, { type: "board", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [ { type: "ramp", x: 140, y: 420, angle: 15 }, { type: "hedgehog", x: 460, y: 600 }, { type: "board", x: 1000, y: 340 }, { type: "ramp", x: 940, y: 460, angle: 0 } ],
  bonusSolution: [ { type: "ramp", x: 240, y: 380, angle: 15 }, { type: "hedgehog", x: 560, y: 500 }, { type: "board", x: 1000, y: 340 }, { type: "ramp", x: 940, y: 460, angle: 0 } ]
};
