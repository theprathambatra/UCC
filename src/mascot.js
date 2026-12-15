import {
  T,
  studio,
  paint,
  mesh,
  box,
  group,
  oval,
  tube,
  cylinder,
  stone,
  canvasMap,
} from "./studio.js";

export function buildWorker(scene, logo) {
  const worker = group(scene, -1.06, 0, 0);
  const stoneMix = stone(0xc5b8a7),
    black = paint(0x191718, 0.48),
    rubber = paint(0x272327),
    orange = paint(0xff7606, 0.28),
    gold = paint(0xff990d, 0.47),
    leather = paint(0x884018),
    tan = paint(0xc2671c, 0.54),
    steel = paint(0xb1aea4, 0.3, 0.58),
    white = paint(0xfffafa, 0.32);
  const upper = group(worker, 0, 2.68, 0);
  box(upper, stoneMix, 0, 1.15, 0, 2.21, 3.41, 1.48, 0.19);
  const face = group(upper, 0, 0, 0.737);
  const eyes = [],
    pupils = [];
  for (const s of [-1, 1]) {
    const eye = group(face, 0.41 * s, 2.08, 0);
    eyes.push(eye);
    oval(eye, paint(0x655044), 0, 0.012, 0, 0.309, 0.386, 0.071);
    oval(eye, white, 0, 0, 0.032, 0.286, 0.36, 0.148);
    const pupil = group(eye, -s * 0.035, -0.025, 0.159);
    pupils.push(pupil);
    oval(pupil, paint(0x71350b, 0.22), 0, 0, 0, 0.166, 0.206, 0.054);
    oval(pupil, black, 0, 0.014, 0.029, 0.124, 0.164, 0.049);
    oval(pupil, white, 0.063, 0.1, 0.08, 0.04, 0.047, 0.02);
    oval(pupil, white, -0.052, -0.075, 0.075, 0.016, 0.016, 0.011);
    const brow = [
      [0.22 * s, 2.62, 0.06],
      [0.37 * s, 2.685, 0.07],
      [0.55 * s, 2.65, 0.07],
      [0.666 * s, 2.56, 0.052],
    ];
    tube(face, black, brow, 0.057);
    for (const q of [brow[0], brow[3]])
      oval(face, black, ...q, 0.057, 0.057, 0.057);
  }
  function lip(color, y, z, w, top, bottom) {
    const sh = new T.Shape();
    sh.moveTo(-w, 0);
    sh.quadraticCurveTo(0, -top, w, 0);
    sh.bezierCurveTo(w * 0.8, -bottom, -w * 0.8, -bottom, -w, 0);
    mesh(
      face,
      new T.ExtrudeGeometry(sh, {
        depth: 0.012,
        bevelSegments: 3,
        bevelThickness: 0.009,
        bevelSize: 0.009,
      }),
      paint(color),
      0,
      y,
      z,
    );
  }
  lip(0x50372e, 1.595, 0.005, 0.632, 0.185, 0.77);
  lip(0x180e10, 1.562, 0.029, 0.592, 0.174, 0.694);
  lip(0xfff8ed, 1.525, 0.054, 0.507, 0.157, 0.29);
  oval(face, paint(0xee3440), 0, 1.125, 0.063, 0.219, 0.064, 0.013);
  // Hard hat dome, rolled brim, raised moulded ridges and rear adjuster.
  const hat = group(upper, 0, 2.805, 0);
  mesh(
    hat,
    new T.SphereGeometry(1, 56, 28, 0, Math.PI * 2, 0, Math.PI / 2),
    orange,
  ).scale.set(1.14, 1.025, 0.985);
  cylinder(hat, orange, 0, 0.047, 0, 1.165, 0.15, 1.19).scale.z = 0.88;
  oval(hat, orange, 0, 0, 0.13, 1.257, 0.08, 1.191);
  for (const s of [-1, 0, 1]) {
    const line = [];
    for (let i = 0; i <= 22; i++) {
      let a = (Math.PI * i) / 22,
        b = s * 0.49;
      line.push([
        b,
        (1 - b * b * 0.78) ** 0.5 * Math.sin(a) * 1.02,
        0.976 * (1 - b * b * 0.78) ** 0.5 * Math.cos(a),
      ]);
    }
    tube(hat, orange, line, s ? 0.044 : 0.081);
  }
  box(hat, black, 0, -0.1, -0.825, 1.09, 0.156, 0.12);
  cylinder(hat, rubber, 0, -0.106, -0.917, 0.14, 0.109).rotation.x =
    Math.PI / 2;
  box(hat, steel, 0, -0.106, -0.978, 0.15, 0.039, 0.016);
  // Rear identification stencil
  const decal = canvasMap(512, 410, (ctx) => {
    ctx.drawImage(logo, 126, 10, 260, 238);
    ctx.textAlign = "center";
    ctx.fillStyle = "#30251e";
    ctx.font = '900 76px "Barlow Condensed", sans-serif';
    ctx.fillText("UNIVERSAL", 256, 323);
    ctx.font = "bold 28px sans-serif";
    ctx.fillText("SINCE 1999", 256, 372);
  });
  const badge = mesh(
    upper,
    new T.PlaneGeometry(1.48, 1.185),
    new T.MeshStandardMaterial({
      map: decal,
      transparent: true,
      depthWrite: false,
    }),
    0,
    1.76,
    -0.743,
  );
  badge.rotation.y = Math.PI;
  badge.castShadow = false;
  box(upper, leather, 0, 0.36, 0, 2.34, 0.397, 1.61, 0.148);
  box(upper, steel, 0, 0.36, 0.842, 0.536, 0.49, 0.12, 0.04);
  box(upper, leather, 0, 0.36, 0.906, 0.398, 0.342, 0.03);
  box(upper, steel, 0.17, 0.36, 0.94, 0.225, 0.038, 0.049);
  for (const s of [-1, 1]) {
    for (const [x, z, a] of [
      [s * 0.735, 0.864, 0],
      [1.18 * s, 0, (s * Math.PI) / 2],
      [s * 0.69, -0.852, Math.PI],
    ]) {
      const pouch = group(upper, x, 0.31, z);
      pouch.rotation.y = a;
      box(pouch, leather, 0, 0, 0, 0.458, 0.673, 0.252, 0.072);
      box(pouch, tan, 0, 0.126, 0.09, 0.46, 0.287, 0.168, 0.055);
      box(pouch, leather, 0, 0.036, 0.178, 0.153, 0.205, 0.054);
      oval(pouch, steel, 0, 0.013, 0.218, 0.045, 0.046, 0.023);
    }
    box(upper, tan, s * 0.362, 0.364, -0.82, 0.13, 0.471, 0.076);
    const leg = group(worker, 0.65 * s, 0, 0);
    cylinder(leg, stoneMix, 0, 1.767, 0, 0.395, 1.46, 0.309).rotation.z =
      0.1 * s;
    box(leg, stoneMix, -s * 0.07, 2.403, 0, 1.035, 0.608, 1.375, 0.2);
    const boot = group(leg, 0.101 * s, 0, 0);
    boot.rotation.y = 0.26 * s;
    box(boot, black, 0, 0.173, 0.213, 0.91, 0.235, 1.568, 0.115);
    for (let j = 0; j < 7; j++)
      box(
        boot,
        rubber,
        0,
        0.065,
        -0.438 + j * 0.221,
        0.889,
        0.113,
        0.136,
        0.024,
      );
    box(boot, tan, 0, 0.466, 0.226, 0.894, 0.557, 1.501, 0.237);
    oval(boot, tan, 0, 0.519, 0.621, 0.448, 0.31, 0.438);
    box(boot, tan, 0, 0.868, -0.086, 0.81, 0.986, 0.887, 0.202);
    box(boot, rubber, 0, 1.255, -0.106, 0.879, 0.238, 0.903, 0.107);
    box(boot, tan, 0, 1.139, 0.356, 0.551, 0.498, 0.153, 0.083);
    box(boot, black, 0, 1.264, 0.442, 0.298, 0.096, 0.032);
    box(boot, leather, 0, 0.833, -0.532, 0.164, 0.736, 0.065);
    for (let j = 0; j < 3; j++)
      for (const sign of [-1, 1]) {
        const y = 0.786 + j * 0.126,
          z = 0.551 - j * 0.061;
        oval(boot, steel, 0.229 * sign, y, z, 0.053, 0.057, 0.057);
        tube(
          boot,
          black,
          [
            [0.23 * sign, y, z + 0.052],
            [0, y + 0.045, z + 0.103],
            [-0.23 * sign, y + 0.121, z],
          ],
          0.023,
        );
      }
  }
  const arms = [];
  for (const s of [-1, 1]) {
    const arm = group(upper, s * 1.0, 1.328, 0);
    arms.push(arm);
    const elbow = [s * 0.64, -0.16, 0.095],
      wrist = s < 0 ? [-0.62, 0.015, 0.99] : [1.166, 0.155, 0.12];
    tube(arm, stoneMix, [[0, 0, 0], elbow, wrist], 0.281);
    oval(arm, stoneMix, ...elbow, 0.286, 0.286, 0.286);
    const glove = group(arm, ...wrist);
    if (s < 0) {
      cylinder(glove, leather, 0, -0.141, -0.174, 0.382, 0.214).rotation.x =
        Math.PI / 2;
      oval(glove, black, 0, 0.008, 0.045, 0.38, 0.477, 0.35);
      for (let i = 0; i < 3; i++)
        oval(glove, gold, 0.137, 0.245 - i * 0.225, 0.308, 0.264, 0.13, 0.191);
      oval(glove, gold, -0.096, 0.497, 0.149, 0.151, 0.358, 0.148).rotation.z =
        0.22;
    } else {
      cylinder(glove, leather, -0.193, -0.015, 0, 0.302, 0.19).rotation.z =
        Math.PI / 2;
      oval(glove, black, 0.121, 0.003, 0, 0.45, 0.255, 0.46);
      for (let i = 0; i < 4; i++) {
        const x = i * 0.208 - 0.183;
        oval(glove, gold, x, -0.076, 0.36, 0.119, 0.155, 0.332);
        oval(glove, gold, x, -0.251, 0.623, 0.119, 0.239, 0.128);
      }
      oval(glove, gold, 0.321, -0.127, -0.379, 0.177, 0.17, 0.221);
    }
  }
  return { worker, upper, arms, eyes, pupils, hat };
}

