export default {
  id: "level-45",
  name: "Toast im Wind",
  room: "rummel",
  task: "Bring den Toast in den Korb.",
  hint: "Zwei Ventilatoren tragen den Toast weiter als einer.",
  fixed: [
    { type: "ball", id: "kugel", x: 120, y: 110 },
    { type: "toaster", id: "toaster", x: 360, y: 600, toast: "toast" },
    { type: "toast", id: "toast", x: 360, y: 530 },
    { type: "shelf", x: 540, y: 460, w: 40, h: 140 },
    { type: "shelf", x: 760, y: 480, w: 40, h: 120 },
    { type: "basket", id: "korb", x: 880, y: 600 },
    { type: "shelf", x: 1000, y: 200, w: 40, h: 400 },
    { type: "star", id: "stern", x: 100, y: 220 }
  ],
  inventory: [{ type: "ramp", count: 1 }, { type: "fan", count: 2 }],
  goal: { type: "inside", object: "toast", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 140, y: 160, angle: 30 }, { type: "fan", x: 260, y: 380, angle: 0 }, { type: "fan", x: 540, y: 380, angle: -15 } ],
  bonusSolution: [ { type: "ramp", x: 100, y: 240, angle: 15 }, { type: "fan", x: 220, y: 440, angle: -15 }, { type: "fan", x: 600, y: 440, angle: 0 } ]
};
