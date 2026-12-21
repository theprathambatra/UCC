import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "./style.css";
import "./tour.css";
import "./technical.css";
import { player, slideshow } from "./tour.js";
const $ = (s) => document.querySelector(s);
$(".menu").onclick = () =>
  $(".menu").setAttribute(
    "aria-expanded",
    $("#links").classList.toggle("open"),
  );
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") $("#links").onclick();
});
$("#links").onclick = () => {
  $("#links").classList.remove("open");
  $(".menu").setAttribute("aria-expanded", "false");
};
const enquiry = (subject, body) =>
  "./contact.html?intent=" +
  (subject.includes("quote") ? "quote" : "advice") +
  "&topic=" +
  encodeURIComponent(subject) +
  "&body=" +
  encodeURIComponent(body);
function fit() {
  const fields = [...document.querySelectorAll("#fit select")];
  const [room, tile, size, base] = fields.map((x) => x.selectedIndex);
  const outside = room === 2 || tile === 1 || size || base >= 3;
  const ask = room === 1 || tile === 2 || base === 2 || base === 1;
  const headline = outside
    ? "Outside the stated scope"
    : ask
      ? "Confirm with UCC"
      : "Matches the listed use";
  const reasons = [];
  if (room === 2) reasons.push("111 is limited to dry interiors.");
  if (tile === 1 || size)
    reasons.push("Ask for a grade matched to this tile type and size.");
  if (tile === 2)
    reasons.push("Check the tile specification for absorption above 3%.");
  if (room === 1) reasons.push("Confirm wall height and fixing details.");
  if (base === 1 && !room) reasons.push("Verify a suitable floor base.");
  if (base === 2) reasons.push("Tile-on-tile needs a site assessment.");
  if (base === 3)
    reasons.push("Have the substrate assessed before selecting an adhesive.");
  if (base === 4) reasons.push("Do not apply on wet screed.");
  $(".verdict strong").textContent = headline;
  $(".verdict p").textContent =
    reasons.join(" ") ||
    "Check flatness and dryness, then test a small area before starting.";
  $("#consult").href = enquiry(
    "Tile adhesive selection",
    "Please review this installation.\n" +
      fields.map((x) => x.value).join("\n") +
      "\n" +
      headline,
  );
}
$("#fit").oninput = fit;
fit();
function calc() {
  const input = $("#calc input");
  const area =
    input.valueAsNumber /
    ($("#calc select").selectedIndex ? 10.76391041671 : 1);
  const lo = Math.ceil(area / 5),
    hi = Math.ceil(area / 4);
  const text =
    lo === hi ? lo + (hi === 1 ? " bag" : " bags") : lo + "–" + hi + " bags";
  const valid = input.validity.valid && Number.isSafeInteger(hi);
  $("output").value = valid ? text : "Check area";
  $("#water").textContent = valid
    ? "For " +
      hi +
      (hi === 1 ? " full bag, " : " full bags, ") +
      hi * 4 +
      "–" +
      (hi * 4.4).toFixed(1) +
      " L of water in total. Mix in small batches at 4–4.4 L per 20 kg."
    : "Enter a positive area.";
  $("#quote").href = enquiry(
    "Tile Fix 111 quote",
    valid
      ? "Please quote " +
          text +
          " of Tile Fix 111 for " +
          area.toFixed(2) +
          " m² at 3 mm."
      : "Please quote Tile Fix 111.",
  );
}
$("#calc").oninput = calc;
calc();
for (const form of document.forms) form.onsubmit = (e) => e.preventDefault();
const scenes = [
  [
    "Prepare.",
    "Start with a sound, dry base. Remove loose mortar, paint, grease and dust. Check that the tile backs are clean and dry. Never lay on wet screed.",
  ],
  [
    "Mix.",
    "Add 20 kg of powder slowly to 4–4.4 L of clean water. Mix at low speed until smooth. Rest for 3–5 minutes. Do not add cement or sand.",
  ],
  [
    "Comb.",
    "Key the mortar into the base with the flat side of a trowel. Comb parallel ridges with the notched edge. Spread only what you can tile within the open time.",
  ],
  [
    "Bed.",
    "Move the tile across the ridges to collapse them. Lift a trial tile and check for full contact across the back, including edges and corners.",
  ],
  [
    "Finish.",
    "Leave joint gaps and wipe off excess before it sets. Wash tools immediately. Keep traffic off for at least 24 hours and wait 24 hours before grouting.",
  ],
];
let current = -1,
  viewer,
  progress,
  mix;
function display() {
  const mixing =
    current === 1 && mix && $(".batch").classList.contains("solid");
  $(".scene").classList.toggle("mixing", !!mixing);
  if (mixing) mix(2, progress - 1);
  else viewer?.install(progress);
}
slideshow(
  $("#application"),
  (index, t, reduce) => {
    if (current !== index) {
      current = index;
      $("#phase").textContent = "0" + (1 + index);
      $(".instruction h2").textContent = scenes[index][0];
      $(".instruction p").textContent = scenes[index][1];
    }
    progress = index + (reduce ? 0.74 : t);
    display();
  },
  player(),
);
const observer = new IntersectionObserver(
  ([e]) => {
    if (!e.isIntersecting) return;
    observer.disconnect();
    import("./materials.js")
      .then(async (m) => {
        viewer = await m.samples(
          $(".model"),
          matchMedia("(prefers-reduced-motion:reduce)").matches,
        );
        if (viewer) {
          $(".model img").hidden = true;
          display();
          const m = await import("./workbench.js");
          const pack = $(".packline img");
          await pack.decode();
          mix = m.workbench($(".batch"), pack);
          display();
        }
      })
      .catch(console.warn);
  },
  { rootMargin: "850px" },
);
observer.observe($(".model"));
import "./motion.css";
