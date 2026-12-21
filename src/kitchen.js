// All settings render from the same camera. The room mask and ceramic texture
// are prepared once so a colour change only redraws the selected view.
function surface(w, h) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  return c.getContext("2d");
}
function prepare(photo) {
  const light = surface(1536, 760),
    front = surface(1536, 1024);
  light.drawImage(photo, 0, 0);
  const img = light.getImageData(0, 0, 1536, 760),
    p = img.data;
  const matte = front.createImageData(1536, 760);
  // Edge-weighted mask for dark leaves and stems against the bright wall.
  for (let n = 0; n < p.length; n += 4) {
    const x = (n / 4) % 1536,
      y = Math.floor(n / 6144);
    if (x < 302 && y > 340 && y < 628) {
      const alpha = Math.max(0, Math.min(1, (163 - p[n]) / 42));
      matte.data[n] = p[n];
      matte.data[n + 1] = p[n + 1];
      matte.data[n + 2] = p[n + 2];
      matte.data[n + 3] = 255 * alpha;
    }
    const brightness = Math.min(255, p[n + 1] * 1.27);
    p[n] = brightness;
    p[n + 1] = brightness;
    p[n + 2] = brightness;
  }
  light.putImageData(img, 0, 0);
  front.putImageData(matte, 0, 0);
  const silhouette = new Path2D(
    "M0 759 H20 L16 706 Q6 659 29 637 L50 617 L47 608 L86 608 L86 619 Q116 642 118 676 L116 724 Q151 711 215 724 L206 760 H1397 V619 L1413 612 Q1417 587 1458 593 Q1499 594 1497 630 V733 L1512 760 H1536 V1024 H0Z",
  );
  front.clip(silhouette);
  front.drawImage(photo, 0, 0);
  const noise = surface(256, 256),
    grain = noise.createImageData(256, 256);
  let seed = 1999;
  for (let j = 0; j < grain.data.length; j += 4) {
    seed = (seed * 16807) % 2147483647;
    const v = seed % 256;
    grain.data[j] = grain.data[j + 1] = grain.data[j + 2] = v;
    grain.data[j + 3] = 255;
  }
  noise.putImageData(grain, 0, 0);
  return { front: front.canvas, light: light.canvas, noise: noise.canvas };
}
export function kitchenRenderer(photo) {
  let maps;
  return function paint(canvas, look, zoom, warm) {
    if (!photo.naturalWidth) return;
    maps ??= prepare(photo);
    const c = canvas.getContext("2d");
    const { Tile, Grout, joint, pattern } = look;
    const [w, h] = {
      Brick: [192, 96],
      Stack: [192, 96],
      Square: [150, 150],
      Vertical: [85, 225],
      Mosaic: [68, 68],
    }[pattern];
    const s = zoom ? 3.6 : 1,
      g = joint * 1.85,
      tw = w - g,
      th = h - g;
    c.save();
    c.scale(s, s);
    c.translate(zoom ? -536 : 0, zoom ? -226 : 0);
    c.fillStyle = Grout.hex;
    c.fillRect(0, 0, 1536, 760);
    c.fillStyle = c.createPattern(maps.noise, "repeat");
    c.globalAlpha = 0.19;
    c.fillRect(0, 0, 1536, 760);
    c.globalAlpha = 1;
    const shine = c.createLinearGradient(0, 0, w * 0.18, th);
    [
      [0, "#ffffff70"],
      [0.055, "#ffffff23"],
      [0.26, "#ffffff0f"],
      [0.9, "#0000000c"],
      [1, "#00000024"],
    ].forEach(([t, color]) => shine.addColorStop(t, color));
    for (let row = 0; row <= 760 / h; row++)
      for (let col = -1; col <= 1536 / w; col++) {
        const x =
            col * w + (pattern === "Brick" && row % 2 ? w / 2 : 0) + g / 2,
          y = 760 - (row + 1) * h + g / 2;
        if (zoom && (x + w < 536 || x > 970 || y + h < 226 || y > 515))
          continue;
        c.save();
        c.translate(x, y);
        const rand = Math.sin(132 * col + row * 68.75);
        c.beginPath();
        c.roundRect(0, 0, tw, th, 2);
        c.fillStyle = Tile.hex;
        c.fill();
        c.fillStyle = rand > 0 ? "white" : "black";
        c.globalAlpha = 0.063 * Math.abs(rand);
        c.fill();
        c.globalAlpha = 1;
        c.fillStyle = shine;
        c.fill();
        c.strokeStyle = "#19130e55";
        c.lineWidth = 1.35;
        c.stroke();
        c.beginPath();
        c.moveTo(1, th - 1);
        c.lineTo(1, 1.4);
        c.lineTo(tw - 2, 1.4);
        c.lineWidth = 1.65;
        c.strokeStyle = "#ffffff70";
        c.stroke();
        c.fillStyle = "rgba(25,15,10,.19)";
        c.fillRect(2, th - 1, tw - 3, 2);
        c.restore();
      }
    c.globalCompositeOperation = "multiply";
    c.drawImage(maps.light, 0, 0);
    c.globalCompositeOperation = "source-over";
    const sun = c.createLinearGradient(288, 0, 923, 694);
    [
      [0, "#fff7d220"],
      [0.3, "#fff6da09"],
      [0.47, "#ffefd829"],
      [0.48, "#fff0d90a"],
      [0.81, "#2810030a"],
      [1, "#2b200e19"],
    ].forEach(([t, color]) => sun.addColorStop(t, color));
    c.fillStyle = sun;
    c.fillRect(0, 0, 1536, 760);
    const shade = c.createLinearGradient(0, 702, 0, 760);
    shade.addColorStop(0, "#0000");
    shade.addColorStop(1, "#1c170f55");
    c.fillStyle = shade;
    c.fillRect(0, 701, 1536, 59);
    if (!zoom) c.drawImage(maps.front, 0, 0);
    c.restore();
    if (warm) {
      c.save();
      c.globalCompositeOperation = "multiply";
      const lamp = c.createRadialGradient(780, 0, 40, 780, 450, 980);
      lamp.addColorStop(0, "#ffebcd");
      lamp.addColorStop(0.45, "#ffd7a9");
      lamp.addColorStop(1, "#a78674");
      c.fillStyle = lamp;
      c.fillRect(0, 0, 1536, 1024);
      c.restore();
    }
  };
}
