import { batchRigid } from "./batch.js";
import { T, studio, group, box, mesh, canvasMap, paint } from "./studio.js";

import { surfaces } from "./surfaces.js";
async function prepare() {
  if (typeof OffscreenCanvas !== "function" || typeof Worker !== "function")
    return surfaces();
  let worker;
  try {
    worker = new Worker(new URL("./surfaces.worker.js", import.meta.url), {
      type: "module",
    });
    return await new Promise((resolve, reject) => {
      worker.onmessage = (e) => resolve(e.data);
      worker.onerror = reject;
      worker.onmessageerror = reject;
      worker.postMessage(null);
    });
  } catch {
    return surfaces();
  } finally {
    worker?.terminate();
  }
}
function mapped(bitmap) {
  // Draw bitmap data once so CanvasTexture keeps the original WebGL UV orientation.
  return canvasMap(bitmap.width, bitmap.height, (ctx) => {
    ctx.drawImage(bitmap, 0, 0);
    bitmap.close?.();
  });
}
function texture(map, matte) {
  return new T.MeshStandardMaterial({
    map,
    bumpMap: map,
    bumpScale: matte ? 0.055 : 0.007,
    roughness: matte ? 0.91 : 0.25,
  });
}
export async function samples(host, reduce) {
  const stage = studio(8, 7.45, 2.36, { budget: 480000, shadowSize: 512 });
  if (!stage) return;
  const { scene, cam, attach, draw, canvas } = stage;
  cam.position.set(0, 14.4, 18);
  cam.lookAt(0, 2.36, 0);
  const root = group(scene, 0, 2.58, 0);
  const maps = (await prepare()).map(mapped);
  const [concrete, cement, plaster, terracotta, ceramic, graphite] = maps
    .slice(0, 6)
    .map((map, i) => texture(map, i < 4));
  const strokes = maps[6];
  const models = [[], [], []];
  function layer(i, y) {
    const part = group(root);
    models[i].push({ part, y });
    return part;
  }
  function board(part, material, thickness, w = 4.4) {
    return box(part, material, 0, 0, 0, w, thickness, w, 0.024);
  }
  const wall = layer(0, -0.67);
  board(wall, cement, 0.88, 4.34);
  for (let row = 0; row < 5; row++) {
    let x = -2.2;
    for (let i = 0; i < 3 + (row % 2); i++) {
      const width = (4.4 / 3) * (row % 2 && (i === 0 || i === 3) ? 0.5 : 1);
      box(
        wall,
        terracotta,
        x + width / 2,
        0,
        -1.76 + row * 0.88,
        width - 0.036,
        0.945,
        0.84,
        0.033,
      );
      x += width;
    }
  }
  board(layer(0, -0.019), concrete, 0.32);
  const skim = layer(0, 0.267);
  board(skim, plaster, 0.233);
  // The last pass leaves faint, overlapping arcs on the freshly plastered face.
  const skin = mesh(
    skim,
    new T.PlaneGeometry(4.34, 4.34),
    new T.MeshStandardMaterial({
      map: strokes,
      bumpMap: strokes,
      bumpScale: 0.02,
    }),
    0,
    0.118,
    0,
  );
  skin.rotation.x = -Math.PI / 2;
  board(layer(1, -0.61), concrete, 0.78);
  const bed = layer(1, -0.062);
  board(bed, cement, 0.315);
  const ridges = group(bed);
  for (let j = 0; j < 25; j++)
    box(
      ridges,
      cement,
      -2.106 + j * 0.1755,
      0.19,
      0,
      0.109,
      0.179,
      4.388,
      0.032,
    );
  const top = layer(1, 0.372);
  board(top, ceramic, 0.165);
  board(layer(2, -0.597), concrete, 0.81);
  board(layer(2, -0.065), cement, 0.248);
  const joint = layer(2, 0.202);
  box(joint, terracotta, 0, 0, 0, 0.086, 0.274, 4.395, 0.008);
  box(joint, terracotta, 0, 0, 0, 4.395, 0.274, 0.086, 0.008);
  const tiles = layer(2, 0.209);
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      const tile = box(
        tiles,
        graphite,
        x * 1.123,
        0,
        z * 1.123,
        2.155,
        0.303,
        2.155,
        0.023,
      );
      if (x === z) tile.rotation.y = Math.PI / 2;
    }
  let spin = 0,
    tilt = 0,
    frame = 0,
    current = -1,
    spread = 0.3,
    goal = 0.3,
    turn = 0,
    drag;
  batchRigid(wall, ridges, joint);
  const scratch = new T.Vector3();
  const captions = [
    ["Brickwork", "Plaster coat", "Smooth finish"],
    ["Base", "Adhesive ridges", "Ceramic tile"],
    ["Base", "Adhesive", "Grout", "Tile"],
  ];
  const notes = document.createElement("div");
  notes.className = "notes";
  host.append(notes);
  function identify() {
    notes.replaceChildren();
    captions[current].forEach((label) => {
      const el = document.createElement("span");
      el.textContent = label;
      notes.append(el);
    });
  }
  function annotate() {
    if (!notes.classList.contains("on")) return;
    const width = host.clientWidth,
      height = host.clientHeight;
    const widths = Array.from(notes.children, (el) => el.offsetWidth);
    for (const [j, el] of [...notes.children].entries()) {
      const { part } = models[current][j];
      const right = j % 2 === 1;
      // Choose a visible point on the cross joint as the slab rotates.
      if (current === 2 && j === 2) {
        let best = -Infinity;
        for (const [x, z] of [
          [0, 1.7],
          [0, -1.7],
          [1.7, 0],
          [-1.7, 0],
        ]) {
          const test = new T.Vector3(x, 0, z).applyQuaternion(root.quaternion);
          const score = test.z - test.x * 0.48;
          if (score > best) {
            best = score;
            scratch.set(x, 0.13, z);
          }
        }
      } else scratch.set(0, 0, 0);
      part.localToWorld(scratch);
      scratch.project(cam);
      const y = ((1 - scratch.y) * height) / 2;
      const center = ((1 + scratch.x) * width) / 2;
      const side =
        current === 2 && j === 2 ? 24 : Math.min(width * 0.21, height * 0.25);
      el.style.top = y + "px";
      el.style.left =
        (right
          ? Math.min(width - widths[j], center + side)
          : Math.max(widths[j], center - side)) + "px";
      el.className = right ? "east" : "west";
    }
  }
  let step = null;
  function install(value) {
    current = 1;
    step = value;
    tilt = (step - 2.5) * 0.22;
    request();
  }
  function layTile(p) {
    const phase = (a, b) => T.MathUtils.smoothstep(p, a, b);
    const coat = phase(2, 2.69),
      press = phase(3, 3.55),
      lift = phase(3.6, 3.8) - phase(3.8, 4);
    bed.visible = coat > 0;
    bed.scale.set(Math.max(0.001, coat), 1, 1);
    bed.position.set(-2.2 * (1 - bed.scale.x), -0.062, 0);
    ridges.scale.y = 1 - press;
    ridges.position.y = 0.1575 * press;
    ridges.visible = press < 1;
    const reveal = phase(2.68, 2.99);
    top.visible = reveal > 0;
    top.scale.setScalar(reveal);
    top.position.y = 0.178 + 1.34 * (1 - press) + lift * 0.72;
    top.position.x =
      (1 - press) * 0.32 + Math.sin(phase(3, 3.7) * Math.PI * 2) * 0.145;
    top.rotation.z = 0.1 * (1 - press) - lift * 0.11;
  }
  let lastFrame = 0;
  const hero = document.querySelector(".vista");
  let economy = false;
  function paintFrame(now) {
    if (hero?.limited && !economy) {
      economy = true;
      stage.limitPixels(146000);
    }
    frame = 0;
    const delta = Math.min(50, now - lastFrame) / 1000;
    lastFrame = now;
    spread = reduce ? goal : T.MathUtils.damp(spread, goal, 21, delta);
    turn *= reduce ? 0 : Math.exp(-12 * delta);
    root.rotation.y = -0.61 + spin + turn + tilt;
    root.rotation.x = 0.045 + Math.abs(turn) * 0.1;
    for (const [i, parts] of models.entries()) {
      for (const [j, { part, y }] of parts.entries()) {
        part.visible = i === current;
        if (!part.visible) continue;
        const offset = i === 2 ? [-1, -0.31, 0.35, 1.11][j] : j - 1;
        part.position.y = y + spread * offset + Math.abs(turn) * offset * 0.27;
        if (i === 2 && j === 3)
          part.children.forEach((tile, k) => {
            scratch.set(k < 2 ? -1 : 1, 0, k % 2 ? 1 : -1);
            tile.position.copy(scratch).multiplyScalar(1.123 + spread * 0.194);
          });
      }
    }
    if (step !== null) layTile(step);
    draw();
    annotate();
    if (Math.abs(spread - goal) > 0.002 || Math.abs(turn) > 0.002) request();
  }
  function request() {
    if (!frame) frame = requestAnimationFrame(paintFrame);
  }
  function update(value, opened) {
    const index = Math.min(2, Math.floor(value)),
      pct = value - index;
    if (index !== current) {
      // Preserve the visible angle when crossing a product boundary in either direction.
      turn =
        current === -1 || reduce
          ? 0
          : T.MathUtils.clamp(turn + tilt - 1.38 * (pct - 0.5), -1.38, 1.38);
      lastFrame = performance.now();
      current = index;
      identify();
    }

    notes.classList.toggle("on", opened);
    goal = opened ? 1.19 : 0.08 + 0.86 * Math.sin(Math.PI * pct);
    tilt = reduce ? 0 : 1.38 * (pct - 0.5);
    request();
  }
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = e.clientX;
  };
  canvas.onpointermove = (e) => {
    if (drag == null) return;
    spin += (e.clientX - drag) * 0.011;
    drag = e.clientX;
    request();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.tabIndex = 0;
  canvas.setAttribute(
    "aria-label",
    "Rotate the material sample with the left and right arrows",
  );
  canvas.onkeydown = (e) => {
    if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
      e.preventDefault();
      spin += e.key === "ArrowLeft" ? -0.33 : 0.33;
      request();
    }
  };
  canvas.onwebglcontextlost = () => {
    host.classList.remove("loaded");
    const separate = document.querySelector("#separate");
    if (separate) separate.hidden = true;
    canvas.hidden = true;
    if (host.querySelector("img")) host.querySelector("img").hidden = false;
  };
  attach(host);
  new ResizeObserver(request).observe(host);
  return { update, install };
}