function makeBag(scene, art) {
  const bag = group(scene, 1.817, 2.064, 0.095);
  const geo = new T.BoxGeometry(2.5, 4.095, 1.15, 40, 42, 8);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i) / 1.25,
      y = pos.getY(i) / 2.048,
      z = pos.getZ(i) / 0.575;
    const seam = Math.abs(y) ** 8;
    pos.setX(i, x * (1.213 + 0.173 * seam + 0.026 * Math.sin(y * 8)));
    pos.setZ(
      i,
      z *
        ((0.709 - 0.29 * x ** 6) * (1 - 0.97 * seam) +
          0.014 * Math.sin(21 * x + 13 * y) +
          0.033 * seam * Math.cos(52 * x)),
    );
  }
  geo.computeVertexNormals();
  const grey = paint(0xafaead),
    red = paint(0xe12321),
    paper = paint(0xfffdfa);
  const front = canvasMap(470, 810, (ctx) => {
    ctx.drawImage(art, 369, 281, 231, 386, 0, 49, 470, 761);
    ctx.fillStyle = "#faf9f8";
    ctx.fillRect(0, 0, 470, 49);
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = "#dedad7";
      ctx.fillRect(0, i * 6, 470, 2);
    }
  });
  mesh(bag, geo, [
    grey,
    grey,
    paper,
    red,
    new T.MeshStandardMaterial({ map: front }),
    paper,
  ]);
  return bag;
}
export async function mount(host, button, reduce) {
  const view = studio(7.48, 7.48, 3.31);
  if (!view) return;
  const { scene, canvas, attach, draw } = view;
  const art = host.querySelector("img"),
    logo = document.querySelector(".brand img");
  await Promise.all([art.decode(), logo.decode(), document.fonts.ready]);
  const { worker, upper, eyes, pupils, arms } = buildWorker(scene, logo);
  const bag = makeBag(scene, art);
  const rig = group(scene, 0, 3.31, 0);
  rig.add(worker);
  worker.position.y = -3.31;
  const dialog = document.querySelector("#viewer");
  const stage = dialog.querySelector(".turntable");
  const zoom = dialog.querySelector("input");
  const inspect = document.querySelector("#inspect");
  inspect.hidden = false;
  let pitch = 0;
  function resetCamera() {
    view.cam.zoom = +zoom.value;
    view.cam.updateProjectionMatrix();
    wake();
  }
  zoom.oninput = resetCamera;
  inspect.onclick = () => {
    dialog.showModal();
    document.documentElement.classList.add("inspecting");
    bag.visible = false;
    scroll = 0;
    pitch = 0;
    yaw = 0;
    zoom.value = 1;
    resetCamera();
    turn(0);
    attach(stage, 5.94);
    canvas.focus({ preventScroll: true });
  };
  dialog.querySelector(".dismiss").onclick = () => dialog.close();
  dialog.onclose = () => {
    document.documentElement.classList.remove("inspecting");
    bag.visible = true;
    pitch = 0;
    zoom.value = 1;
    resetCamera();
    turn(0);
    yaw = 0;
    attach(host);
    window.dispatchEvent(new Event("scroll"));
    inspect.focus({ preventScroll: true });
  };
  dialog.querySelectorAll("[data-angle]").forEach(
    (b) =>
      (b.onclick = () => {
        const desired = (Number(b.dataset.angle) * Math.PI) / 180;
        pitch = 0;
        turn(desired + tau * Math.round((yaw - desired) / tau));
      }),
  );
  attach(host);
  art.hidden = true;
  button.hidden = false;
  canvas.tabIndex = 0;
  canvas.setAttribute("role", "group");
  canvas.setAttribute(
    "aria-label",
    "3D Universal mascot. Drag horizontally or use the left and right arrows to turn. Home returns to the front.",
  );
  let yaw = 0,
    target = 0,
    drag = null,
    velocity = 0,
    scroll = 0,
    raf = 0,
    last = 0,
    gaze = 0,
    blink = 0;
  const tau = 2 * Math.PI;
  function update(time) {
    raf = 0;
    const dt = Math.min(0.05, (time - last) / 1000);
    last = time;
    if (!drag) {
      target += velocity * dt;
      velocity *= Math.exp(-6 * dt);
    }
    const angle = target + scroll * tau;
    yaw += (angle - yaw) * (reduce ? 1 : 1 - Math.exp(-(drag ? 32 : 13) * dt));
    const halfTurn = Math.abs(Math.sin(yaw / 2)),
      lift = Math.min(1, halfTurn * 5);
    worker.rotation.y = yaw + (dialog.open ? 0 : 0.065);
    rig.rotation.x = pitch;
    if (dialog.open) {
      for (const b of dialog.querySelectorAll("[data-angle]")) {
        b.setAttribute(
          "aria-pressed",
          Math.cos(yaw - (Number(b.dataset.angle) * Math.PI) / 180) > 0.994,
        );
      }
    }
    worker.position.x = dialog.open ? 0 : -1.06 + 0.29 * halfTurn ** 3;
    worker.position.y = -3.31 + 0.085 * Math.sin(scroll * Math.PI);
    upper.rotation.z = -0.052 * Math.sin(scroll * tau);
    arms[1].rotation.z =
      (dialog.open ? 0.06 : 0.32 * lift) +
      0.24 * Math.sin(Math.PI * scroll) ** 2;
    arms[0].rotation.z = -0.26 * Math.sin(scroll * Math.PI) ** 2;
    bag.rotation.y = -0.065 - 0.16 * Math.sin(scroll * Math.PI);
    bag.position.x = 1.817 + lift * 0.186;
    for (const eye of eyes) eye.scale.y = 1 - 0.93 * blink;
    for (const [i, p] of pupils.entries())
      p.position.x = (i ? -0.035 : 0.035) + gaze * 0.048;
    draw();
    if (Math.abs(angle - yaw) > 0.001 || Math.abs(velocity) > 0.004) wake();
  }
  function wake() {
    if (!raf) raf = requestAnimationFrame(update);
  }
  function turn(n) {
    velocity = 0;
    target = n;
    wake();
  }
  button.onclick = () =>
    turn((Math.round(target / (Math.PI / 2) + 1) * Math.PI) / 2);
  canvas.onkeydown = (e) => {
    if (["ArrowRight", "ArrowLeft", "Home"].includes(e.key)) {
      e.preventDefault();
      turn(
        e.key === "Home"
          ? -scroll * tau
          : target + ((e.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 2,
      );
    }
  };
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    velocity = 0;
    drag = { x: e.clientX, y: e.clientY, time: e.timeStamp, v: 0 };
  };
  canvas.onpointermove = (e) => {
    if (drag) {
      const step = ((e.clientX - drag.x) * tau) / canvas.clientWidth;
      if (dialog.open)
        pitch = T.MathUtils.clamp(
          pitch + (e.clientY - drag.y) * 0.005,
          -0.54,
          0.61,
        );
      drag.y = e.clientY;
      drag.v = (step * 1000) / Math.max(12, e.timeStamp - drag.time);
      drag.x = e.clientX;
      drag.time = e.timeStamp;
      target += step;
      wake();
    } else if (!reduce) {
      gaze = (2 * e.offsetX) / canvas.clientWidth - 1;
      wake();
    }
  };
  canvas.onlostpointercapture = (e) => {
    if (drag && !reduce && e.timeStamp - drag.time < 90)
      velocity = T.MathUtils.clamp(drag.v, -4, 4);
    drag = null;
    wake();
  };
  if (!reduce) {
    const sync = () => {
      if (dialog.open) return;
      const r = host.parentElement.getBoundingClientRect();
      const next = T.MathUtils.clamp(
        (scrollY - Math.max(0, r.top + scrollY - innerHeight * 0.22)) /
          (r.height * 0.84),
        0,
        1,
      );
      if (next !== scroll) {
        scroll = next;
        wake();
      }
    };
    addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    sync();
    setInterval(() => {
      if (document.hidden || host.getBoundingClientRect().bottom < 0) return;
      blink = 1;
      wake();
      setTimeout(() => {
        blink = 0;
        wake();
      }, 118);
    }, 4800);
  }
  canvas.onwebglcontextlost = () => {
    canvas.hidden = true;
    art.hidden = false;
    button.hidden = true;
    inspect.hidden = true;
    dialog.close();
  };
  wake();
}
