import { batchRigid } from "./batch.js";
import { kit } from "./hand-tools.js";
import { buildWorker } from "./mascot.js";
import { studio, T } from "./studio.js";

// One rig and renderer shared by the greeting and the product finder.
export async function foreman(reduce) {
  const hero = document.querySelector("#peek"),
    host = document.querySelector("#foreman"),
    controls = document.querySelector(".spin"),
    logo = document.querySelector(".signature img");
  await logo.decode();
  const view = studio(6.8, 7.6, 3.32, {
    budget: 360000,
    shadowSize: 512,
    cached: true,
  });
  if (!view) {
    return;
  }
  const { canvas, scene, draw, attach } = view;
  if (reduce) controls.children[1].textContent = "Face forward";
  const { worker, upper, eyes, pupils, arms, hat } = buildWorker(scene, logo);
  worker.position.x = 0;
  batchRigid(worker, upper, ...arms, hat, ...eyes, ...pupils);
  const tools = kit(arms[1]);
  let active = 0,
    presenting = 0,
    brace = 0,
    travelTool = false;

  canvas.tabIndex = -1;
  canvas.setAttribute(
    "aria-label",
    "Turn the guide with arrow keys. Home faces forward. Tap to wave.",
  );
  canvas.setAttribute("role", "group");
  const picker = new T.Raycaster();
  let tip = -10;
  function tap(event) {
    if (reduce) {
      front();
      return;
    }
    const r = canvas.getBoundingClientRect();
    picker.setFromCamera(
      new T.Vector2(
        (2 * (event.clientX - r.left)) / r.width - 1,
        1 - (2 * (event.clientY - r.top)) / r.height,
      ),
      view.cam,
    );
    if (picker.intersectObject(hat, true).length) {
      tip = clock();
      wake();
    } else {
      front();
      wave();
    }
  }
  const clock = () => performance.now() / 1000;
  let visible = false,
    frame = 0,
    last = 0,
    heading = 0,
    goal = 0,
    spin = 0,
    look = 0,
    focus = 0,
    start = -10,
    drag = null,
    progress = 0;
  const tau = 2 * Math.PI;
  function wake() {
    if (visible && !frame) frame = requestAnimationFrame(render);
  }
  function wave() {
    start = clock();
    wake();
  }
  function turn(angle) {
    spin = 0;
    goal = angle;
    wake();
  }
  function front() {
    turn(Math.round(heading / tau) * tau);
  }
  let lastShadow = -1,
    shadowYaw = -10,
    shadowTool = -1;
  function render(ms) {
    frame = 0;
    if (!visible) return;
    if (
      !reduce &&
      !drag &&
      ms / 1000 - last <
        (ms / 1000 - start < 1.3 ||
        ms / 1000 - tip < 0.82 ||
        ms / 1000 - reaction < 0.84
          ? 0.014
          : 0.032) &&
      Math.abs(goal - heading) < 0.003
    ) {
      wake();
      return;
    }
    // Compositor movement follows every scroll frame. Reuse the existing
    // character image for small idle changes on a busy GPU.
    const scrolling = performance.now() - lastMotion < 130;
    if (
      scrolling &&
      vista.limited &&
      !reduce &&
      !drag &&
      (ms / 1000 - last < 0.09 ||
        (presenting === 1 && shadowTool === active)) &&
      ms / 1000 - start > 1.3 &&
      ms / 1000 - tip > 0.82 &&
      ms / 1000 - reaction > 0.84 &&
      Math.abs(heading - goal) < 0.003
    ) {
      wake();
      return;
    }
    const time = ms / 1000,
      dt = Math.max(0.001, Math.min(0.06, time - last)),
      age = time - start;
    last = time;
    goal += spin * dt;
    spin *= Math.exp(-6 * dt);
    heading = T.MathUtils.damp(heading, goal, drag ? 38 : 12, dt);
    focus = T.MathUtils.damp(focus, look, 10, dt);
    const pulse =
      age >= 0 && age < 1.3 ? Math.sin((Math.PI * age) / 1.3) ** 2 : 0;
    const t = time - tip;
    const nod = t >= 0 && t < 0.82 ? Math.sin((Math.PI * t) / 0.82) ** 2 : 0;
    hat.position.y = 2.805 + 0.28 * nod;
    hat.rotation.x = -0.24 * nod;
    upper.rotation.x = 0.12 * nod;
    const idle = reduce ? 0 : Math.sin(time * 2.4);
    worker.rotation.y = reduce ? goal : heading + focus * 0.16 + progress;
    const elapsed = time - reaction;
    const lift =
      elapsed >= 0 && elapsed < 0.84
        ? Math.sin((Math.PI * elapsed) / 0.84) ** 2
        : 0;
    const demonstrate = inFinder || travelTool;
    tools(active, demonstrate ? 1 - 0.63 * pulse : 0);
    upper.rotation.z = reduce
      ? 0
      : idle * 0.019 + pulse * 0.12 - 0.055 * brace - lift * 0.07;
    upper.position.y = 2.68 + 0.021 * idle + 0.12 * pulse;
    arms[1].rotation.z =
      0.12 +
      0.04 * idle +
      0.38 * brace +
      0.21 * presenting +
      0.58 * lift +
      pulse * (1.21 + 0.28 * Math.sin(age * 17));
    arms[0].rotation.z = -0.08 - pulse * 0.31;
    const blink = reduce
      ? 0
      : Math.max(0, 1 - Math.abs((time % 4.5) - 2.25) * 15);
    eyes.forEach((eye, i) => {
      eye.scale.y = 1 - 0.95 * blink;
      pupils[i].position.x = (i ? -0.035 : 0.035) + focus * 0.063;
    });
    const refresh =
      reduce ||
      drag ||
      Math.abs(worker.rotation.y - shadowYaw) > 0.12 ||
      time - lastShadow > (scrolling ? 0.55 : 0.2) ||
      shadowTool !== active ||
      pulse > 0.01 ||
      lift > 0.01;
    if (refresh) {
      lastShadow = time;
      shadowYaw = worker.rotation.y;
      shadowTool = active;
    }
    draw(!!refresh);
    if (!reduce) wake();
  }
  const vista = document.querySelector(".vista"),
    shot = vista.parentElement,
    model = document.querySelector(".model"),
    sample = model.parentElement;
  const trigger = hero.querySelector("button"),
    splitButton = document.querySelector("#fracture");
  const { lerp, smoothstep } = T.MathUtils;
  let inFinder = false,
    job = 0,
    reaction = -5,
    alive = true;
  hero.hidden = false;
  attach(hero);
  host.querySelector("img").hidden = true;
  controls.hidden = false;
  document.body.classList.add("guided");
  trigger.onclick = () => {
    splitButton.click();
    if (!reduce) wave();
  };
  trigger.onpointerenter = () => {
    if (!reduce) tip = clock();
  };
  const separate = document.querySelector("#separate");
  let layout;
  function measure() {
    layout = {
      w: shot.clientWidth,
      h: shot.clientHeight,
      base: hero.offsetWidth,
      span: shot.parentElement.offsetHeight - shot.clientHeight,
      top: host.getBoundingClientRect().top + scrollY,
      height: host.clientHeight,
      width: host.clientWidth,
    };
    sync();
  }
  function sync() {
    if (!alive) return;
    const { w, h, base, span, top, height, width } = layout;
    const stageTop = Math.min(0, span - scrollY);
    const guideTop = top - scrollY;
    const pose = vista.pose;
    const depth = pose?.depth || 0;
    const travel = smoothstep(-stageTop, 0, h);
    const land = smoothstep(depth, 0, 0.78);
    const arrive = smoothstep(innerHeight - guideTop, 0, height * 0.88);
    const inspect = separate.getAttribute("aria-pressed") === "true";
    const compact = w < 900;

    const ready = arrive === 1;
    if (ready !== inFinder) {
      inFinder = ready;
      heading = goal = spin = 0;
      drag = null;
      attach(ready ? host : hero);
      canvas.tabIndex = ready ? 0 : -1;
      if (ready && !reduce) start = clock() - 0.1;
    }

    presenting = lerp(travel, 0, arrive);
    travelTool = travel > 0.5;
    const index = Number(model.dataset.index || 0);
    active = arrive > 0.5 || ready ? job : index;
    const showHero = !!pose && vista.classList.contains("ready");
    const open = pose?.split || 0;
    brace = (1 - land) * (1 - travel);
    progress = reduce ? 0 : brace * (0.27 + 0.24 * open) + presenting * 0.34;

    if (!ready) {
      const fit = pose?.fit || 0;
      const entry = pose?.fly || 0;
      const firstX = w / 2 + (pose?.x || 0) - fit * (468 + open * 22);
      const firstY = h / 2 - (pose?.y || 0) + fit * (78 + open * 28);
      const endSize = Math.min(h * 0.53, w * 0.92);
      const size = lerp(fit * 720, endSize, land);
      const px = lerp(firstX, w / 2, land),
        py = lerp(firstY, h * 0.401, land);
      let sx = px,
        sy = py,
        sampleSize = size;
      if (travel > 0) {
        const box = sample.getBoundingClientRect(),
          layer = model.getBoundingClientRect();
        sampleSize = Math.min(box.width * 0.47, layer.height * 0.88);
        sx = box.left + box.width * 0.202;
        sy = layer.top + layer.height * 0.5 + sampleSize * 0.045;
      }
      const toSide = smoothstep(travel, 0, 0.65);
      const fromSide = smoothstep(arrive, 0.36, 1);
      let x = lerp(lerp(px, sx, toSide), w / 2, fromSide);
      let y = lerp(lerp(py, sy, travel), guideTop + height / 2, arrive);
      let scale = lerp(
        lerp(size, sampleSize, travel),
        Math.min(height, (width * 7.6) / 6.8),
        arrive,
      );
      // Clear headings and controls as the character passes each chapter boundary.
      const through = Math.sin(Math.PI * travel),
        exit = Math.sin(Math.PI * arrive);
      if (reduce) {
        if (travel < 0.5) {
          x = firstX;
          y = firstY + stageTop;
          scale = fit * 720;
        } else if (arrive > 0.5) {
          x = w / 2;
          y = guideTop + height / 2;
          scale = height;
        } else {
          x = sx;
          y = sy;
          scale = sampleSize;
        }
      } else if (compact) {
        const sweep = Math.max(through, exit);
        x = lerp(x, -sampleSize * 0.45, smoothstep(sweep, 0, 0.91));
        scale *= 1 - 0.48 * sweep;
      } else {
        x = lerp(x, Math.min(w * 0.118, 142), Math.max(through, exit));
        scale *= 1 - 0.57 * Math.max(through, exit);
      }
      if (
        (!showHero && travel < 0.5) ||
        (inspect && travel >= 0.5 && arrive < 0.5)
      )
        scale = 0;
      scale *= 1 - 0.55 * entry;

      hero.style.transform =
        "translate3d(" +
        (x - scale / 2) +
        "px," +
        (y - scale / 2) +
        "px,0) scale(" +
        scale / base +
        ")";
      visible = scale > 1 && y + scale / 2 > 0 && y - scale / 2 < innerHeight;
    } else visible = guideTop + height > 0;
    const disabled =
      !visible || ready || travel > 0.01 || depth > 0.12 || splitButton.hidden;
    if (trigger.hidden !== disabled) trigger.hidden = disabled;
    wake();
  }
  measure();
  vista.onPose = sync;
  vista.refreshScene?.();
  const watch = new ResizeObserver(measure);
  for (const item of [shot, host, model, hero, document.body])
    watch.observe(item);
  // The monument owns the first scroll interval. Past it, run once per frame.
  let scheduled = false,
    lastMotion = -Infinity;
  function schedule() {
    lastMotion = performance.now();
    if (scheduled) return;
    scheduled = true;
    requestAnimationFrame(() => {
      scheduled = false;
      if (scrollY > layout.span || !vista.pose || reduce) sync();
    });
  }
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", measure);
  document.querySelector("#separate").addEventListener("click", sync);
  const selection = new MutationObserver(() => {
    if (!reduce) reaction = clock();
    schedule();
  });
  selection.observe(model, {
    attributes: true,
    attributeFilter: ["data-index"],
  });
  sync();
  if (!reduce)
    document.addEventListener(
      "pointermove",
      (e) => {
        if (!visible || drag) return;
        const rect = canvas.getBoundingClientRect();
        look = T.MathUtils.clamp(
          (e.clientX - rect.left - rect.width / 2) / rect.width,
          -1,
          1,
        );
      },
      { passive: true },
    );
  controls.children[0].onclick = () => turn(goal - Math.PI / 2);
  controls.children[1].onclick = () => {
    front();
    if (!reduce) wave();
  };
  controls.children[2].onclick = () => turn(goal + Math.PI / 2);
  canvas.onkeydown = (e) => {
    if (["Home", "ArrowLeft", "ArrowRight", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      if (e.key === "Home") front();
      else if (e.key.startsWith("Arrow"))
        turn(goal + ((e.key === "ArrowLeft" ? -1 : 1) * Math.PI) / 2);
      else controls.children[1].click();
    }
  };
  canvas.onpointerdown = (e) => {
    if (!inFinder || !e.isPrimary) return;
    canvas.setPointerCapture(e.pointerId);
    spin = 0;
    drag = { x: e.clientX, first: e.clientX, t: e.timeStamp, v: 0 };
  };
  canvas.onpointermove = (e) => {
    if (!drag || !e.isPrimary) return;
    const delta = ((e.clientX - drag.x) * tau) / canvas.clientWidth;
    drag.v = (delta * 1000) / Math.max(12, e.timeStamp - drag.t);
    drag.t = e.timeStamp;
    drag.x = e.clientX;
    turn(goal + delta);
  };
  canvas.onpointerup = (e) => {
    if (!drag) return;
    if (Math.abs(e.clientX - drag.first) < 5) tap(e);
    else if (!reduce && e.timeStamp - drag.t < 90)
      spin = T.MathUtils.clamp(drag.v, -6, 6);
    drag = null;
    wake();
  };
  canvas.onlostpointercapture = () => (drag = null);
  canvas.onwebglcontextlost = () => {
    visible = false;
    alive = false;
    document.body.classList.remove("guided");
    hero.hidden = true;
    selection.disconnect();
    vista.onPose = null;
    vista.refreshScene?.();
    watch.disconnect();
    canvas.hidden = true;

    host.querySelector("img").hidden = false;
    controls.hidden = true;
  };
  return (i) => {
    job = active = i;
    if (!reduce) reaction = clock();
    front();
    wake();
  };
}
