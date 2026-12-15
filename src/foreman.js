import { buildWorker } from "./mascot.js";
import { studio, T } from "./studio.js";

// One rig and renderer shared by the greeting and the product finder.
export async function foreman(reduce) {
  const hero = document.querySelector("#peek"),
    host = document.querySelector("#foreman"),
    controls = document.querySelector(".spin"),
    logo = document.querySelector(".signature img");
  await logo.decode();
  const view = studio(6.8, 7.6, 3.32);
  if (!view) {
    hero.classList.add("unavailable");
    return;
  }
  const { canvas, scene, draw, attach } = view;
  if (reduce) controls.children[1].textContent = "Face forward";
  const { worker, upper, eyes, pupils, arms, hat } = buildWorker(scene, logo);
  worker.position.x = 0;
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
  let greeting,
    visible = false,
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
  function render(ms) {
    frame = 0;
    if (!visible) return;
    if (
      !reduce &&
      !drag &&
      ms / 1000 - last < (greeting ? 0.041 : 0.031) &&
      Math.abs(goal - heading) < 0.003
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
    worker.rotation.y = reduce
      ? goal
      : heading + focus * 0.22 + (greeting ? -0.23 : progress);
    upper.rotation.z = reduce ? 0 : idle * 0.019 + pulse * 0.12;
    upper.position.y = 2.68 + 0.021 * idle + 0.12 * pulse;
    arms[1].rotation.z =
      0.14 + 0.05 * idle + pulse * (1.38 + 0.36 * Math.sin(age * 17));
    arms[0].rotation.z = -0.08 - pulse * 0.31;
    const blink = reduce
      ? 0
      : Math.max(0, 1 - Math.abs((time % 4.5) - 2.25) * 15);
    eyes.forEach((eye, i) => {
      eye.scale.y = 1 - 0.95 * blink;
      pupils[i].position.x = (i ? -0.035 : 0.035) + focus * 0.063;
    });
    draw();
    if (!reduce) wake();
  }
  const watch = new IntersectionObserver((entries) => {
    for (const item of entries)
      if (item.isIntersecting) {
        const small = item.target === hero;
        if (greeting !== small) {
          greeting = small;
          heading = goal = spin = look = focus = 0;
          drag = null;
          attach(item.target);
          canvas.tabIndex = small ? -1 : 0;
          host.querySelector("img").hidden = true;
          controls.hidden = false;
          if (!reduce) start = clock() - 0.15;
        }
      }
    const rect = (greeting ? hero : host).getBoundingClientRect();
    visible = rect.bottom > 0 && rect.top < innerHeight;
    wake();
  });
  watch.observe(hero);
  watch.observe(host);
  if (!reduce) {
    document.addEventListener(
      "pointermove",
      (e) => {
        if (!visible || drag) return;
        look = (e.clientX / innerWidth) * 2 - 1;
      },
      { passive: true },
    );
    hero.parentElement.onpointerenter = wave;
    function sync() {
      const r = host.getBoundingClientRect();
      progress =
        -1.2 * T.MathUtils.smoothstep(r.top, innerHeight * 0.4, innerHeight);
    }
    addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    sync();
  }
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
    if (greeting || !e.isPrimary) return;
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
    watch.disconnect();
    canvas.hidden = true;
    hero.classList.add("unavailable");
    host.querySelector("img").hidden = false;
    controls.hidden = true;
  };
  return () => {
    front();
    if (!reduce) wave();
  };
}
