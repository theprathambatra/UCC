// Ready Plaster brochure, 40 kg at 10 mm. Both calculators use the same rates.
export function coverage(area, brick) {
  const [min, max] = brick ? [13, 14] : [18, 20];
  const low = Math.ceil(area / max),
    high = Math.ceil(area / min);
  const bags =
    area > 0 && Number.isFinite(area)
      ? (low === high ? low : low + "–" + high) +
        (high === 1 ? " bag" : " bags")
      : "Enter an area";
  return { bags, rate: min + "–" + max + " sq ft per 40 kg bag" };
}
