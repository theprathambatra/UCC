import { kitchenRenderer } from "./kitchen.js";
const colours = {
  Grout: [
    ["Snow", "ffffff"],
    ["Pearl", "fffdf3"],
    ["Porcelain", "f6f2e9"],
    ["Bone", "e9e3d5"],
    ["Linen", "ded5c4"],
    ["Limestone", "c9c3b5"],
    ["Ash", "adaba2"],
    ["Smoke", "878780"],
    ["Slate", "555653"],
    ["Coal", "292a29"],
    ["Vanilla", "fff2cb"],
    ["Wheat", "ecdbad"],
    ["Sand", "d5b990"],
    ["Biscuit", "c99f73"],
    ["Ochre", "c28a42"],
    ["Caramel", "ad713f"],
    ["Earth", "93593b"],
    ["Walnut", "724532"],
    ["Coffee", "54372c"],
    ["Espresso", "362622"],
    ["Blush", "efd9ce"],
    ["Rose", "deb1a1"],
    ["Coral", "e99271"],
    ["Sienna", "bf7355"],
    ["Clay", "ad5c41"],
    ["Paprika", "b94122"],
    ["Brick", "95382d"],
    ["Rust", "823c2d"],
    ["Damson", "69353e"],
    ["Mulberry", "492534"],
    ["Sea glass", "deeee5"],
    ["Celadon", "c4d2b8"],
    ["Sage", "a0b297"],
    ["Olive", "83845a"],
    ["Moss", "617353"],
    ["Fern", "38684b"],
    ["Jade", "36746c"],
    ["Lagoon", "196466"],
    ["Pine", "214b43"],
    ["Spruce", "172f2b"],
    ["Ice", "e8f2f9"],
    ["Sky", "b2d3e6"],
    ["Mist", "9daeb6"],
    ["Denim", "688da2"],
    ["Ocean", "36739d"],
    ["Peacock", "10576b"],
    ["Cobalt", "284691"],
    ["Indigo", "2f3e68"],
    ["Ink", "253143"],
    ["Midnight", "141c2d"],
    ["Dove", "eeedea"],
    ["Silver", "cbcfd0"],
    ["Pewter", "9ca1a4"],
    ["Steel", "757f86"],
    ["Graphite", "42484e"],
    ["Lilac", "d6c5df"],
    ["Heather", "ae93ac"],
    ["Fig", "805b7a"],
    ["Aubergine", "50364d"],
    ["Black", "101010"],
  ],
  Tile: [
    ["Chalk", "f9f7f0"],
    ["Cream", "efdfbc"],
    ["Shell", "dbc7b6"],
    ["Mist", "bbc3c1"],
    ["Cement", "8a8a86"],
    ["Charcoal", "282b2b"],
    ["Blossom", "e4b2a7"],
    ["Peach", "e89979"],
    ["Clay", "c47656"],
    ["Terracotta", "a54833"],
    ["Wine", "632530"],
    ["Aubergine", "50384e"],
    ["Seafoam", "cde3d9"],
    ["Sage", "98af91"],
    ["Olive", "89936d"],
    ["Jade", "36746c"],
    ["Forest", "1a4937"],
    ["Emerald", "114941"],
    ["Powder", "bfdbee"],
    ["Aqua", "58adb1"],
    ["Teal", "186973"],
    ["Cobalt", "294695"],
    ["Ink", "344755"],
    ["Navy", "162339"],
  ],
};
const patterns = ["Brick", "Stack", "Square", "Vertical", "Mosaic"];
const $ = (s) => document.querySelector(s);
function lookup(key, value) {
  const pair = colours[key].find(
    ([name, hex]) =>
      name.toLowerCase() === value.toLowerCase() || hex === value.toLowerCase(),
  );
  return pair
    ? { name: pair[0], hex: "#" + pair[1] }
    : /^[a-f0-9]{6}$/i.test(value)
      ? { name: "Custom", hex: "#" + value.toLowerCase() }
      : null;
}
function previewPattern(kind) {
  const canvas = document.createElement("canvas");
  canvas.width = 100;
  canvas.height = 54;
  const c = canvas.getContext("2d");
  const [w, h] = [
    [50, 18],
    [50, 18],
    [26, 27],
    [20, 54],
    [14, 14],
  ][kind];
  c.fillStyle = "#fff";
  for (let i = 0; i < 54 / h; i++)
    for (let j = -1; j < 100 / w; j++)
      c.fillRect(
        j * w + (kind === 0 && i % 2 ? w / 2 : 0),
        i * h,
        w - 3,
        h - 3,
      );
  return canvas.toDataURL();
}
export function mountStudio() {
  const q = new URLSearchParams(location.search);
  function parse(params) {
    function read(key, fallback) {
      return (
        lookup(key, params.get(key.toLowerCase()) || "") ||
        lookup(key, fallback)
      );
    }
    return {
      Grout: read("Grout", "Pearl"),
      Tile: read("Tile", "Jade"),
      pattern: patterns.includes(params.get("pattern"))
        ? params.get("pattern")
        : "Brick",
      joint: /^[1-8]$/.test(params.get("joint")) ? +params.get("joint") : 3,
    };
  }
  const initial = parse(q);
  let look = { ...initial },
    saved = null,
    mode = "Grout",
    zoom = false,
    warm = false,
    noticeTimer;
  const canvas = $("#current"),
    other = $("#before"),
    photo = $(".kitchen img"),
    divider = $("#divider");
  const paint = kitchenRenderer(photo);
  function serialise(s) {
    return new URLSearchParams({
      tile: s.Tile.hex.slice(1),
      grout: s.Grout.hex.slice(1),
      pattern: s.pattern,
      joint: s.joint,
    }).toString();
  }
  function info(s) {
    return (
      s.Tile.name +
      " tile " +
      s.Tile.hex.toUpperCase() +
      " / " +
      s.Grout.name +
      " grout " +
      s.Grout.hex.toUpperCase() +
      " / " +
      s.pattern +
      " / " +
      s.joint +
      " mm"
    );
  }
  function alertUser(t) {
    clearTimeout(noticeTimer);
    $("#notice").hidden = false;
    $("#notice").textContent = t;
    noticeTimer = setTimeout(() => ($("#notice").hidden = true), 2800);
  }
  function summary(el, s, id) {
    el.innerHTML =
      '<i style="--tile:' +
      s.Tile.hex +
      ";--joint:" +
      s.Grout.hex +
      '"></i><div><strong>' +
      id +
      s.Grout.name +
      " grout</strong><small>" +
      s.Tile.name +
      " tile · " +
      s.pattern +
      " · " +
      s.joint +
      " mm</small></div>";
    el.title = info(s);
  }
  function display(redrawBoth = true) {
    if (!photo.naturalWidth) return;
    paint(canvas, look, zoom, warm);
    if (saved && redrawBoth) paint(other, saved, zoom, warm);
  }
  function update() {
    const selected = look[mode];
    $("#colour").textContent = selected.name;
    $("#code").textContent = selected.hex.toUpperCase();
    $("#chip").style.backgroundColor = selected.hex;
    $("#custom").value = selected.hex;
    $("#custom").setAttribute(
      "aria-label",
      "Custom " + mode.toLowerCase() + " colour",
    );
    for (const btn of $("#swatches").children)
      btn.setAttribute("aria-pressed", btn.dataset.hex === selected.hex);
    for (const btn of $("#patterns").children)
      btn.setAttribute("aria-pressed", btn.title === look.pattern);
    $("#pattern").value = look.pattern;
    $("#joint").value = look.joint;
    $("#width").value = look.joint + " mm";
    $("#sample").href =
      "./contact.html?intent=sample&topic=Tile%20grout&body=" +
      encodeURIComponent(
        "Please suggest the nearest available physical grout shade. " +
          (saved ? "A. " + info(saved) + "\nB. " : "") +
          info(look),
      );
    canvas.setAttribute(
      "aria-label",
      (zoom ? "Close-up of " : "Kitchen with ") + info(look),
    );
    summary($("#active-look"), look, saved ? "B · " : "");
    display(false);
  }
  function palette(k) {
    mode = k;
    const swatches = $("#swatches");
    swatches.dataset.mode = k;
    swatches.setAttribute("aria-label", k + " colours");
    document
      .querySelectorAll("[data-palette]")
      .forEach((b) => b.setAttribute("aria-pressed", b.dataset.palette === k));
    swatches.replaceChildren(
      ...colours[k].map(([name, hex]) => {
        const b = document.createElement("button");
        b.title = name;
        b.setAttribute("aria-label", name);
        b.dataset.hex = "#" + hex;
        b.style.backgroundColor = "#" + hex;
        b.onclick = () => {
          look[k] = lookup(k, name);
          update();
        };
        return b;
      }),
    );
    update();
  }
  document
    .querySelectorAll("[data-palette]")
    .forEach((b) => (b.onclick = () => palette(b.dataset.palette)));
  patterns.forEach((name, i) => {
    const b = document.createElement("button");
    b.title = name;
    b.setAttribute("aria-label", name);
    b.style.setProperty("--pattern", "url(" + previewPattern(i) + ")");
    b.onclick = () => {
      look.pattern = name;
      update();
    };
    $("#patterns").append(b);
  });
  $("#custom").oninput = (e) => {
    look[mode] = lookup(mode, e.target.value.slice(1));
    update();
  };
  $("#joint").oninput = (e) => {
    look.joint = +e.target.value;
    update();
  };
  function split() {
    $(".kitchen").style.setProperty("--divider", divider.value + "%");
  }
  divider.oninput = split;
  function compare(on, baseline = look, splitAt = 50) {
    saved = on ? { ...baseline } : null;
    other.hidden = $("#split").hidden = $("#previous").hidden = !on;
    $("#compare").textContent = on ? "End comparison" : "Compare";
    $("#compare").setAttribute("aria-pressed", on);
    $("#compareHelp").textContent = on
      ? "A is pinned. Edit B and drag the divider to compare."
      : "Choose Compare to pin this look, then change a colour.";
    if (on) {
      summary($("#previous"), saved, "A · ");
      divider.value = splitAt;
      split();
      paint(other, saved, zoom, warm);
    }
    update();
  }
  $("#compare").onclick = () => {
    compare(!saved);
    if (saved) alertUser("A is pinned. Choose a new shade for B.");
  };
  function view(close) {
    zoom = close;
    $("#macro").setAttribute("aria-pressed", zoom);
    $("#room").setAttribute("aria-pressed", !zoom);
    $("#light").textContent = warm ? "Warm light" : "Daylight";
    $("#light").setAttribute("aria-pressed", warm);
    display();
    canvas.setAttribute(
      "aria-label",
      (zoom ? "Close-up of " : "Kitchen with ") + info(look),
    );
  }
  $("#room").onclick = () => view(false);
  $("#macro").onclick = () => view(true);
  $("#light").onclick = () => {
    warm = !warm;
    view(zoom);
  };
  $("#reset").onclick = () => {
    look = { ...initial };
    warm = false;
    compare(false);
    view(false);
    palette("Grout");
  };
  $("#share").onclick = async () => {
    const url = new URL(location.href);
    url.search = serialise(look);
    if (saved) {
      url.searchParams.set("a", serialise(saved));
      url.searchParams.set("split", divider.value);
    }
    if (zoom) url.searchParams.set("zoom", "1");
    if (warm) url.searchParams.set("warm", "1");
    url.hash = "";
    try {
      await navigator.clipboard.writeText(url.href);
      alertUser(saved ? "Comparison link copied" : "Look link copied");
    } catch {
      window.prompt("Copy the link to this look", url.href);
    }
  };
  $("#save-look").onclick = async () => {
    await photo.decode();
    display();
    const out = document.createElement("canvas");
    out.width = 1536;
    out.height = saved ? 1238 : 1192;
    const c = out.getContext("2d");
    c.drawImage(canvas, 0, 0);
    if (saved) {
      const x = (out.width * divider.value) / 100;
      c.save();
      c.beginPath();
      c.rect(0, 0, x, 1024);
      c.clip();
      c.drawImage(other, 0, 0);
      c.restore();
      c.fillStyle = "white";
      c.fillRect(x - 2, 0, 4, 1024);
    }
    c.fillStyle = "#181917";
    c.fillRect(0, 1024, 1536, 240);
    c.fillStyle = "#fff";
    c.font = "bold 30px sans-serif";
    c.fillText("Universal   /   Grout studio", 44, 1080);
    c.font = "23px sans-serif";
    c.textAlign = "right";
    c.fillText(
      (warm ? "Warm light" : "Daylight") + "    ·    Visual reference only",
      1490,
      1080,
    );
    c.textAlign = "left";
    (saved ? [saved, look] : [look]).forEach((s, i) => {
      c.fillStyle = s.Grout.hex;
      c.fillRect(44, 1109 + 46 * i, 31, 31);
      c.fillStyle = "#fff";
      c.fillText(
        (saved ? (i ? "B   " : "A   ") : "") + info(s),
        92,
        1133 + 46 * i,
        1390,
      );
    });
    const a = document.createElement("a");
    a.download = "UCC-" + look.Tile.name + "-" + look.Grout.name + ".jpg";
    a.href = out.toDataURL("image/jpeg", 0.94);
    a.click();
  };
  photo.addEventListener("load", () => display());
  photo.addEventListener("error", () =>
    alertUser("Kitchen unavailable. Try reloading the page."),
  );
  palette("Grout");
  warm = q.get("warm") === "1";
  view(q.get("zoom") === "1");
  if (q.has("a"))
    compare(true, parse(new URLSearchParams(q.get("a"))), q.get("split") || 50);
}
