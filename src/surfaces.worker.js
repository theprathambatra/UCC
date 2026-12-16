import { surfaces } from "./surfaces.js";
self.onmessage = () => {
  const maps = surfaces().map((canvas) => canvas.transferToImageBitmap());
  self.postMessage(maps, maps);
};
