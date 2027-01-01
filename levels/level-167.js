export default {
  id: "level-167",
  name: "Warenausgang",
  room: "fabrik",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 900, y: 100 },
    { type: "ball", id: "kugel2", x: 540, y: 120 },
    { type: "button", x: 40, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 380, y: 160 },
    { type: "ball", id: "kugel3", x: 380, y: 140 },
    { type: "bumper", x: 40, y: 440 },
    { type: "shelf", x: 180, y: 440, w: 160 },
    { type: "basket", id: "korb", x: 180, y: 440 },
    { type: "star", id: "stern", x: 1140, y: 260 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "bumper", count: 2 }, { type: "conveyor", count: 1 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "button", x: 520, y: 600 }, { type: "bucketbelt", x: 880, y: 200 }, { type: "bumper", x: 60, y: 200 }, { type: "bumper", x: 420, y: 360 }, { type: "conveyor", x: 720, y: 440, flip: true }],
  bonusSolution: [{ type: "button", x: 520, y: 600 }, { type: "bucketbelt", x: 960, y: 220 }, { type: "bumper", x: 60, y: 200 }, { type: "bumper", x: 420, y: 360 }, { type: "conveyor", x: 720, y: 440, flip: true }]
};
