export function mountStudio() {
  const $ = (s) => document.querySelector(s);
  const tiles = {
    Jade: "#36746c",
    Chalk: "#f9f7f0",
    Clay: "#c47656",
    Ink: "#344755",
    Olive: "#89936d",
    Mist: "#bbc3c1",
  };
  const grouts = {
    Pearl: "#fffdf3",
    Sand: "#d5b990",
    Ash: "#adaba2",
    Slate: "#555653",
    Coal: "#292a29",
    Earth: "#93593b",
  };
  const tile = new URLSearchParams(location.search).get("tile");
  const initial = {
    Tile: Object.keys(tiles).find((k) => k.toLowerCase() === tile) || "Jade",
    Grout: "Pearl",
    Pattern: "Brick",
  };
  const choice = { ...initial };
  const joint = $("#joint"),
    canvas = $("canvas"),
    ctx = canvas.getContext("2d"),
    photo = $(".kitchen img");
  for (const [key, options] of Object.entries({
    Tile: tiles,
    Grout: grouts,
    Pattern: { Brick: "", Stack: "", Square: "" },
  })) {
    const box = document.createElement("fieldset");
    box.innerHTML =
      "<legend>" +
      key +
      ' <output></output></legend><div class="choices"></div>';
    for (const [label, colour] of Object.entries(options)) {
      const b = document.createElement("button");
      if (colour) b.style.setProperty("--paint", colour);
      else b.textContent = label;
      b.title = label;
      b.setAttribute("aria-label", label);
      b.onclick = () => {
        choice[key] = label;
        update();
      };
      box.lastElementChild.append(b);
    }
    $("#swatches").append(box);
  }
  function paint() {
    const w = choice.Pattern === "Square" ? 144 : 252,
      h = choice.Pattern === "Square" ? 144 : 120,
      g = +joint.value * 1.48;
    ctx.clearRect(0, 0, 1536, 760);
    ctx.save();
    // Limit the material study to the central panel, between the vase and the machine.
    ctx.beginPath();
    ctx.rect(306, 0, 1008, 760);
    ctx.clip();
    ctx.fillStyle = grouts[choice.Grout];
    ctx.fillRect(0, 0, 1536, 760);
    for (let row = 0; row < Math.ceil(760 / h); row++) {
      for (let col = -4; col <= 7; col++) {
        const x =
            306 + col * w + (choice.Pattern === "Brick" && row % 2 ? w / 2 : 0),
          y = 760 - (row + 1) * h;
        ctx.fillStyle = tiles[choice.Tile];
        ctx.fillRect(x + g / 2, y + g / 2, w - g, h - g);
        const glow = ctx.createLinearGradient(x, y, x + w * 0.25, y + h);
        glow.addColorStop(0, "#ffffff2b");
        glow.addColorStop(0.09, "#fff1");
        glow.addColorStop(
          1,
          "rgba(0,0,0," + (0.043 + 0.035 * Math.sin(row * 47 + col * 81)) + ")",
        );
        ctx.fillStyle = glow;
        ctx.fillRect(x + g / 2, y + g / 2, w - g, h - g);
        ctx.strokeStyle = "#0003";
        ctx.lineWidth = 1.5;
        ctx.strokeRect(x + g / 2, y + g / 2, w - g, h - g);
        ctx.fillStyle = "#ffffff70";
        ctx.fillRect(x + g / 2, y + g / 2 + 1, w - g, 2);
      }
    }
    // Preserve daylight and surface grain without tinting pearl grout brown.
    if (photo.complete && photo.naturalWidth) {
      ctx.globalCompositeOperation = "multiply";
      ctx.filter = "grayscale(1) brightness(133%)";
      ctx.drawImage(photo, 0, 0);
    }
    ctx.restore();
  }
  function description() {
    return (
      choice.Tile +
      " tile / " +
      choice.Grout +
      " grout / " +
      choice.Pattern +
      " / " +
      joint.value +
      " mm"
    );
  }
  function update() {
    Object.keys(choice).forEach((key, i) => {
      const field = document.querySelectorAll("fieldset")[i];
      field.querySelector("output").textContent = choice[key];
      field
        .querySelectorAll("button")
        .forEach((btn) =>
          btn.setAttribute("aria-pressed", btn.title === choice[key]),
        );
    });
    $("#width").value = joint.value + " mm";
    $("#sample").href =
      "./contact.html?intent=sample&topic=Tile%20grout&body=" +
      encodeURIComponent(
        "I would like a physical sample close to this study. " + description(),
      );
    paint();
  }
  photo.addEventListener("load", paint);
  joint.oninput = update;
  $("#reset").onclick = () => {
    Object.assign(choice, initial);
    joint.value = 3;
    update();
  };
  $("#save-look").onclick = async () => {
    await photo.decode();
    const out = document.createElement("canvas");
    out.width = 1536;
    out.height = 1140;
    const c = out.getContext("2d");
    c.drawImage(photo, 0, 0);
    c.drawImage(canvas, 0, 0);
    c.globalCompositeOperation = "source-over";
    c.fillStyle = "#171817";
    c.fillRect(0, 1024, 1536, 116);
    c.fillStyle = "white";
    c.font = "bold 31px sans-serif";
    c.fillText("Universal   /   Grout studio", 48, 1094);
    c.font = "27px sans-serif";
    c.fillText(description() + "   ·   Visual reference only", 550, 1094, 938);
    const link = document.createElement("a");
    link.download = "UCC-" + choice.Tile + "-" + choice.Grout + ".jpg";
    link.href = out.toDataURL("image/jpeg", 0.93);
    link.click();
  };
  update();
}
