// Orthographic material sections. Dimensions are exaggerated for reading at phone size.
const materials = {
  brick: ["#ad6044", 26],
  slab: ["#a39e95", 29],
  plaster: ["#bab3a8", 12],
  paint: ["#ecd7b7", 4],
  seal: ["#6e8493", 6],
  bond: ["#b2a999", 11],
  ceramic: ["#d6b490", 9],
  paving: ["#c6b49a", 12],
  mosaic: ["#458b8d", 6],
  teal: ["#21605c", 8],
};
function texture(name) {
  const t = document.createElement("canvas");
  t.width = t.height = 480;
  const c = t.getContext("2d");
  let seed = 17;
  function rand() {
    seed = (16807 * seed) % 2147483647;
    return seed / 2147483647;
  }
  const tile = {
    brick: [164, 64, 7],
    mosaic: [40, 40, 3],
    teal: [96, 96, 4],
    paving: [240, 160, 3],
    ceramic: [240, 240, 3],
  }[name];
  c.fillStyle = materials[name][0];
  c.fillRect(0, 0, 480, 480);
  if (tile) {
    const [w, h, g] = tile;
    c.fillStyle = name === "brick" ? "#b8b3aa" : "#eee5ce";
    c.fillRect(0, 0, 480, 480);
    for (let y = 0; y < 480; y += h)
      for (let i = -1; i < 480 / w; i++) {
        const x = i * w + (name === "brick" && (y / h) % 2 ? w / 2 : 0);
        c.fillStyle = materials[name][0];
        c.fillRect(x, y, w - g, h - g);
        c.fillStyle = rand() < 0.5 ? "#0001" : "#fff2";
        c.fillRect(x, y, w - g, h - g);
        c.fillStyle = "#fff5";
        c.fillRect(x, y, w - g, 2);
        c.fillStyle = "#0005";
        c.fillRect(x, y + h - g - 2, w - g, 2);
      }
  }
  for (let i = 0; i < 12500; i++) {
    c.fillStyle = rand() < 0.43 ? "#000" : "#fff";
    c.globalAlpha = rand() * (tile && name !== "brick" ? 0.08 : 0.29);
    const size = rand() * (name === "slab" ? 6 : 3);
    c.fillRect(rand() * 480, rand() * 480, size, size);
  }
  c.globalAlpha = 1;
  const gloss = c.createLinearGradient(0, 20, 480, 370);
  gloss.addColorStop(0, "#fff4");
  gloss.addColorStop(0.4, "#fff0");
  gloss.addColorStop(1, "#0002");
  c.fillStyle = gloss;
  c.fillRect(0, 0, 480, 480);
  return t;
}
export function materialSection(canvas, select) {
  const ctx = canvas.getContext("2d"),
    surfaces = new Map(),
    hits = [];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let frame,
    spread = 0,
    focus = 1,
    keys,
    vertical;
  function polygon(i, points, color, shade) {
    const path = new Path2D();
    path.moveTo(...points[0]);
    points.slice(1).forEach((p) => path.lineTo(...p));
    path.closePath();
    ctx.fillStyle = color;
    ctx.fill(path);
    if (shade) {
      ctx.fillStyle = shade;
      ctx.fill(path);
    }
    hits.push([path, i]);
    return path;
  }
  function draw() {
    ctx.setTransform(2, 0, 0, 2, 0, 0);
    ctx.clearRect(0, 0, 400, 320);
    hits.length = 0;
    const thickness = keys.reduce((t, k) => t + materials[k][1], 0);
    const dist = vertical ? 170 : 156;
    const gap = (spread * (dist - thickness)) / (keys.length - 1);
    let depth = -(thickness + gap * (keys.length - 1)) / 2;
    ctx.save();
    ctx.filter = "blur(9px)";
    ctx.fillStyle = "#463c3033";
    ctx.beginPath();
    ctx.ellipse(
      200,
      vertical ? 266 : 241 + spread * 43,
      116,
      16,
      0,
      0,
      Math.PI * 2,
    );
    ctx.fill();
    ctx.restore();
    keys.forEach((key, i) => {
      const [colour, d] = materials[key];
      if (!surfaces.has(key)) surfaces.set(key, texture(key));
      depth += d;
      const x = vertical ? 130 + depth : 188,
        y = vertical ? 104 + depth * 0.4 : 127 - depth;
      const u = vertical ? [137, -56] : [156, 52],
        v = vertical ? [0, 164] : [-131, 58],
        z = vertical ? [-d, -d * 0.4] : [0, d];
      const a = [x, y],
        b = [x + u[0], y + u[1]],
        c = [x + u[0] + v[0], y + u[1] + v[1]],
        e = [x + v[0], y + v[1]];
      const back = (p) => [p[0] + z[0], p[1] + z[1]];
      if (vertical) {
        polygon(i, [a, b, back(b), back(a)], colour, "#fff5");
        polygon(i, [a, e, back(e), back(a)], colour, "#16151465");
      } else {
        polygon(i, [b, c, back(c), back(b)], colour, "#22180d70");
        polygon(i, [e, c, back(c), back(e)], colour, "#15120938");
      }
      const front = polygon(i, [a, b, c, e], colour);
      ctx.save();
      ctx.transform(u[0] / 480, u[1] / 480, v[0] / 480, v[1] / 480, x, y);
      ctx.drawImage(surfaces.get(key), 0, 0);
      if (key === "bond" && spread > 0.1) {
        ctx.globalAlpha = spread;
        for (let n = 3; n < 480; n += 16) {
          ctx.fillStyle = "#44392c88";
          ctx.fillRect(n, 0, 7, 480);
          ctx.fillStyle = "#fff8";
          ctx.fillRect(n + 8, 0, 2, 480);
        }
      }
      ctx.restore();
      ctx.strokeStyle = i === focus ? "#fd541e" : "#40332752";
      ctx.lineWidth = i === focus ? 3 : 1;
      ctx.stroke(front);
      if (i !== focus) {
        ctx.fillStyle = "#29282016";
        ctx.fill(front);
      }
      depth += gap;
    });
    // Target markers are drawn above the layers and follow their exposed edges.
    if (spread > 0.5) {
      let offset = -dist / 2;
      keys.forEach((key, i) => {
        offset += materials[key][1];
        const x = vertical ? 130 + offset + 16 : 98,
          y = vertical ? 104 + offset * 0.4 + 110 : 127 - offset + 73;
        const p = new Path2D();
        p.arc(x, y, 15, 0, Math.PI * 2);
        ctx.fillStyle = i === focus ? "#ff5827" : "#242521";
        ctx.fill(p);
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke(p);
        ctx.font = "bold 15px Arial";
        ctx.fillStyle = "white";
        ctx.textAlign = "center";
        ctx.fillText(i + 1, x, y + 5);
        hits.push([p, i]);
        offset += (dist - thickness) / (keys.length - 1);
      });
    }
  }
  canvas.onclick = (e) => {
    const r = canvas.getBoundingClientRect();
    const hit = hits
      .slice()
      .reverse()
      .find(([p]) =>
        ctx.isPointInPath(
          p,
          ((e.clientX - r.left) * canvas.width) / r.width,
          ((e.clientY - r.top) * canvas.height) / r.height,
        ),
      );
    if (hit) select(hit[1]);
  };
  return {
    update(next, wall, active, assembled) {
      cancelAnimationFrame(frame);
      if (next.join() !== keys?.join()) spread = 0;
      keys = next;
      vertical = wall;
      focus = active;
      const start = spread,
        end = assembled ? 0 : 1,
        now = performance.now();
      if (reduce.matches || Math.abs(start - end) < 0.001) {
        spread = end;
        draw();
        return;
      }
      function tick(t) {
        const p = Math.max(0, Math.min(1, (t - now) / 500));
        spread = start + (end - start) * (1 - (1 - p) ** 3);
        draw();
        if (p < 1) frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    },
  };
}
