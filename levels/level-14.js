export default {
  id: "level-14",
  name: "Hamsterkraft",
  room: "werkstatt",
  task: "Bring die Kugel in den Korb.",
  hint: "Läuft der Hamster, läuft auch das Förderband.",
  fixed: [
    { type: "rubber", id: "wecker", x: 120, y: 110 },
    { type: "hamster", id: "hamster", x: 560, y: 600 },
    { type: "conveyor", id: "band", x: 740, y: 300, w: 260, powered: "hamster" },
    { type: "ball", id: "kugel", x: 680, y: 278 },
    { type: "shelf", x: 1020, y: 440, w: 40, h: 160 },
    { type: "basket", id: "korb", x: 1130, y: 600 },
    { type: "shelf", x: 1240, y: 380, w: 40, h: 220 },
    { type: "shelf", x: 400, y: 400, w: 40, h: 200 },
    { type: "star", id: "stern", x: 460, y: 480 }
  ],
  inventory: [{ type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 3,
  solution: [ { type: "ramp", x: 140, y: 200, angle: 30 }, { type: "ramp", x: 320, y: 340, angle: 15 }, { type: "ramp", x: 940, y: 360, angle: 15 } ],
  bonusSolution: [ { type: "ramp", x: 100, y: 260, angle: 15 }, { type: "ramp", x: 320, y: 340, angle: 0 }, { type: "ramp", x: 940, y: 360, angle: 15 } ]
};
