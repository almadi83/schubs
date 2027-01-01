export default {
  id: "level-153",
  name: "Lieferkette",
  room: "fabrik",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Fang die Kugel mit dem Eimerband. Der Knopf leert den Eimer. Etwas muss darauffallen.",
  fixed: [
    { type: "ball", id: "kugel", x: 660, y: 140 },
    { type: "rubber", id: "kugel2", x: 820, y: 180 },
    { type: "button", x: 460, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 920, y: 220 },
    { type: "ball", id: "kugel3", x: 920, y: 200 },
    { type: "basket", id: "korb", x: 1200, y: 600 },
    { type: "star", id: "stern", x: 980, y: 520 }
  ],
  inventory: [{ type: "bucketbelt", count: 1 }, { type: "button", count: 1 }, { type: "slide", count: 1 }, { type: "bumper", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "button", x: 820, y: 600 }, { type: "ramp", x: 940, y: 300, angle: 30 }, { type: "slide", x: 160, y: 440 }, { type: "bucketbelt", x: 360, y: 220 }, { type: "bumper", x: 680, y: 240 }],
  bonusSolution: [{ type: "button", x: 780, y: 520 }, { type: "ramp", x: 940, y: 300, angle: 30 }, { type: "slide", x: 160, y: 440 }, { type: "bucketbelt", x: 360, y: 220 }, { type: "bumper", x: 680, y: 240 }]
};
