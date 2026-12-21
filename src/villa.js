import { materialSection } from "./section.js";
const areas = [
  {
    title: "Interior walls",
    short: "Walls",
    zone: "Living room",
    at: [42, 48],
    path: "M28 42L46 43L46 54L30 53Z",
    summary:
      "A thin paint finish reveals every ridge in the wall. Ready Plaster levels the masonry underneath, giving the final coat a flat surface.",
    guide: ["How to plaster", "./ready-plaster.html#application"],
    layers: [
      [
        "brick",
        "Clay brick",
        "Prepare the base",
        "Brush off dust, fill deep joints and lightly mist the brick. Check the junctions with concrete columns for reinforcement.",
      ],
      [
        "plaster",
        "Ready Plaster",
        "Level the surface",
        "Mix a 40 kg bag with 5–7 L of clean water. Trowel on an even coat and leave it for 16–24 hours before starting the curing routine.",
      ],
      [
        "paint",
        "Final finish",
        "Check before painting",
        "Check for high spots under side lighting. Let the plaster cure and dry before applying a compatible finishing system.",
      ],
    ],
  },
  {
    title: "Roof terrace",
    short: "Terrace",
    zone: "Rooftop",
    at: [42, 15],
    path: "M5 18L29 8L41 9L39 11L57 11L56 20Z",
    summary:
      "Rain needs a route to the drain. The slope carries it away while a continuous coating below the tiles protects the concrete.",
    layers: [
      [
        "slab",
        "Slab & slope",
        "Follow the water",
        "Identify the low points and outlets. Check the prepared screed falls towards the drain, including beside the planter.",
      ],
      [
        "seal",
        "Uni Guard A",
        "Seal the transitions",
        "Carry the specified waterproof coating over the prepared base and into the approved wall, outlet and corner details. Check continuity before covering it.",
      ],
      [
        "bond",
        "Exterior adhesive",
        "Bond the paving",
        "Use an exterior-rated adhesive compatible with the cured coating and the paving. Confirm contact under a lifted tile.",
      ],
      [
        "paving",
        "Terrace tiles",
        "Keep the drainage path clear",
        "Keep outlet edges clear and carry the specified movement joints through the finish. Confirm drainage before handover.",
      ],
    ],
  },
  {
    title: "Shower walls",
    short: "Shower",
    zone: "Upper floor",
    at: [62, 30],
    path: "M58 23L67 24L67 39L58 40Z",
    summary:
      "Water can pass through tile joints. The waterproof layer behind the adhesive keeps moisture away from the shower wall.",
    layers: [
      [
        "slab",
        "Wall base",
        "Prepare the backing",
        "Check that the cement-based backing is sound and flat. Plan the corners, wall-to-floor junction and pipe openings before coating.",
      ],
      [
        "seal",
        "Uni Guard A",
        "Protect hidden corners",
        "Apply the specified waterproofing to the prepared backing. Seal pipe penetrations and corners with compatible details before setting tile.",
      ],
      [
        "bond",
        "Wet-area adhesive",
        "Select for water exposure",
        "Use an adhesive approved for shower walls, the chosen tile and the membrane. Tile Fix 111 is for dry interiors only.",
      ],
      [
        "teal",
        "Tile & grout",
        "Finish the wet surface",
        "Fill the ordinary tile joints with a compatible wet-area grout. Keep movement joints free for the specified flexible seal.",
      ],
    ],
  },
  {
    title: "Dining floor",
    short: "Dining",
    zone: "Ground floor",
    at: [75, 60],
    path: "M64 55L82 55L82 63L63 62Z",
    summary:
      "A well-bedded tile transfers foot traffic to the screed. The adhesive fills the space beneath the ceramic so its edges and corners have support.",
    guide: ["Check my tile", "./tile-fix-111.html#check"],
    layers: [
      [
        "slab",
        "Dry screed",
        "Verify the floor",
        "Check the cement screed is sound, clean, level and dry. Measure your ceramic tile and check the absorption stated on its carton.",
      ],
      [
        "bond",
        "Tile Fix 111",
        "Bed an eligible tile",
        "For qualifying ceramic or clay tiles above 3% absorption in dry interiors, comb parallel ridges and slide the tile across them. Lift a test tile to check contact.",
      ],
      [
        "ceramic",
        "Ceramic & grout",
        "Protect the new floor",
        "Clean the joints before the adhesive sets. For Tile Fix 111, wait at least 24 hours before grouting or allowing foot traffic.",
      ],
    ],
  },
  {
    title: "Pool basin",
    short: "Pool",
    zone: "Courtyard",
    at: [68, 70],
    path: "M54 64L81 65L79 76L48 74Z",
    summary:
      "A pool stays under water for long periods. The concrete shell, waterproof layer and tile system must work together under continuous immersion.",
    layers: [
      [
        "slab",
        "Pool shell",
        "Review the shell",
        "Have the project engineer assess the shell, cracks, movement joints and fittings. Resolve leakage paths before the surface is covered.",
      ],
      [
        "seal",
        "Uni Guard A",
        "Keep the barrier continuous",
        "Confirm the waterproofing specification around returns, lights, drains and wall junctions. Arrange the specified tests before tiling.",
      ],
      [
        "bond",
        "Pool adhesive",
        "Check immersion approval",
        "Confirm the adhesive is approved for continuous immersion, the waterproofing and the mosaic backing. Verify contact beneath the tiles.",
      ],
      [
        "mosaic",
        "Mosaic & grout",
        "Plan the first fill",
        "Use an immersion-rated grout and the specified joint seals. Get the full curing and filling schedule from the system supplier before adding water.",
      ],
    ],
  },
];
const $ = (s) => document.querySelector(s);
export function mountVilla() {
  const canvas = $("#sectionView");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const diagram = materialSection(canvas, (i) => {
    stop();
    pick(i, true);
  });
  let current = 0,
    step = 0,
    timer,
    assembled = false;
  const num = (i) => String(i + 1).padStart(2, "0");
  function toggle(b, on) {
    b.setAttribute("aria-pressed", on);
  }
  function setMode(detail) {
    $("#modelHouse").hidden = detail;
    $("#closeup").hidden = !detail;
    toggle($("#houseMode"), !detail);
    toggle($("#detailMode"), detail);
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    toggle($("#auto"), false);
    $("#auto").textContent = "▷ Play tour";
  }
  function choose(i) {
    stop();
    show(i, true);
  }
  const pins = [],
    rooms = [];
  areas.forEach((area, i) => {
    const b = document.createElement("button");
    b.className = "pin";
    b.setAttribute("aria-label", area.title);
    b.innerHTML = "<span>" + num(i) + "</span><b>" + area.title + "</b>";
    b.style.left = area.at[0] + "%";
    b.style.top = area.at[1] + "%";
    b.onclick = () => {
      choose(i);
      if (b.matches(":focus-visible")) rooms[i].focus({ preventScroll: true });
    };
    $("#pins").append(b);
    pins.push(b);
    const r = document.createElement("button");
    r.className = "room";
    r.innerHTML = '<i data-photo="' + i + '"></i>' + area.short;
    r.onclick = () => choose(i);
    $("#rooms").append(r);
    rooms.push(r);
  });
  function pick(n, expand = false) {
    step = n;
    if (expand) assembled = false;
    const area = areas[current],
      layer = area.layers[n];
    Array.from($("#layers").children).forEach((b, i) => toggle(b, i === n));
    $("#instruction strong").textContent = num(n) + "  /  " + layer[2];
    $("#instruction p").textContent = layer[3];
    $("#join").textContent = assembled ? "Separate layers" : "Assemble";
    toggle($("#join"), assembled);
    diagram.update(
      area.layers.map((l) => l[0]),
      current === 0 || current === 2,
      n,
      assembled,
    );
  }
  function show(index, detail) {
    current = (index + areas.length) % areas.length;
    const area = areas[current];
    assembled = false;
    rooms.forEach((r, i) => {
      toggle(r, i === current);
      toggle(pins[i], i === current);
    });
    $("#spotlight").setAttribute("d", "M0 0H100V100H0Z " + area.path);
    $("#edge").setAttribute("d", area.path);
    $("#closeup").dataset.photo = current;
    $("#closeup").setAttribute(
      "aria-label",
      area.title + " in the " + area.zone.toLowerCase(),
    );
    setMode(detail);
    $("#area").textContent = area.title;
    $("#purpose").textContent = area.summary;
    $("#part").textContent = num(current) + " / 05   ·   " + area.zone;
    const topic = encodeURIComponent(area.title + " / " + area.layers[1][1]);
    const url = "./contact.html?intent=advice&topic=" + topic;
    $("#guideLink").href = area.guide?.[1] || url;
    $("#guideLink").textContent =
      (area.guide?.[0] || "Discuss waterproofing") + " →";
    $("#askLink").href = area.guide ? url : "./references.html#residential";
    $("#askLink").textContent = area.guide ? "Ask UCC" : "Technical sources";
    $("#layers").replaceChildren(
      ...area.layers.map((l, i) => {
        const b = document.createElement("button");
        b.innerHTML = "<span>" + num(i) + "</span>" + l[1];
        b.onclick = () => {
          stop();
          pick(i, true);
        };
        return b;
      }),
    );
    pick(1);
    if (!reduced.matches) {
      if (detail)
        $("#closeup").animate(
          [
            { opacity: 0.6, transform: "scale(1.075)" },
            { opacity: 1, transform: "scale(1)" },
          ],
          { duration: 580, easing: "ease-out" },
        );
      $("#area").animate(
        [
          { transform: "translateY(8px)", opacity: 0.5 },
          { transform: "none", opacity: 1 },
        ],
        { duration: 300 },
      );
    }
  }
  $("#houseMode").onclick = () => {
    stop();
    setMode(false);
  };
  $("#detailMode").onclick = () => {
    stop();
    setMode(true);
  };
  $("#join").onclick = () => {
    stop();
    assembled = !assembled;
    pick(step);
  };
  $("#next").onclick = () => choose(current + 1);
  $("#prev").onclick = () => choose(current - 1);
  $("#auto").onclick = () => {
    if (timer) return stop();
    $("#auto").textContent = "Ⅱ Pause";
    toggle($("#auto"), true);
    setMode(true);
    pick(0, true);
    timer = setInterval(() => {
      if (step + 1 < areas[current].layers.length) pick(step + 1);
      else {
        show(current + 1, true);
        pick(0);
      }
    }, 5500);
  };
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  });
  $(".blueprint").onkeydown = (e) => {
    if (e.key === "Escape") {
      stop();
      setMode(false);
      pins[current].focus({ preventScroll: true });
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key))
      return;
    e.preventDefault();
    stop();
    const direction = ["ArrowLeft", "ArrowUp"].includes(e.key) ? -1 : 1;
    if (e.target.closest("#layers")) {
      const n = areas[current].layers.length;
      pick((step + direction + n) % n, true);
      $("#layers").children[step].focus({ preventScroll: true });
    } else {
      const house = !$("#modelHouse").hidden;
      show(current + direction, !house);
      (house ? pins : rooms)[current].focus({ preventScroll: true });
    }
  };
  const start = areas.findIndex(
    (area) => area.short.toLowerCase() === location.hash.slice(1),
  );
  show(Math.max(0, start), start !== -1);
}
