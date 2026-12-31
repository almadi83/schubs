export default {
  id: "level-23",
  name: "Frühstück!",
  room: "dachboden",
  task: "Bring den Toast in den Korb.",
  hint: "Der Toast ist leicht. Der Wind kann ihn tragen.",
  fixed: [
    { type: "ball", id: "kugel", x: 350, y: 110 },
    { type: "toaster", id: "toaster", x: 400, y: 600, toast: "toast" },
    { type: "toast", id: "toast", x: 400, y: 530 },
    { type: "shelf", x: 600, y: 440, w: 40, h: 160 },
    { type: "basket", id: "korb", x: 740, y: 600 },
    { type: "shelf", x: 860, y: 300, w: 40, h: 300 },
    { type: "star", id: "stern", x: 560, y: 420 }
  ],
  inventory: [{ type: "fan", count: 1 }],
  goal: { type: "inside", object: "toast", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "fan", x: 240, y: 300, angle: 0 } ],
  bonusSolution: [ { type: "fan", x: 240, y: 360, angle: 0 } ]
};
