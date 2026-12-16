import * as T from "three";
import { gsap } from "gsap";
const W = 1672,
  H = 941;
const TAU = Math.PI * 2;
// Build four solids in the photograph's projection. Each cross-section specifies
// the two front corners and their corresponding back corners in pixel coordinates.
const topL = [
  [863, 205, 998, 153, 942, 260, 1085, 211],
  [855, 395, 993, 357, 943, 453, 1085, 405],
];
const topR = [
  [1241, 105, 1416, 31, 1337, 188, 1517, 128],
  [1241, 298, 1424, 236, 1341, 372, 1529, 315],
];
function arc(a, b, c, d) {
  return Array.from({ length: 33 }, (_, i) =>
    a.map((v, j) => {
      const t = i / 32,
        u = 1 - t;
      return (
        u * u * u * v +
        3 * u * u * t * b[j] +
        3 * u * t * t * c[j] +
        t * t * t * d[j]
      );
    }),
  );
}
const lowerL = [
  topL[1],
  ...arc(
    [846, 551, 992, 518, 939, 598, 1086, 481],
    [847, 699, 988, 587, 943, 737, 1085, 582],
    [963, 789, 1055, 620, 1040, 830, 1147, 616],
    [1108, 790, 1118, 622, 1169, 825, 1190, 653],
  ),
];
const lowerR = [
  [1108, 790, 1118, 622, 1169, 825, 1190, 653],
  ...arc(
    [1108, 790, 1118, 622, 1169, 825, 1190, 653],
    [1293, 786, 1181, 622, 1411, 825, 1335, 715],
    [1431, 649, 1241, 550, 1544, 664, 1354, 602],
    [1429, 478, 1241, 460, 1541, 478, 1354, 510],
  ).slice(1),
  [1424, 236, 1241, 298, 1529, 315, 1341, 372],
];
function section(rows, material, side) {
  const points = [],
    uv = [],
    geo = new T.BufferGeometry();
  const origin = new T.Vector3();
  const at = (r, k) => new T.Vector3(r[k * 2], -r[k * 2 + 1], k > 1 ? -164 : 0);
  function quad(a, b, c, d, texture = true) {
    const corners = [a, b, c, d];
    for (const i of [0, 1, 2, 0, 2, 3]) {
      const p = corners[i];
      points.push(p.x, p.y, p.z);
      if (texture) uv.push(p.x / W, 1 + p.y / H);
      else
        uv.push(
          (892 + (i === 1 || i === 2 ? 82 : 0)) / W,
          1 - (230 + (i > 1 ? 108 : 0)) / H,
        );
    }
  }
  for (let i = 1; i < rows.length; i++) {
    const a = rows[i - 1],
      b = rows[i];
    for (const [j, k] of [
      [0, 1],
      [1, 3],
      [3, 2],
      [2, 0],
    ])
      quad(at(a, j), at(a, k), at(b, k), at(b, j), j !== 3);
  }
  const body = points.length / 3;
  for (const r of [rows[0], rows.at(-1)])
    quad(at(r, 0), at(r, 1), at(r, 3), at(r, 2), false);
  geo.setAttribute("position", new T.Float32BufferAttribute(points, 3));
  geo.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  geo.addGroup(0, body, 0);
  geo.addGroup(body, 12, 1);
  geo.computeBoundingBox();
  geo.boundingBox.getCenter(origin);
  geo.center();
  const block = new T.Mesh(geo, [material, side]);
  block.userData.rest = origin.sub(new T.Vector3(1193, -428, -82));
  return block;
}
function environment(img) {
  // Use clear sky from the left of the plate to fill the space behind the sculpture.
  const c = document.createElement("canvas");
  c.width = W;
  c.height = H;
  const ctx = c.getContext("2d");
  ctx.drawImage(img, 0, 0, W, H);
  const sky = document.createElement("canvas");
  sky.width = W;
  sky.height = H;
  const s = sky.getContext("2d");
  s.drawImage(img, 0, 0, 685, 823, 0, 0, W, 850);
  s.globalCompositeOperation = "destination-in";
  const mask = s.createLinearGradient(0, 0, 0, 850);
  mask.addColorStop(0, "black");
  mask.addColorStop(0.974, "black");
  mask.addColorStop(1, "transparent");
  s.fillStyle = mask;
  s.fillRect(0, 0, W, 850);
  const g = s.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, "transparent");
  g.addColorStop(0.38, "transparent");
  g.addColorStop(0.504, "black");
  g.addColorStop(0.925, "black");
  g.addColorStop(1, "transparent");
  s.fillStyle = g;
  s.fillRect(0, 0, W, 850);
  ctx.drawImage(sky, 0, 0);
  c.className = "horizon";
  return c;
}
export async function start(host, reduce, rumble) {
  const img = host.querySelector("img");
  await img.decode();
  const canvas = document.createElement("canvas"),
    gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    antialias: true,
  });
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-1, 1, 1, -1, 1, 8000);
  cam.position.z = 3000;

  const sky = environment(img);
  host.before(sky);
  const texture = new T.Texture(img);
  texture.colorSpace = T.SRGBColorSpace;
  texture.needsUpdate = true;
  const face = new T.MeshBasicMaterial({ map: texture, side: T.DoubleSide });
  const side = face.clone();
  side.color.set(0x887469);
  const monument = new T.Group();
  scene.add(monument);
  const blocks = [topL, lowerL, lowerR, topR].map((r) =>
    section(r, face, side),
  );
  monument.add(...blocks);
  const trajectories = [
    [-94, 116, -60, 0.13],
    [-55, -18, 26, 0.065],
    [68, -41, -29, -0.061],
    [93, 88, 74, -0.135],
  ];
  const fragmentGeo = new T.IcosahedronGeometry(1, 0);
  const rocks = new T.InstancedMesh(
    fragmentGeo,
    new T.MeshStandardMaterial({ flatShading: true, roughness: 1 }),
    96,
  );
  scene.add(rocks, new T.HemisphereLight(0xffeee0, 0x873316, 1));
  const key = new T.DirectionalLight(0xffe6b5, 3.1);
  key.position.set(-6, 7, 1);
  scene.add(key);
  let seed = 374;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const path = Array.from({ length: rocks.count }, (_, i) => {
    rocks.setColorAt(i, new T.Color().setScalar(0.08 + rand() * 0.47));
    return [rand() * TAU, rand(), rand(), rand(), rand(), rand()];
  });
  const stone = new T.Object3D();
  const grains = new T.BufferGeometry();
  const scatter = [];
  for (let i = 0; i < 700; i++)
    scatter.push(rand() * 1450 - 725, rand() * 680 - 555, rand() * 370);
  grains.setAttribute("position", new T.Float32BufferAttribute(scatter, 3));
  const dust = new T.Points(
    grains,
    new T.PointsMaterial({
      size: 1.45,
      opacity: 0.41,
      color: 0xffecd6,
      transparent: true,
      depthWrite: false,
    }),
  );
  scene.add(dust);
  let w,
    h,
    mobile,
    unit,
    baseX,
    baseY,
    visible = true,
    mx = 0,
    my = 0,
    px = 0,
    py = 0,
    t = 0,
    frame = 0,
    prev = 0,
    scroll = 0,
    lastDepth = 0;
  let motion = { split: 0, entry: reduce ? 0 : 1 };
  const control = document.querySelector("#fracture");
  // Reduce only the WebGL backing buffer on sustained slow frames.
  // Keep the layout, text and scene coordinates at full resolution.
  let span = 0,
    slowFrames = 0,
    limited = false;
  function resolution() {
    const cap = limited ? 880000 : 1900000;
    const ratio =
      Math.min(devicePixelRatio, 1.55, Math.sqrt(cap / (w * h))) *
      (limited ? 0.78 : 1);
    renderer.setDrawingBufferSize(w, h, ratio);
  }
  function resize() {
    w = host.clientWidth;
    h = host.clientHeight;
    mobile = matchMedia("(max-width:740px) and (orientation:portrait)").matches;
    resolution();
    span = host.closest(".opening").offsetHeight - h;
    Object.assign(cam, {
      left: -w / 2,
      right: w / 2,
      top: h / 2,
      bottom: -h / 2,
    });
    cam.updateProjectionMatrix();
    unit = Math.min((w * 0.78) / 700, (h * (mobile ? 0.441 : 0.495)) / 795);
    baseX = 0;
    baseY = -h * (mobile ? 0.086 : 0.052);
    move();
    paint();
  }
  function paint() {
    const fly = motion.entry,
      split = motion.split,
      depth = scroll;
    const progress = split + fly * 2.45 + depth * 2.6;
    const wave = reduce ? 0 : Math.sin(t * 0.94);
    const paired = document.body.classList.contains("guided");
    const release = T.MathUtils.smoothstep(depth, 0, 0.64);
    const scale = paired ? Math.min(unit, (w * 0.92) / 1050) : unit;
    const fit = T.MathUtils.lerp(scale, unit, release);
    baseX = paired ? fit * 155 * (1 - release) : 0;
    const size =
      fit * (1 - fly * 0.24 + depth * 0.87 + depth ** 3 * 1.14 - split * 0.178);
    monument.scale.setScalar(size);
    monument.position.set(
      baseX + px * unit * 12,
      baseY + unit * (wave * 6 + py * 9 + depth * 88),
      0,
    );
    monument.rotation.set(
      py * 0.04,
      px * 0.074 + fly * 0.41 - depth * 0.19,
      px * 0.012,
    );
    // Share the world-to-screen projection, including drift, with the character.
    host.pose = {
      depth,
      fit,
      split,
      fly,
      x: monument.position.x,
      y: monument.position.y,
    };
    if (host.classList.contains("ready") && scrollY <= span) host.onPose?.();
    blocks.forEach((b, i) => {
      const [x, y, z, a] = trajectories[i];
      b.position.copy(b.userData.rest);
      b.position.x +=
        x * progress +
        Math.sign(x) * depth ** 2 * Math.min(550, (w / unit) * 0.235);
      b.position.y += y * progress - (i === 1 || i === 2 ? depth * 90 : 0);
      b.position.z += z * progress;
      b.rotation.set(a * progress * 0.54, a * progress * 1.25, a * progress);
    });
    for (let i = 0; i < path.length; i++) {
      const [angle, dist, z, scale, rate, phase] = path[i];
      const a = angle + 0.047 * Math.cos(t * 0.25 + phase * TAU);
      const r = 362 + dist * 225 + progress * (120 + rate * 200);
      const x = Math.cos(a) * r,
        y = Math.sin(a) * r;
      stone.position.set(
        baseX + unit * (x + px * 83 * z),
        baseY + unit * (y * 0.76 - 95 + wave * 21 * rate + py * 44 * z),
        unit * (160 + z * 310),
      );
      const d =
        unit *
        (1 + Math.pow(scale, 5) * 16) *
        (1 + 0.46 * progress) *
        (y > 95 ? 0.4 : 1);
      stone.scale.set(d, d * (0.33 + phase * 0.67), d * 0.67);
      stone.rotation.set(
        a + t * 0.29,
        scale + t * 0.38,
        phase * 12 + t * rate * 0.39 + progress,
      );
      stone.updateMatrix();
      rocks.setMatrixAt(i, stone.matrix);
    }
    rocks.instanceMatrix.needsUpdate = true;
    dust.position.set(
      baseX + px * 55,
      baseY + unit * (Math.sin(t * 0.35) * 48),
      0,
    );
    dust.scale.setScalar(unit * (1 + progress * 0.2));
    dust.rotation.z = Math.sin(t * 0.19) * 0.17;
    renderer.render(scene, cam);
  }
  function tick(now) {
    frame = 0;
    if (!visible || document.hidden) return;
    move();
    if (!limited && prev && now - prev > 45 && now - prev < 250) {
      if (++slowFrames === 8) {
        limited = true;
        host.limited = true;
        resolution();
      }
    } else if (now - prev < 35) slowFrames = 0;
    if (
      now - prev >=
      (scroll !== lastDepth || motion.entry > 0 || gsap.isTweening(motion)
        ? 0
        : 30)
    ) {
      t += Math.min(0.08, (now - prev) / 1000);
      prev = now;
      lastDepth = scroll;
      px += (mx - px) * 0.16;
      py += (my - py) * 0.16;
      paint();
    }
    if (!reduce) frame = requestAnimationFrame(tick);
  }
  function resume() {
    if (!frame) frame = requestAnimationFrame(tick);
  }
  resize();
  host.append(canvas);
  host.classList.add("ready");
  control.hidden = false;
  host.onPose?.();
  new ResizeObserver(resize).observe(host);
  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    if (visible) resume();
  }).observe(host);
  document.addEventListener("visibilitychange", resume);
  const hero = host.parentElement;
  hero.addEventListener("pointermove", (e) => {
    mx = (2 * e.clientX) / w - 1;
    my = 1 - (2 * e.clientY) / h;
  });
  hero.onpointerleave = () => {
    mx = my = 0;
  };
  function move() {
    const next =
      reduce || span < 1 ? 0 : T.MathUtils.clamp(scrollY / span, 0, 1);
    if (scroll === next) return;
    scroll = next;
    sky.style.transform = "scale(" + (1 + scroll * 0.21) + ")";
  }
  function split() {
    const open = control.getAttribute("aria-pressed") !== "true";
    control.setAttribute("aria-pressed", open);
    control.lastElementChild.textContent = open
      ? "Rebuild the U"
      : "Split the U";
    rumble();
    gsap.to(motion, {
      split: open ? 1 : 0,
      duration: reduce ? 0 : 0.95,
      ease: open ? "power3.out" : "back.out(1.35)",
      overwrite: "auto",
      onComplete: paint,
    });
  }
  control.onclick = split;
  host.refreshScene = paint;
  canvas.onclick = (e) => {
    if (
      Math.abs(e.offsetX - w / 2 - baseX) < 370 * unit &&
      Math.abs(e.offsetY - h / 2 + baseY) < 410 * unit
    )
      split();
  };
  canvas.onpointermove = (e) => {
    canvas.style.cursor =
      Math.abs(e.offsetX - w / 2 - baseX) < 370 * unit &&
      Math.abs(e.offsetY - h / 2 + baseY) < 410 * unit
        ? "pointer"
        : "";
  };
  canvas.onwebglcontextlost = () => {
    sky.remove();
    canvas.remove();
    host.classList.remove("ready");
    control.hidden = true;
    visible = false;
  };
  if (!reduce)
    gsap.to(motion, { entry: 0, duration: 1.65, ease: "power3.out" });
  resume();
}
