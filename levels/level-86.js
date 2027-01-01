export default {
  id: "level-86",
  name: "Level 86",
  room: "baustelle",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Das Förderband bestimmt die Richtung. Eine Rampe lenkt die Kugel um.",
  fixed: [
    { type: "ball", id: "kugel", x: 1060, y: 120 },
    { type: "turbo", x: 1040, y: 260, angle: 30, flip: true },
    { type: "button", x: 520, y: 460, opens: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 160, y: 160 },
    { type: "ball", id: "kugel2", x: 160, y: 140 },
    { type: "shelf", x: 140, y: 260, w: 160 },
    { type: "basket", id: "korb", x: 140, y: 260 },
    { type: "star", id: "stern", x: 640, y: 540 }
  ],
  inventory: [{ type: "conveyor", count: 1 }, { type: "ramp", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 2,
  solution: [{ type: "conveyor", x: 720, y: 320, flip: true }, { type: "ramp", x: 500, y: 220, angle: 30 }],
  bonusSolution: [{ type: "conveyor", x: 720, y: 320, flip: true }, { type: "ramp", x: 460, y: 180, angle: 30 }]
};
