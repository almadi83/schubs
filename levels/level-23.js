export default {
  id: "level-23",
  name: "Frühstück!",
  room: "dachboden",
  task: "Bring den Toast in den Korb.",
  hint: "Der Toast ist leicht. Der Wind kann ihn tragen.",
  fixed: [
    { type: "ball", id: "kugel", x: 160, y: 110 },
    { type: "toaster", id: "toaster", x: 400, y: 600, toast: "toast" },
    { type: "toast", id: "toast", x: 400, y: 530 },
    { type: "shelf", x: 600, y: 440, w: 40, h: 160 },
    { type: "basket", id: "korb", x: 740, y: 600 },
    { type: "shelf", x: 860, y: 300, w: 40, h: 300 },
    { type: "star", id: "stern", x: 660, y: 320 }
  ],
  inventory: [{ type: "fan", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "toast", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 120, y: 160, angle: 30 }, { type: "fan", x: 260, y: 420, angle: -15 } ],
  bonusSolution: [ { type: "ramp", x: 160, y: 240, angle: 15 }, { type: "fan", x: 260, y: 420, angle: 15 } ]
};
