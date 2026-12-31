export default {
  id: "level-14",
  name: "Hamsterkraft",
  room: "werkstatt",
  task: "Bring die Kugel in den Korb.",
  hint: "Läuft der Hamster, läuft auch das Förderband.",
  fixed: [
    { type: "rubber", id: "wecker", x: 300, y: 110 },
    { type: "hamster", id: "hamster", x: 520, y: 600 },
    { type: "conveyor", id: "band", x: 800, y: 360, w: 260, powered: "hamster" },
    { type: "ball", id: "kugel", x: 740, y: 338 },
    { type: "basket", id: "korb", x: 1040, y: 600 },
    { type: "shelf", x: 1150, y: 420, w: 40, h: 180 },
    { type: "shelf", x: 300, y: 480, w: 200, h: 120 },
    { type: "star", id: "stern", x: 840, y: 540 }
  ],
  inventory: [{ type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "ramp", x: 280, y: 160, angle: 30 } ],
  bonusSolution: [ { type: "ramp", x: 240, y: 240, angle: 45 } ]
};
