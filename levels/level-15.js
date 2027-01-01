export default {
  id: "level-15",
  name: "Runter und rauf",
  room: "werkstatt",
  task: "Läute die Glocke.",
  hint: "Fällt etwas in den Eimer, geht es auf der anderen Seite hoch.",
  fixed: [
    { type: "ball", id: "kugel", x: 120, y: 110 },
    { type: "bucket", id: "eimer", x: 500, y: 340 },
    { type: "crate", id: "kiste", x: 900, y: 500, w: 48, h: 48, density: 0.8 },
    { type: "shelf", x: 900, y: 500, w: 160, h: 100 },
    { type: "bell", id: "glocke", x: 900, y: 290 },
    { type: "rope", id: "seil", a: { id: "eimer", dy: -76 }, b: { id: "kiste", dx: -23, dy: -48 }, via: [{ x: 500, y: 130 }, { x: 830, y: 130 }] },
    { type: "star", id: "stern", x: 520, y: 520 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "ring", target: "glocke" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 140, y: 180, angle: 15 }, { type: "ramp", x: 320, y: 240, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 120, y: 140, angle: 15 }, { type: "ramp", x: 320, y: 240, angle: 0 } ]
};
