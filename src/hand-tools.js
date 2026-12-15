import { box, group, paint, cylinder } from "./studio.js";

// Tools are carried by the wrist so they follow the same turn and lift as the glove.
export function kit(arm) {
  const grip = group(arm, 1.166, 0.155, 0.14);
  const steel = paint(0xc5d2db, 0.32, 0.54),
    rubber = paint(0x272426),
    orange = paint(0xff7000),
    foam = paint(0x3c4447);
  const tools = [0, 1, 2].map((i) => {
    const tool = group(grip, 0, 0, 0);
    const width = i === 2 ? 1.52 : 1.92;
    const handle = cylinder(tool, rubber, 0.12, 0.09, 0, 0.123, 1.12);
    handle.rotation.z = Math.PI / 2;
    for (const side of [-1, 1]) {
      const x = 0.12 + 0.51 * side;
      cylinder(tool, orange, x, 0.09, 0, 0.141, 0.09).rotation.z = Math.PI / 2;
      box(tool, steel, x, 0.34, 0, 0.11, 0.5, 0.14);
    }
    box(tool, steel, 0.12, 0.61, 0, width, 0.094, 0.84, 0.024);
    if (i === 1)
      for (let n = 0; n < 10; n++)
        box(tool, steel, -0.78 + n * 0.2, 0.61, 0.51, 0.104, 0.094, 0.2, 0.01);
    if (i === 2) box(tool, foam, 0.12, 0.74, 0, width, 0.22, 0.86);
    tool.rotation.x = 0.72;
    tool.rotation.z = 0.14;
    tool.visible = false;
    return tool;
  });
  return (index, size) => {
    grip.scale.setScalar(size);
    tools.forEach((t, i) => (t.visible = i === index && size > 0.01));
  };
}
