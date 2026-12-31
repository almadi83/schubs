export default {
  id: "level-18",
  name: "Angezogen",
  room: "werkstatt",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Der Magnet zieht die Metallkugel zu sich.",
  fixed: [
    { type: "metalball", id: "kugel", x: 440, y: 110 },
    { type: "shelf", x: 540, y: 460, w: 40, h: 140 },
    { type: "basket", id: "korb", x: 640, y: 600 },
    { type: "shelf", x: 740, y: 420, w: 40, h: 180 },
    { type: "star", id: "stern", x: 680, y: 400 }
  ],
  inventory: [{ type: "magnet", count: 1 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 1,
  solution: [ { type: "magnet", x: 540, y: 220, angle: -15 } ],
  bonusSolution: [ { type: "magnet", x: 520, y: 160, angle: -45 } ]
};
