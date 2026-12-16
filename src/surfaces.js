// The surfaces share a repeatable random sequence, so the material grain
// stays attached to each layer as the user turns it.
let seed = 17;
const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
function texture(colour, matte, aggregate = false) {
  return canvasMap(768, 768, (ctx, w, h) => {
    ctx.fillStyle = colour;
    ctx.fillRect(0, 0, w, h);
    const grain = ctx.getImageData(0, 0, w, h);
    for (let i = 0; i < grain.data.length; i += 4) {
      const d = (random() - 0.5) * (matte ? 41 : 11);
      for (let j = 0; j < 3; j++) grain.data[i + j] += d;
    }
    ctx.putImageData(grain, 0, 0);
    for (let i = 0; i < (aggregate ? 15100 : 1400); i++) {
      const x = random() * w,
        y = random() * h,
        r = 0.4 + random() ** 7 * (aggregate ? 5 : 2);
      ctx.beginPath();
      ctx.ellipse(
        x,
        y,
        r,
        r * (0.25 + random() * 0.71),
        random() * Math.PI,
        0,
        Math.PI * 2,
      );
      ctx.fillStyle = random() > 0.57 ? "#fff7e938" : "#251d1847";
      ctx.fill();
    }
    if (!matte) {
      for (let i = 0; i < 24; i++) {
        let x = random() * 900 - 160,
          y = random() * 790;
        ctx.beginPath();
        ctx.moveTo(x, y);
        for (let j = 0; j < 140; j++) {
          x += random() * 7;
          y += random() * 12 - 4.5 + Math.cos(j * 0.2);
          ctx.lineTo(x, y);
        }
        ctx.strokeStyle = i % 2 ? "#2a211937" : "#fff5e55f";
        ctx.lineWidth = 0.5 + random() * 2;
        ctx.stroke();
      }
    }
  });
}
function canvasMap(w, h, draw) {
  const canvas =
    typeof OffscreenCanvas === "function"
      ? new OffscreenCanvas(w, h)
      : document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext("2d", { willReadFrequently: true }), w, h);
  return canvas;
}
export function surfaces() {
  seed = 17;
  const maps = [
    texture("#918d87", true, true),
    texture("#c4bcb2", true, true),
    texture("#f2efeb", true),
    texture("#cf4c23", true),
    texture("#cac5bf", false),
    texture("#33383a", false),
  ];
  const strokes = canvasMap(512, 512, (ctx) => {
    ctx.fillStyle = "#d0c9be";
    ctx.fillRect(0, 0, 512, 512);
    for (let i = 0; i < 7000; i++) {
      const x = random() * 720,
        y = random() * 680;
      ctx.beginPath();
      ctx.arc(x, y, 80 + random() * 180, 3.3, 4.64);
      ctx.strokeStyle = random() > 0.55 ? "#41352a11" : "#ffffff33";
      ctx.stroke();
    }
  });
  return [...maps, strokes];
}
