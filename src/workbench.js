import {
  T,
  studio,
  paint,
  group,
  mesh,
  box,
  tube,
  oval,
  cylinder,
  stone,
  canvasMap,
} from "./studio.js";
const clamp = (v) => Math.max(0, Math.min(1, v));
const pi = Math.PI;
export function workbench(host, pack) {
  const view = studio(8.3, 6.4, 2.78);
  if (!view) return;
  const { scene, cam, canvas, attach, draw } = view;
  cam.position.set(0, 8, 20);
  cam.lookAt(0, 2.78, 0);
  const orange = paint(0xff6818, 0.36),
    navy = paint(0x142435, 0.42),
    steel = paint(0xaabcc7, 0.32, 0.44),
    cream = paint(0xf8f2dc),
    blue = paint(0x2aabf3, 0.24),
    slurry = stone(0xbfbab3),
    wallMix = stone(0xdddcd6),
    black = paint(0x202729);
  const stand = group(scene);
  box(stand, navy, 0, 0.18, 0, 6.06, 0.32, 2.68, 0.083);
  box(stand, steel, 0, 0.359, 0, 5.993, 0.05, 2.6, 0.024);
  for (let i = -25; i <= 25; i++)
    box(
      stand,
      i % 5 ? steel : orange,
      i * 0.11,
      0.19,
      1.345,
      0.018,
      i % 5 ? 0.065 : 0.16,
      0.012,
      0,
    );
  const wall = group(stand, 0, 0.391, -0.58);
  const blocks = group(wall);
  box(blocks, slurry, 0, 1.994, 0, 5.24, 3.96, 0.676, 0.024);
  const brick = [0xca5731, 0xdc6637, 0xbe4822, 0xeb7940, 0xc34a28].map(stone);
  for (let row = 0; row < 8; row++) {
    let x = -2.637;
    for (let i = 0; i < 5 + (row % 2); i++) {
      const w = row % 2 && (i === 0 || i === 5) ? 0.5275 : 1.055;
      box(
        blocks,
        brick[(i * 3 + row * 2) % 5],
        x + w / 2,
        row * 0.5 + 0.25,
        0,
        w - 0.032,
        0.465,
        0.753,
        0.026,
      );
      x += w;
    }
  }
  const slab = box(wall, wallMix, -1.326, 2, 0.02, 2.664, 4, 0.794, 0.025);
  const screen = group(wall, 0, 0, 0.475);
  for (let i = 0; i < 12; i++)
    box(screen, steel, (i - 5.5) * 0.102, 2, 0, 0.024, 4, 0.023, 0);
  for (let i = 0; i < 40; i++)
    box(screen, steel, 0, 0.05 + i * 0.1, 0.018, 1.145, 0.024, 0.024, 0);
  const roll = cylinder(wall, steel, 0, 0, 0.629, 0.164, 1.17);
  roll.rotation.z = pi / 2;
  const plaster = box(wall, wallMix, 0, 2, 0.465, 5.314, 4.03, 0.156, 0.013);
  const brush = group(stand);
  box(brush, orange, 0, 0, 0, 1.34, 0.49, 0.242, 0.084);
  box(brush, navy, 0, 0.667, 0, 0.259, 1.13, 0.223, 0.109);
  box(brush, orange, 0, 1.16, 0, 0.266, 0.228, 0.226, 0.056);
  box(brush, steel, 0, -0.182, 0, 1.38, 0.235, 0.262);
  for (let j = 0; j < 23; j++)
    box(
      brush,
      j % 3 ? cream : paint(0xd99b4a),
      (j - 11) * 0.057,
      -0.567,
      0,
      0.054,
      0.58 + (j % 4) * 0.023,
      0.196,
      0,
    );
  const dust = Array.from({ length: 68 }, (_, i) =>
    oval(stand, slurry, 0, 0, 0, 0.021 + (i % 5) * 0.009, 0.043, 0.039),
  );
  const basin = group(stand, 0, 0.41, 0);
  const vessel = new T.LatheGeometry(
    [
      [0, 0],
      [1.44, 0],
      [1.81, 1.49],
      [1.91, 1.49],
      [1.91, 1.64],
      [1.71, 1.64],
      [1.32, 0.1],
      [0, 0.1],
    ].map((pair) => new T.Vector2(...pair)),
    80,
  );
  mesh(basin, vessel, navy);
  for (const s of [-1, 1])
    box(basin, orange, 1.91 * s, 1.47, 0, 0.56, 0.174, 0.845, 0.068);
  const fluid = paint(0x43bdff, 0.32);
  cylinder(basin, fluid, 0, 1.361, 0, 1.66, 0.08);
  const swirl = group(basin, 0, 1.402, 0);
  for (let i = 1; i <= 3; i++) {
    const ring = mesh(
      swirl,
      new T.TorusGeometry(i * 0.35, 0.027, 8, 48, 5.1),
      steel,
    );
    ring.rotation.x = pi / 2;
    ring.rotation.z = i * 1.9;
  }
  const mixer = group(stand);
  cylinder(mixer, steel, 0, -1.042, 0, 0.059, 2.52);
  cylinder(mixer, black, 0, -0.52, 0, 0.201, 0.55);
  cylinder(mixer, orange, 0, 0, 0, 0.486, 0.891);
  cylinder(mixer, navy, 0, 0.48, 0, 0.45, 0.105);
  for (let j = 0; j < 3; j++)
    cylinder(mixer, navy, 0, 0.146 + j * 0.08, 0, 0.491, 0.032);
  for (const s of [-1, 1]) {
    box(mixer, navy, s * 0.795, 0, 0, 0.83, 0.146, 0.176);
    box(mixer, black, s * 1.17, 0.076, 0, 0.225, 0.95, 0.236, 0.098);
    box(mixer, orange, s * 1.17, 0.47, 0, 0.23, 0.136, 0.244);
  }
  const packet = group(stand);
  const print = canvasMap(400, 500, (ctx) => {
    if (pack) {
      ctx.drawImage(pack, 0, 0, 400, 500);
      return;
    }
    ctx.fillStyle = "white";
    ctx.fillRect(0, 0, 400, 500);
    ctx.fillStyle = "#d92e1c";
    ctx.fillRect(0, 210, 400, 290);
    ctx.fillStyle = "#172533";
    ctx.fillRect(0, 104, 400, 111);
    ctx.fillStyle = "white";
    ctx.font = '900 79px "Barlow Condensed", sans-serif';
    ctx.textAlign = "center";
    ctx.fillText("UNIVERSAL", 200, 187);
    ctx.font = '900 62px "Barlow Condensed", sans-serif';
    ctx.fillText("READY PLASTER", 200, 290);
  });
  box(packet, cream, 0, 0, 0, 1.53, 1.917, 0.632, 0.114);
  mesh(
    packet,
    new T.PlaneGeometry(1.48, 1.87),
    new T.MeshStandardMaterial({ map: print }),
    0,
    0,
    0.317,
  );
  const stream = Array.from({ length: 68 }, (_, i) =>
    oval(stand, slurry, 0, 0, 0, 0.037 + (i % 5) * 0.008, 0.087, 0.061),
  );
  const trowel = group(stand);
  box(trowel, steel, 0, 0, 0, 1.751, 1.076, 0.085, 0.04);
  for (const s of [-1, 1])
    box(trowel, navy, 0.489 * s, 0, 0.219, 0.114, 0.148, 0.376);
  box(trowel, orange, 0, 0, 0.435, 1.22, 0.279, 0.265, 0.116);
  for (let i = -3; i <= 3; i++)
    box(trowel, navy, i * 0.096, 0, 0.438, 0.026, 0.285, 0.269, 0.014);
  const clock = group(stand, 0, 2.461, 0.21);
  for (const [mat, r, z] of [
    [navy, 1.364, 0],
    [orange, 1.266, 0.11],
    [cream, 1.153, 0.18],
  ]) {
    cylinder(clock, mat, 0, 0, z, r, 0.163).rotation.x = pi / 2;
  }
  for (let i = 0; i < 12; i++) {
    const tick = group(clock);
    tick.rotation.z = (pi * i) / 6;
    box(tick, navy, 0, 0.97, 0.284, 0.054, 0.146, 0.048);
  }
  const hands = [0, 1].map((i) => {
    const g = group(clock);
    box(
      g,
      i ? orange : navy,
      0,
      i ? 0.37 : 0.227,
      0.331 + i * 0.051,
      0.077,
      i ? 0.87 : 0.626,
      0.068,
    );
    return g;
  });
  oval(clock, navy, 0, 0, 0.432, 0.105, 0.105, 0.072);
  let tilt = 0,
    previous = 0,
    current = 0.1;
  function display(index, t) {
    previous = index;
    current = t;
    stand.rotation.y = -0.405 + 0.21 * t + tilt;
    wall.visible = ![2, 4].includes(index);
    slab.visible = screen.visible = roll.visible = index === 1;
    brush.visible = index === 0;
    clock.visible = index === 5;
    trowel.visible = index === 3 || index === 4;
    plaster.visible = index === 3 || index === 5;
    basin.visible = index === 2 || index === 4;
    mixer.visible = packet.visible = index === 2;
    const sweep = clamp(t * 1.32);
    brush.position.set(
      -1.887 * Math.cos(sweep * pi * 3),
      4.14 - sweep * 2.71,
      0.329,
    );
    brush.rotation.z = 0.42 * Math.sin(sweep * pi * 3);
    const water = t > 0.747;
    dust.forEach((p, i) => {
      const n = ((i * 37) % 71) / 71;
      p.visible = index === 0 && (water || n > sweep);
      p.material = water ? blue : slurry;
      p.position.set(
        ((i * 17) % 67) / 14 - 2.32,
        water ? 4.33 - 3.72 * ((n + t * 3) % 1) : 3.69 - n * 2.79,
        water ? 0.72 - clamp((t - 0.747) * 4) : -0.143,
      );
    });
    screen.scale.y = Math.max(0.02, t);
    roll.position.y = t * 4;
    const edge = clamp(t * 1.08);
    plaster.scale.x = index === 3 ? Math.max(0.003, edge) : 1;
    plaster.position.x = (plaster.scale.x - 1) * 2.657;
    if (index === 3) {
      trowel.position.set(
        -2.49 + edge * 4.99,
        2.4 + Math.sin(5 * pi * edge) * 1.54,
        0.04,
      );
      trowel.rotation.set(0, 0.12, -0.21 * Math.cos(edge * 5 * pi));
    } else {
      trowel.position.set(0.145, 2.796 + 0.573 * Math.cos(t * 4 * pi), 0);
      trowel.rotation.set(-0.4, 0.134, t + 0.38);
    }
    fluid.color
      .set(0x40bfff)
      .lerp(new T.Color(0x9b9286), index === 2 ? clamp(t * 2.38) : 0);
    swirl.rotation.y = t * 18;
    mixer.position.set(
      0.92 - 0.73 * t,
      4.022 + 0.081 * Math.sin(19 * t),
      0.016,
    );
    mixer.rotation.z = -0.23 + 0.16 * Math.sin(12 * t);
    packet.position.set(-2.26, 4.146 + 0.38 * t, 0.083);
    packet.rotation.z = 0.97 + 0.471 * Math.sin(t * pi);
    stream.forEach((p, i) => {
      p.visible = (index === 2 && t < 0.642) || index === 4;
      const u = (i / 68 + t * 2.8) % 1;
      if (index === 2) {
        p.material = slurry;
        p.position.set(
          -1.033 + 0.26 * Math.sin(i * 13),
          3.948 - u * 2.096,
          0.18 * Math.cos(27 * i),
        );
      } else {
        p.material = blue;
        p.position.set(
          1.313 * Math.sin(i * 9),
          1.788 + u * (1 - u) * 3.782,
          0.996 * Math.cos(i * 9),
        );
      }
    });
    hands[0].rotation.z = -pi * (t * 2 + 0.5);
    hands[1].rotation.z = -pi * t * 14;
    draw();
  }
  canvas.setAttribute("aria-hidden", "true");
  let lastX;
  canvas.onpointerdown = (e) => {
    lastX = e.clientX;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (lastX == null) return;
    tilt = T.MathUtils.clamp(tilt + (e.clientX - lastX) * 0.008, -0.64, 1.22);
    lastX = e.clientX;
    display(previous, current);
  };
  canvas.onlostpointercapture = () => {
    lastX = null;
  };
  canvas.onwebglcontextlost = () => host.classList.remove("solid");
  host.classList.add("solid");
  attach(host);
  return display;
}
