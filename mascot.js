import * as T from "three";

// Cross-sections in cover pixel space: height, left, right, centre depth, radius.
// Closed perimeter sweeps keep the helmet, boots and sack volumetric as they turn.
export async function mount(host, button, reduce) {
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  if (!context) return;
  const renderer = new T.WebGLRenderer({
    canvas,
    context,
    alpha: true,
    antialias: true,
  });
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-362, 362, 363, -363, 1, 2000);
  cam.position.z = 1100;
  const map = await new T.TextureLoader().loadAsync(
    new URL("./albedo.webp", document.baseURI).href,
  );
  map.colorSpace = T.SRGBColorSpace;
  const root = new T.Group();
  scene.add(root, new T.HemisphereLight(0xfffbfa, 0xfff0e3, 2.15));
  const key = new T.DirectionalLight(0xfffafa, 1.85);
  key.position.set(4, 6, 7);
  scene.add(key);
  const rim = new T.DirectionalLight(0xe2f5ff, 2.1);
  rim.position.set(-6, 3, -4);
  scene.add(rim);
  const v = (x, y, z) => new T.Vector3(x - 318, 340 - y, z);
  function sculpt(name, rows, power = 0.7, gloss = 0.85, relief = () => 0) {
    const p = [],
      uv = [],
      index = [],
      N = 96;
    const signed = (x) => Math.sign(x) * Math.abs(x) ** power;
    rows.forEach(([y, l, r, z, d], j) => {
      for (let k = 0; k <= N; k++) {
        const a = (k * 2 * Math.PI) / N - Math.PI / 2,
          s = signed(Math.sin(a)),
          c = signed(Math.cos(a));
        const x = (r + l + s * (r - l)) / 2;
        p.push(...v(x, y, z + c * d + Math.max(c, 0) * relief(x, y)).toArray());
        uv.push((x - s * 1.1) / 637, 1 - y / 679);
        let i = j * (N + 1) + k;
        if (k < N && j)
          index.push(i - N - 1, i, i + 1, i - N - 1, i + 1, i - N);
      }
    });
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(index);
    g.computeVertexNormals();
    const m = new T.Mesh(
      g,
      new T.MeshStandardMaterial({
        map,
        roughness: gloss,
        alphaTest: 0.38,
        side: T.DoubleSide,
      }),
    );
    m.name = name;
    root.add(m);
    return m;
  }
  const bulge = (x, y, a, b, w, h) =>
    Math.exp(-(((x - a) / w) ** 2 + ((y - b) / h) ** 2));
  const body = [
    [99, 139, 296, 0, 65],
    [106, 123, 317, 0, 89],
    [117, 113, 326, 0, 97],
    [146, 97, 328, 0, 98],
  ];
  for (let y = 150; y < 337; y += 4)
    body.push([y, 97 + (y - 150) * 0.025, 327 - (y - 150) * 0.019, 0, 98]);
  body.push(
    [340, 103, 324, 0, 96],
    [408, 106, 318, 0, 91],
    [427, 112, 314, 0, 86],
    [438, 130, 304, 0, 72],
  );
  sculpt(
    "Cast concrete",
    body,
    0.31,
    0.95,
    (x, y) =>
      16 * (bulge(x, y, 191, 188, 24, 28) + bulge(x, y, 266, 188, 24, 28)) -
      21 * bulge(x, y, 225, 262, 45, 21) +
      6 * bulge(x, y, 225, 224, 58, 12),
  );
  const hat = sculpt(
    "Hard hat",
    [
      [2, 205, 227, 0, 9],
      [5, 188, 243, 0, 29],
      [13, 170, 263, 0, 54],
      [26, 150, 278, 0, 76],
      [45, 135, 294, 0, 93],
      [62, 126, 302, 0, 101],
      [82, 120, 310, 0, 109],
      [88, 117, 315, 0, 115],
      [101, 111, 321, 0, 121],
      [110, 110, 323, 0, 119],
      [116, 112, 322, 0, 100],
    ],
    0.94,
    0.42,
  );
  sculpt(
    "Left sleeve",
    [
      [245, 45, 109, -5, 19],
      [264, 19, 112, 0, 36],
      [297, 3, 118, 0, 48],
      [325, 13, 115, 0, 34],
      [341, 41, 97, 0, 12],
    ],
    0.95,
  );
  sculpt(
    "Thumb",
    [
      [187, 77, 83, 87, 3],
      [191, 70, 91, 88, 11],
      [204, 67, 96, 88, 16],
      [231, 73, 98, 88, 16],
      [254, 66, 98, 88, 12],
    ],
    1,
    0.5,
  );
  sculpt(
    "Glove",
    [
      [222, 67, 89, 85, 12],
      [240, 54, 96, 86, 26],
      [252, 47, 122, 91, 34],
      [276, 39, 126, 92, 40],
      [302, 42, 125, 92, 38],
      [324, 51, 117, 92, 29],
      [332, 69, 95, 92, 10],
    ],
    0.75,
    0.55,
  );
  for (let j = 0; j < 3; j++) {
    const y = 245 + j * 28;
    sculpt(
      "Glove finger " + j,
      [
        [y, 91, 111, 128, 3],
        [y + 5, 88, 122, 128, 12],
        [y + 15, 88, 125, 128, 17],
        [y + 25, 88, 121, 128, 12],
        [y + 28, 94, 114, 128, 4],
      ],
      0.8,
      0.55,
    );
  }
  sculpt("Right sleeve", [
    [236, 315, 390, -19, 11],
    [242, 312, 405, -19, 28],
    [275, 310, 419, -19, 32],
    [298, 317, 366, -19, 12],
  ]);
  sculpt(
    "Tool belt",
    [
      [346, 96, 331, 0, 102],
      [351, 90, 333, 0, 111],
      [382, 91, 332, 0, 111],
      [389, 103, 320, 0, 100],
    ],
    0.35,
    0.6,
  );
  for (const [x, y, w] of [
    [80, 341, 41],
    [135, 338, 37],
    [209, 344, 49],
    [275, 326, 40],
    [317, 337, 34],
  ]) {
    const z = x < 100 || x > 315 ? 53 : 121;
    sculpt(
      "Tool belt fitting " + x,
      [
        [y, x + 6, x + w - 6, z, 4],
        [y + 5, x, x + w, z, 19],
        [y + 57, x, x + w, z, 20],
        [y + (w === 40 || x === 80 ? 74 : 61), x + 3, x + w - 3, z, 11],
      ],
      0.36,
      0.54,
    );
  }
  for (let i = 0; i < 2; i++) {
    const x = i ? 269 : 155,
      t = i ? 1 : -1;
    sculpt("Leg " + i, [
      [401, x - 48, x + 47, 0, 45],
      [437, x - 44, x + 45, 0, 43],
      [449, x - 36, x + 34, 0, 34],
      [525, x + t * 16 - 29, x + t * 16 + 30, 0, 33],
      [567, x + t * 18 - 27, x + t * 18 + 27, 0, 29],
    ]);
  }
  sculpt(
    "Left boot",
    [
      [523, 113, 146, 16, 10],
      [531, 99, 173, 16, 44],
      [551, 95, 179, 18, 49],
      [575, 92, 177, 24, 55],
      [599, 76, 179, 31, 68],
      [620, 55, 181, 44, 91],
      [643, 50, 176, 46, 94],
      [658, 49, 151, 55, 75],
      [666, 74, 124, 60, 27],
    ],
    0.66,
    0.58,
  );
  sculpt(
    "Right boot",
    [
      [514, 275, 304, 0, 12],
      [522, 234, 313, 0, 45],
      [552, 233, 312, 0, 45],
      [574, 227, 319, 10, 59],
      [588, 228, 347, 25, 78],
      [606, 227, 364, 34, 84],
      [629, 248, 364, 35, 80],
      [640, 284, 351, 36, 32],
    ],
    0.68,
    0.56,
  );
  const sack = [
    [247, 386, 616, 32, 6],
    [254, 346, 619, 32, 10],
    [278, 346, 615, 32, 14],
    [309, 355, 607, 32, 44],
    [345, 362, 605, 32, 62],
  ];
  for (let y = 365; y < 640; y += 9)
    sack.push([
      y,
      364 + 5 * Math.sin((y - 340) / 96),
      605 - 3 * Math.sin((y - 340) / 96),
      32,
      68 + 4 * Math.sin(y / 44),
    ]);
  sack.push(
    [651, 355, 618, 32, 42],
    [669, 340, 633, 32, 9],
    [674, 485, 631, 32, 4],
  );
  sculpt(
    "Ready Plaster 40 kg",
    sack,
    0.43,
    0.8,
    (x, y) => Math.sin(x / 7 + y / 15) * 2,
  );
  sculpt(
    "Resting glove",
    [
      [208, 418, 453, 61, 6],
      [214, 399, 471, 61, 21],
      [225, 387, 492, 61, 31],
      [244, 377, 500, 61, 37],
      [254, 380, 493, 61, 26],
    ],
    0.95,
    0.58,
  );
  for (const [x, y, w] of [
    [389, 262, 14],
    [434, 275, 14],
    [462, 272, 14],
    [487, 254, 12],
  ]) {
    sculpt(
      "Resting finger " + x,
      [
        [225, x - w, x + 3, 95, 7],
        [234, x - w, x + w - 3, 97, 15],
        [y - 10, x - w + 1, x + w, 99, 13],
        [y - 3, x - w + 5, x + w - 3, 99, 9],
        [y, x - 3, x + 4, 99, 3],
      ],
      0.9,
      0.52,
    );
  }
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
    renderer.setSize(host.clientWidth, host.clientHeight, false);
    draw();
  }
  function draw() {
    renderer.render(scene, cam);
  }
  resize();
  host.append(canvas);
  host.querySelector("img").hidden = true;
  button.hidden = false;
  new ResizeObserver(resize).observe(host);
  let start = 0,
    target = 0,
    drag = false,
    frame = 0,
    tilt = 0;
  function tick() {
    root.rotation.y += (target - root.rotation.y) * (reduce ? 1 : 0.15);
    hat.rotation.z += (tilt - hat.rotation.z) * 0.18;
    draw();
    frame =
      Math.abs(root.rotation.y - target) + Math.abs(hat.rotation.z - tilt) >
      0.001
        ? requestAnimationFrame(tick)
        : 0;
  }
  function turn(angle) {
    target = Math.max(-0.19, Math.min(0.19, angle));
    tilt = reduce ? 0 : target * 0.055;
    if (!frame) tick();
  }
  canvas.onpointerdown = (e) => {
    start = e.clientX;
    drag = true;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag) turn((e.clientX - start) * 0.002);
    else if (!reduce) turn((e.offsetX / host.clientWidth - 0.5) * 0.22);
  };
  canvas.onlostpointercapture = canvas.onpointerleave = () => {
    drag = false;
    turn(0);
  };
  button.onclick = () => {
    turn(-0.19);
    setTimeout(() => turn(0.19), 650);
    setTimeout(() => turn(0), 1400);
  };
  if (!reduce) {
    root.rotation.y = -0.19;
    turn(0);
  }
  canvas.onwebglcontextlost = () => {
    canvas.hidden = true;
    button.hidden = true;
    host.querySelector("img").hidden = false;
  };
}
