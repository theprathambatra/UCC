// Playback drives the same scroll position as touch, wheel and keyboard.
export function player(smooth) {
  let frame, segment, last, elapsed, points, source;
  const panel = document.createElement("div");
  panel.className = "player";
  panel.hidden = true;
  panel.innerHTML =
    '<button type="button">Pause</button><progress aria-label="Playback progress" max="1" value="0"></progress><button type="button" aria-label="End playback">×</button>';
  document.body.append(panel);
  const [pause, stop] = panel.querySelectorAll("button"),
    bar = panel.querySelector("progress");
  const jump = (y) =>
    smooth
      ? smooth.scrollTo(y, { immediate: true })
      : window.scrollTo({ top: y, behavior: "instant" });
  function end() {
    cancelAnimationFrame(frame);
    frame = 0;
    panel.hidden = true;
    if (source) source.setAttribute("aria-pressed", "false");
  }
  function tick(now) {
    elapsed += Math.min(100, now - last);
    last = now;
    const [y, d] = points[segment],
      t = Math.min(1, elapsed / d);
    jump(points[segment - 1][0] + (y - points[segment - 1][0]) * t);
    bar.value = (segment - 1 + t) / (points.length - 1);
    if (t === 1) {
      elapsed = 0;
      if (++segment === points.length) {
        end();
        return;
      }
    }
    frame = requestAnimationFrame(tick);
  }
  function resume() {
    last = performance.now();
    pause.textContent = "Ⅱ Pause";
    frame = requestAnimationFrame(tick);
  }
  function hold() {
    cancelAnimationFrame(frame);
    frame = 0;
    pause.textContent = "▷ Resume";
  }
  pause.onclick = () => (frame ? hold() : resume());
  stop.onclick = end;
  for (const event of ["wheel", "touchstart", "pointerdown", "keydown"]) {
    window.addEventListener(
      event,
      (e) => {
        if (panel.hidden) return;
        if (e.key === "Escape") {
          end();
          return;
        }
        if (panel.contains(e.target) && event !== "wheel") return;
        if (
          event === "keydown" &&
          ![
            " ",
            "PageDown",
            "PageUp",
            "ArrowUp",
            "ArrowDown",
            "Home",
            "End",
          ].includes(e.key)
        )
          return;
        end();
      },
      { passive: true },
    );
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && frame) hold();
  });
  window.addEventListener("orientationchange", end);
  return (button, route) => {
    end();
    source = button;
    button.setAttribute("aria-pressed", "true");
    panel.hidden = false;
    segment = 1;
    elapsed = 0;
    bar.value = 0;
    points = [[scrollY, 0], ...route];
    resume();
  };
}
export const extent = (el) =>
  Math.max(0, el.offsetHeight - el.firstElementChild.offsetHeight);
export function slideshow(section, update, play, smooth) {
  const buttons = [...section.querySelectorAll("[data-slide]")];
  const n = buttons.length,
    reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const start = section.querySelector("[data-play]");
  let active = -1,
    position = 0,
    raf = 0,
    paused = 0;
  function draw(p) {
    position = p;
    const index = Math.min(n - 1, Math.floor(p));
    if (index !== active) {
      buttons.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
      active = index;
    }
    section.style.setProperty("--progress", p / n);
    update(index, p - index, reduce);
  }
  function sync() {
    const distance = extent(section);
    if (distance > 0) {
      const p =
        n * Math.max(0, Math.min(1, (scrollY - section.offsetTop) / distance));
      if (p !== position) draw(p);
    }
  }
  function stop() {
    cancelAnimationFrame(raf);
    raf = 0;
    start.textContent = "▷ Autoplay";
  }
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        stop();
        paused = 0;
        const span = extent(section),
          p = i + 0.48;
        if (!span) {
          draw(p);
          return;
        }
        const top = section.offsetTop + (p / n) * span;
        if (smooth) smooth.scrollTo(top, { duration: 0.65 });
        else window.scrollTo({ top, behavior: "smooth" });
      }),
  );
  start.onclick = () => {
    const span = extent(section);
    if (span) {
      play(start, [
        [section.offsetTop, 650],
        [section.offsetTop + span, n * 5500],
      ]);
      return;
    }
    if (raf) {
      paused = position * 5500;
      stop();
      start.textContent = "▷ Resume";
      return;
    }
    start.textContent = "Ⅱ Pause";
    let t = paused,
      last = performance.now();
    paused = 0;
    function step(now) {
      if (!document.hidden) t += Math.min(100, now - last);
      last = now;
      draw(Math.min(n, t / 5500));
      if (t >= n * 5500) stop();
      else raf = requestAnimationFrame(step);
    }
    raf = requestAnimationFrame(step);
  };
  draw(0);
  sync();
  addEventListener("scroll", sync, { passive: true });
  addEventListener("resize", sync);
}
