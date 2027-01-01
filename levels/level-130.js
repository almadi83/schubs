export default {
  id: "level-130",
  name: "Strandkorb",
  room: "strand",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Das Trampolin wirft zurück, was darauffällt. Der Turbostreifen macht schnell.",
  fixed: [
    { type: "ball", id: "kugel", x: 300, y: 120 },
    { type: "ramp", x: 320, y: 160, angle: -15 },
    { type: "bell", x: 240, y: 460 },
    { type: "bird", x: 840, y: 600, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 1080, y: 220 },
    { type: "ball", id: "kugel2", x: 1080, y: 200 },
    { type: "basket", id: "korb", x: 620, y: 600 },
    { type: "star", id: "stern", x: 100, y: 540 }
  ],
  inventory: [{ type: "trampoline", count: 1 }, { type: "turbo", count: 1 }, { type: "funnel", count: 1 }, { type: "ramp", count: 2 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "trampoline", x: 300, y: 600 }, { type: "funnel", x: 600, y: 400 }, { type: "ramp", x: 420, y: 440, angle: 45 }, { type: "turbo", x: 1040, y: 340, angle: 15, flip: true }, { type: "ramp", x: 120, y: 220, angle: 15 }],
  bonusSolution: [{ type: "trampoline", x: 300, y: 600 }, { type: "funnel", x: 600, y: 400 }, { type: "ramp", x: 360, y: 400, angle: 45 }, { type: "turbo", x: 1040, y: 340, angle: 15, flip: true }, { type: "ramp", x: 120, y: 220, angle: 15 }]
};
