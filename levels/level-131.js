export default {
  id: "level-131",
  name: "Delfinsprung",
  room: "strand",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 120, y: 140 },
    { type: "spring", x: 1040, y: 480, angle: -30 },
    { type: "basket", id: "korb", x: 940, y: 600 },
    { type: "star", id: "stern", x: 880, y: 240 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "ramp", count: 3 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 5,
  solution: [{ type: "bumper", x: 100, y: 200 }, { type: "ramp", x: 1140, y: 380, angle: -30 }, { type: "ramp", x: 420, y: 360, angle: 30 }, { type: "trampoline", x: 640, y: 600 }, { type: "ramp", x: 940, y: 400, angle: -30 }],
  bonusSolution: [{ type: "bumper", x: 80, y: 220 }, { type: "ramp", x: 1140, y: 380, angle: -30 }, { type: "ramp", x: 420, y: 360, angle: 30 }, { type: "trampoline", x: 640, y: 600 }, { type: "ramp", x: 940, y: 400, angle: -30 }]
};
