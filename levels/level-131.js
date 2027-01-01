export default {
  id: "level-131",
  name: "Delfinsprung",
  room: "strand",
  task: "Bring die Metallkugel in den Korb.",
  hint: "Triffst du den Pilz seitlich, geht es zur Seite. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "metalball", id: "kugel", x: 620, y: 120 },
    { type: "spring", x: 600, y: 460, angle: 15 },
    { type: "shelf", x: 980, y: 420, w: 160 },
    { type: "basket", id: "korb", x: 980, y: 420 },
    { type: "star", id: "stern", x: 1120, y: 120 }
  ],
  inventory: [{ type: "bumper", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 2 }],
  goal: { type: "inside", object: "kugel", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "bumper", x: 760, y: 540 }, { type: "spring", x: 900, y: 320, angle: -15 }, { type: "spring", x: 1200, y: 540, angle: -15 }, { type: "trampoline", x: 1040, y: 600 }],
  bonusSolution: [{ type: "bumper", x: 760, y: 540 }, { type: "spring", x: 880, y: 280 }, { type: "spring", x: 1200, y: 540, angle: -15 }, { type: "trampoline", x: 1040, y: 600 }]
};
