export default {
  id: "level-167",
  name: "Warenausgang",
  room: "fabrik",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Der Knopf leert den Eimer. Etwas muss darauffallen. Setz die Rutsche unter die fallende Kugel.",
  fixed: [
    { type: "rubber", id: "kugel", x: 900, y: 120 },
    { type: "bucketbelt", x: 960, y: 240, flip: true },
    { type: "rubber", id: "kugel2", x: 440, y: 200 },
    { type: "ramp", x: 1160, y: 400, angle: -45 },
    { type: "button", x: 600, y: 600, opens: "kiste3" },
    { type: "dispenser", id: "kiste3", x: 260, y: 200 },
    { type: "ball", id: "kugel3", x: 260, y: 180 },
    { type: "shelf", x: 100, y: 500, w: 160 },
    { type: "basket", id: "korb", x: 100, y: 500 },
    { type: "star", id: "stern", x: 720, y: 340 }
  ],
  inventory: [{ type: "button", count: 1 }, { type: "slide", count: 1 }, { type: "turbo", count: 1 }, { type: "ramp", count: 3 }, { type: "spring", count: 1 }],
  goal: { type: "inside", object: "kugel3", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 6,
  solution: [{ type: "button", x: 440, y: 600 }, { type: "ramp", x: 300, y: 240, angle: -15 }, { type: "ramp", x: 1060, y: 540, angle: 15 }, { type: "turbo", x: 900, y: 480, angle: 15, flip: true }, { type: "slide", x: 700, y: 520, flip: true }, { type: "ramp", x: 640, y: 440, angle: -30 }],
  bonusSolution: [{ type: "button", x: 440, y: 600 }, { type: "ramp", x: 300, y: 240, angle: -15 }, { type: "ramp", x: 1060, y: 540, angle: 15 }, { type: "turbo", x: 900, y: 480, angle: 15, flip: true }, { type: "slide", x: 700, y: 520, flip: true }, { type: "ramp", x: 560, y: 480, angle: -30 }]
};
