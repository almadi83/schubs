export default {
  id: "level-25",
  name: "Miau, Platz da!",
  room: "dachboden",
  task: "Bring die Kugel in den Korb.",
  hint: "Rollt der Gummiball, läuft die Katze los.",
  fixed: [
    { type: "shelf", x: 480, y: 440, w: 640, h: 160 },
    { type: "cat", id: "katze", x: 240, y: 440 },
    { type: "crate", id: "kiste", x: 420, y: 440, w: 80, h: 80 },
    { type: "ball", id: "kugel", x: 740, y: 418 },
    { type: "rubber", id: "ball", x: 220, y: 110 },
    { type: "basket", id: "korb", x: 870, y: 600 },
    { type: "shelf", x: 960, y: 480, w: 40, h: 120 },
    { type: "star", id: "stern", x: 200, y: 220 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 180, y: 160, angle: 15 }, { type: "ramp", x: 340, y: 260, angle: 30 } ],
  bonusSolution: [ { type: "ramp", x: 180, y: 220, angle: 30 }, { type: "ramp", x: 440, y: 160, angle: 15 } ]
};
