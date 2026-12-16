import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export { T };
export function add(parent, item, x = 0, y = 0, z = 0) {
  parent.add(item);
  item.position.set(x, y, z);
  return item;
}
export const group = (parent, ...xyz) => add(parent, new T.Group(), ...xyz);
export function paint(color, roughness = 0.65, metalness = 0) {
  return new T.MeshStandardMaterial({ color, roughness, metalness });
}
export function mesh(parent, geometry, material, ...xyz) {
  const item = add(parent, new T.Mesh(geometry, material), ...xyz);
  item.castShadow = item.receiveShadow = true;
  return item;
}
export function box(p, m, x, y, z, w, h, d, r = 0.04) {
  return mesh(
    p,
    r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
    m,
    x,
    y,
    z,
  );
}
const sphere = new T.SphereGeometry(1, 26, 18);
export function oval(p, m, x, y, z, w, h, d) {
  const item = mesh(p, sphere, m, x, y, z);
  item.scale.set(w, h, d);
  return item;
}
export function cylinder(p, m, x, y, z, r, h, r2 = r) {
  return mesh(p, new T.CylinderGeometry(r, r2, h, 48), m, x, y, z);
}
export function tube(p, m, points, r) {
  const curve = new T.CatmullRomCurve3(points.map((a) => new T.Vector3(...a)));
  return mesh(
    p,
    new T.TubeGeometry(curve, Math.max(12, points.length * 4), r, 10),
    m,
  );
}
export function canvasMap(w, h, draw) {
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d"), w, h);
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}
export function stone(color) {
  let seed = 79;
  const rand = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const map = canvasMap(512, 512, (ctx, w, h) => {
    ctx.fillStyle = "#ddd";
    ctx.fillRect(0, 0, w, h);
    for (let i = 0; i < 32000; i++) {
      const x = rand() * w,
        y = rand() * h,
        r = rand() ** 6 * 2 + 0.3;
      ctx.fillStyle = "rgba(45,36,33," + rand() * 0.56 + ")";
      ctx.fillRect(x, y, r, r);
      ctx.fillStyle = "#ffffffaa";
      ctx.fillRect(x, y + r, r, 0.75);
    }
  });
  return new T.MeshStandardMaterial({
    color,
    map,
    bumpMap: map,
    bumpScale: 0.035,
    roughness: 0.97,
  });
}
export function studio(
  width,
  height,
  centerY,
  { budget = Infinity, shadowSize = 768, cached = false } = {},
) {
  const canvas = document.createElement("canvas");
  const gl = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!gl) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context: gl,
    alpha: true,
    antialias: true,
  });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(
      -width / 2,
      width / 2,
      height / 2,
      -height / 2,
      0.1,
      60,
    );
  cam.position.set(0, centerY + 1.8, 20);
  cam.lookAt(0, centerY, 0);
  scene.add(new T.HemisphereLight(0xfffcf7, 0xf6e2d9, 1.32));
  const key = add(scene, new T.DirectionalLight(0xfff6e8, 2.02), 5, 10, 7);
  key.target = add(scene, new T.Object3D(), 0, centerY, 0);
  key.castShadow = true;
  key.shadow.mapSize.set(shadowSize, shadowSize);
  renderer.shadowMap.autoUpdate = !cached;
  Object.assign(key.shadow.camera, {
    left: -5,
    right: 5,
    top: 5,
    bottom: -5,
    near: 0.1,
    far: 30,
  });
  key.shadow.normalBias = 0.018;
  key.shadow.bias = -0.0004;
  add(scene, new T.DirectionalLight(0xe2f4ff, 3.2), -6, 6, -5);
  const shade = canvasMap(256, 128, (ctx) => {
    const fade = ctx.createRadialGradient(128, 64, 0, 128, 64, 64);
    fade.addColorStop(0, "rgba(14,31,47,.33)");
    fade.addColorStop(1, "rgba(14,31,47,0)");
    ctx.fillStyle = fade;
    ctx.fillRect(0, 0, 256, 128);
  });
  const ground = mesh(
    scene,
    new T.PlaneGeometry(15, 5),
    new T.MeshBasicMaterial({
      map: shade,
      transparent: true,
      depthWrite: false,
    }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.castShadow = false;
  function draw(refresh = true) {
    if (cached && refresh) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, cam);
  }
  let observer, refit;
  function attach(host, frameWidth = width) {
    observer?.disconnect();
    host.append(canvas);
    const resize = () => {
      const w = host.clientWidth,
        h = host.clientHeight;
      if (!w || !h) return;
      const scale = Math.max(frameWidth / w, height / h);
      cam.left = (-w * scale) / 2;
      cam.right = -cam.left;
      cam.top = (h * scale) / 2;
      cam.bottom = -cam.top;
      cam.updateProjectionMatrix();
      const ratio = Math.min(
        devicePixelRatio,
        1.7,
        Math.sqrt(budget / (w * h)),
      );
      if (
        canvas.width !== Math.floor(w * ratio) ||
        canvas.height !== Math.floor(h * ratio)
      )
        renderer.setDrawingBufferSize(w, h, ratio);
      draw();
    };
    refit = resize;
    resize();
    observer = new ResizeObserver(resize);
    observer.observe(host);
  }
  return {
    scene,
    canvas,
    draw,
    attach,
    cam,
    limitPixels(n) {
      budget = Math.min(budget, n);
      refit?.();
    },
  };
}
