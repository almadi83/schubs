export default {
  id: "level-139",
  name: "Treibgut",
  room: "strand",
  task: "Bring die Billardkugel aus der Kiste in den Korb.",
  hint: "Setz die Rutsche unter die fallende Kugel. Das Trampolin wirft zurück, was darauffällt.",
  fixed: [
    { type: "ball", id: "kugel", x: 680, y: 140 },
    { type: "ramp", x: 700, y: 260, angle: 15 },
    { type: "bell", x: 700, y: 480 },
    { type: "bird", x: 980, y: 600, flip: true, pulls: "kiste2" },
    { type: "dispenser", id: "kiste2", x: 860, y: 160 },
    { type: "ball", id: "kugel2", x: 860, y: 140 },
    { type: "basket", id: "korb", x: 260, y: 600 },
    { type: "star", id: "stern", x: 800, y: 360 }
  ],
  inventory: [{ type: "slide", count: 1 }, { type: "trampoline", count: 1 }, { type: "spring", count: 1 }, { type: "turbo", count: 1 }],
  goal: { type: "inside", object: "kugel2", target: "korb" },
  bonus: { type: "star", target: "stern" },
  parPieces: 4,
  solution: [{ type: "slide", x: 620, y: 440, flip: true }, { type: "trampoline", x: 460, y: 600 }, { type: "spring", x: 760, y: 520, angle: -15 }, { type: "turbo", x: 860, y: 460, angle: -15, flip: true }],
  bonusSolution: [{ type: "slide", x: 620, y: 440, flip: true }, { type: "trampoline", x: 460, y: 600 }, { type: "spring", x: 800, y: 520 }, { type: "turbo", x: 860, y: 460, angle: -15, flip: true }]
};
