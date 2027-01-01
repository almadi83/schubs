export default {
  id: "level-18",
  name: "Angezogen",
  room: "werkstatt",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Der Magnet zieht die Metallkugel zu sich.",
  fixed: [
    { type: "metalball", id: "kugel", x: 220, y: 110 },
    { type: "shelf", x: 540, y: 460, w: 40, h: 140 },
    { type: "basket", id: "korb", x: 640, y: 600 },
    { type: "shelf", x: 740, y: 420, w: 40, h: 180 },
    { type: "star", id: "stern", x: 480, y: 420 }
  ],
  inventory: [{ type: "magnet", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [ { type: "ramp", x: 240, y: 240, angle: 15 }, { type: "magnet", x: 500, y: 240, angle: -15 } ],
  bonusSolution: [ { type: "ramp", x: 220, y: 160, angle: 45 }, { type: "magnet", x: 500, y: 240, angle: 15 } ]
};
