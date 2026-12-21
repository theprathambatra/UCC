const chapters = [
  [
    "Prepare",
    "Prep the wall",
    "Brush off dust, dirt, fungus and algae. Remove grease, oil and loose material. Fill large gaps with suitable mortar.",
    "Lightly mist the wall with water. Avoid pouring water directly onto the surface.",
  ],
  [
    "Reinforce",
    "Check the base",
    "Roughen concrete or use Universal Hack-Aid. Cement slurry is another option on concrete. Brick needs no slurry or bonding chemical.",
    "Reinforce joints and corners with chicken mesh or fibre mesh.",
  ],
  [
    "Mix",
    "Water first",
    "Pour clean water into the mixing trough. Add the powder slowly while using a high-speed mixer.",
    "Mix until smooth and lump-free, then rest for 3–5 minutes. Never add cement, sand or waterproofing chemicals.",
  ],
  [
    "Apply",
    "Spread evenly",
    "Trowel the plaster onto the wall using standard site practice. A light sprinkle of dry Ready Plaster can help the trowel glide. Never sprinkle cement or sand.",
    "Let the first coat become semi-dry before applying a second coat.",
  ],
  [
    "Clean",
    "Rinse tools",
    "Wash the trowel, trough and mixer with clean water. Clear wet plaster from the blade edges and mixer paddles.",
    "Once the plaster hardens, it can only be removed mechanically.",
  ],
  [
    "Cure",
    "Let it set",
    "Leave the plaster undisturbed for 16–24 hours before curing.",
    "Ask a Universal technician about your site conditions before full-scale application.",
  ],
];
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const brick = `<path fill="#b8c5ca" d="M100 101h354v267H100z"/><path fill="#853718" d="M454 101l35-20v266l-35 21z"/><path fill="#ffb277" d="M100 101l35-20h354l-35 20z"/>
<g clip-path="url(#wall)">${many(7, (j) => many(5, (i) => `<rect x="${102 + i * 89 - (j % 2) * 44}" y="${103 + j * 38}" width="85" height="34" rx="2" fill="${["#dd5623", "#ed6c31", "#f88444"][(j + i * 2) % 3]}"/>`))}</g>`;
const trowel = `<g transform="rotate(-22)"><rect x="-90" y="-45" width="180" height="90" rx="6" fill="url(#metal)"/><path d="M-84 37H85M-45 0h90" /><path stroke-width="12" d="M-39 0v-17h78V0"/><rect x="-52" y="-30" width="104" height="24" rx="8" fill="#ff691e"/><path d="M-45-23h90" stroke="#ffbd70"/></g>`;
const bucket = `<path fill="#1c3349" d="M117 269l33 110q125 54 250 0l33-110z"/><path fill="#365770" d="M145 288l25 91 57 12-10-84z"/><ellipse cx="275" cy="268" rx="160" ry="43" fill="#748899"/><ellipse cx="275" cy="268" rx="149" ry="35" fill="#122435"/><ellipse cx="275" cy="276" rx="143" ry="27" fill="#75cfff"/>`;
const scenes = [
  brick +
    `<g id="dust" fill="#865834" stroke="none">${many(44, (i) => `<circle cx="${145 + ((i * 37) % 195)}" cy="${155 + ((i * 43) % 144)}" r="${2 + (i % 4)}"/>`)}</g>
 <g id="brush" transform="translate(175 153) rotate(-30)"><path fill="#ffc567" d="M-33 0v65h66V0z"/>${many(10, (i) => `<path stroke-width="2" d="M${i * 6 - 28} 30v35"/>`)}<rect x="-37" width="74" height="27" fill="url(#metal)"/><path fill="#ff6317" d="M-37 0v-17l24-9v-61a13 13 0 0 1 26 0v61l24 9V0z"/></g>
 <g id="mist" fill="#36b4ff" stroke="none">${many(48, (i) => `<circle cx="${135 + ((i * 53) % 290)}" cy="${130 + ((i * 83) % 210)}" r="${3 + (i % 4)}"/>`)}</g>`,
  brick +
    `<path fill="url(#metal)" d="M100 101h171v267H100z"/><g id="mesh" clip-path="url(#meshArea)">${many(32, (i) => `<path d="M190 ${i * 14}l170-170M190 ${i * 14 - 140}l170 170" stroke-width="1.8"/>`)}</g><g fill="#fc661e">${[126, 337].map((y) => [231, 311].map((x) => `<circle cx="${x}" cy="${y}" r="8"/>`).join("")).join("")}</g>`,
  bucket +
    `<g id="mix"><ellipse fill="#aaa69f" cx="275" cy="277" rx="142" ry="26"/><g id="swirl">${many(3, (i) => `<ellipse cx="275" cy="276" rx="${45 + i * 38}" ry="${7 + i * 6}" fill="none" stroke="#6a6660" stroke-dasharray="57 13"/>`)}</g></g>
 <g id="powder" stroke="none" fill="#b7b4ac">${many(60, (i) => `<circle cx="${190 + ((i * 13) % 30)}" cy="${114 + ((i * 19) % 157)}" r="${3 + (i % 5)}"/>`)}</g>
 <g id="pack" transform="translate(188 93) rotate(32)"><rect x="-89" y="-40" width="159" height="109" rx="6" fill="#fff"/><rect x="-89" y="29" width="159" height="40" fill="#d92c27"/><text x="-76" y="11" font-size="28" stroke="none" font-family="Barlow Condensed" font-weight="900">UNIVERSAL</text></g>
 <g id="drill" transform="translate(328 103) rotate(14)"><path stroke-width="10" d="M0 0v181"/><rect x="-21" y="18" width="42" height="42" rx="6"/><rect x="-44" y="-34" width="88" height="76" rx="11" fill="#ff6517"/><path d="M-44-17h-40v29h40M44-17h40v29H44" fill="none" stroke-width="11"/><path d="M-22 1h44M-22 11h44M-22 21h44"/></g>`,
  brick +
    `<g clip-path="url(#wall)"><path id="plaster" stroke="#c2c6c5" stroke-width="113" fill="none" stroke-linecap="round" d="M130 360V117Q130 85 176 85T222 117V350Q222 390 268 390T314 350V120Q314 85 362 85T410 120V355"/></g><g id="float">${trowel}</g>`,
  bucket +
    `<g id="wash" transform="translate(257 187)">${trowel}</g><g id="water" fill="#43bafe" stroke="white">${many(11, (i) => `<path transform="translate(${152 + i * 24} ${245 - ((i * 19) % 48)})" d="M0 0q-16 27 0 27T0 0"/>`)}</g>`,
  brick +
    `<rect x="100" y="101" width="354" height="267" fill="url(#metal)"/><g transform="translate(277 232)"><circle r="103" fill="white"/><circle r="92" stroke="#f56521" fill="none" stroke-width="8"/>${many(12, (i) => `<path transform="rotate(${i * 30})" d="M0-78v9" stroke-width="5"/>`)}<path d="M0-48V0" stroke-width="10"/><path id="hand" d="M0 0V-65" stroke="#f45319" stroke-width="6"/><circle r="6"/></g>`,
];
export function guide(gsap, ScrollTrigger, reduce) {
  const $ = (s) => document.querySelector(s);
  $(".visual").innerHTML =
    `<svg aria-hidden="true" viewBox="0 0 550 455" stroke="#13283a" stroke-width="3" stroke-linejoin="round" fill="#13283a">
 <defs><linearGradient id="metal" x2=".8" y2="1"><stop stop-color="#9ba9ae"/><stop offset=".5" stop-color="#eef3f6"/><stop offset="1" stop-color="#a0aeb7"/></linearGradient><clipPath id="wall"><rect x="100" y="101" width="354" height="267"/></clipPath><clipPath id="meshArea"><rect x="213" y="101" width="116" height="267"/></clipPath></defs>
 <circle cx="275" cy="225" r="219" fill="#ffbf32" stroke="none"/><ellipse cx="276" cy="385" rx="201" ry="22" fill="#112437" opacity=".12" stroke="none"/>
 ${scenes.map((s, i) => '<g data-stage="' + i + '">' + s + "</g>").join("")}</svg>`;
  const tips = [
    "Mist 5–10 minutes before plastering",
    "Use mesh around service openings",
    "5–7 L water per 40 kg",
    "Second coat above 15 mm",
    "Rinse immediately",
    "Cure for at least 3 days",
  ];
  $(".lesson").insertAdjacentHTML(
    "beforeend",
    `<div class="transport">
    <button id="backStep" aria-label="Previous step">←</button>
    <button id="nextStep" aria-label="Next step">→</button>
    <button id="replay"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 10a8.5 8.5 0 1 1 .4 6M4 4v6h6"/></svg> Replay step</button></div>`,
  );
  let display,
    tween,
    lastT = 0;
  const nearby = new IntersectionObserver(
    ([entry]) => {
      if (!entry.isIntersecting) return;
      nearby.disconnect();
      import("./workbench.js")
        .then(({ workbench }) => {
          display = workbench($(".visual"));
          display?.(active, lastT);
        })
        .catch(console.warn);
    },
    { rootMargin: "0px 0px 100px 0px" },
  );
  nearby.observe($(".lesson"));
  $(".steps").innerHTML = chapters
    .map(
      ([label, title, a, b], i) =>
        `<article><strong>STEP 0${i + 1} <span> / 06</span></strong><h2>${title}</h2><p>${a}</p><p>${b}</p><div class="tip"><b>✓</b>${tips[i]}</div></article>`,
    )
    .join("");
  $(".controls").innerHTML = chapters
    .map(
      ([label], i) =>
        `<button data-index="0${i + 1}" aria-label="Step ${i + 1}, ${label}">0${i + 1} &nbsp; ${label}</button>`,
    )
    .join("");
  const controls = [...document.querySelectorAll(".controls button")];
  const all = (s) => [...document.querySelectorAll(s)];
  const groups = all("[data-stage]"),
    articles = all(".steps article");
  const timelines = scenes.map(() =>
    gsap.timeline({ paused: true, defaults: { ease: "none" } }),
  );
  timelines[0]
    .to("#brush", { x: 375, y: 212, duration: 0.25 })
    .to("#brush", { x: 146, y: 272, duration: 0.25 })
    .to("#brush", { x: 399, y: 315, duration: 0.25 })
    .to("#dust", { y: 70, opacity: 0, duration: 0.65 }, 0.08)
    .fromTo(
      "#mist",
      { opacity: 0, y: -38 },
      { opacity: 1, y: 0, duration: 0.27 },
      0.73,
    );
  timelines[1].from("#mesh", { scaleY: 0, svgOrigin: "271 101", duration: 1 });
  timelines[2]
    .to("#pack", { rotation: 54, svgOrigin: "188 93", duration: 0.35 })
    .fromTo(
      "#powder",
      { opacity: 0, y: -30 },
      { opacity: 1, y: 10, duration: 0.34 },
      0,
    )
    .to("#powder", { opacity: 0, duration: 0.18 })
    .from("#mix", { opacity: 0, duration: 0.47 }, 0.24)
    .to(
      "#drill",
      { x: 295, rotation: 4, repeat: 3, yoyo: true, duration: 0.21 },
      0.16,
    )
    .to("#swirl", { strokeDashoffset: -280, duration: 0.74 }, 0.26);
  const path = $("#plaster"),
    len = path.getTotalLength();
  path.style.strokeDasharray = len;
  const cursor = { t: 0 };
  function spread() {
    const { x, y } = path.getPointAtLength(cursor.t * len);
    $("#float").setAttribute("transform", `translate(${x} ${y})`);
    path.style.strokeDashoffset = len * (1 - cursor.t);
  }
  spread();
  timelines[3].to(cursor, { t: 1, duration: 1, onUpdate: spread });
  timelines[4]
    .to("#wash", {
      y: 255,
      rotation: 25,
      repeat: 3,
      yoyo: true,
      duration: 0.25,
    })
    .fromTo(
      "#water",
      { y: 34, opacity: 0 },
      { y: -45, opacity: 1, repeat: 3, duration: 0.25 },
      0,
    );
  timelines[5].to("#hand", { svgOrigin: "0 0", rotation: 1080, duration: 1 });
  let active = -1,
    trigger;
  function paintStep(t) {
    lastT = t;
    if (!display || !$(".visual").classList.contains("solid"))
      timelines[active].progress(t);
    else display(active, t);
  }
  function render(value) {
    tween?.kill();

    const index = Math.min(5, Math.floor(value)),
      t = value - index;
    if (index !== active) {
      active = index;
      $("#backStep").disabled = index === 0;
      $("#nextStep").disabled = index === 5;
      controls.forEach((button, i) => {
        button.setAttribute("aria-current", i === index ? "step" : "false");
        groups[i].classList.toggle("active", i === index);
        articles[i].classList.toggle("active", i === index);
      });
      if (!reduce)
        gsap.fromTo(
          [groups[index], articles[index]],
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.32, overwrite: true },
        );
    }
    controls.forEach((button, i) =>
      button.style.setProperty(
        "--progress",
        Math.max(0, Math.min(1, value - i)) * 100 + "%",
      ),
    );
    paintStep(reduce ? 0.72 : Math.min(1, t * 1.1));
  }
  const mm = gsap.matchMedia();
  mm.add(
    "(min-height: 601px) and (prefers-reduced-motion: no-preference)",
    () => {
      const state = { value: 0 };
      const animation = gsap.to(state, {
        value: 6,
        ease: "none",
        onUpdate: () => render(state.value),
        scrollTrigger: {
          trigger: "#application",
          start: "top top",
          end: "bottom bottom",
          scrub: true,
        },
      });
      trigger = animation.scrollTrigger;
      return () => {
        trigger = null;
        render(0);
      };
    },
  );
  render(0);
  $("#replay").onclick = () => {
    tween?.kill();
    const cursor = { t: 0 };
    tween = gsap.to(cursor, {
      t: 1,
      duration: 3.2,
      ease: "none",
      onUpdate: () => paintStep(cursor.t),
    });
  };
  $("#backStep").onclick = () => controls[active - 1]?.click();
  $("#nextStep").onclick = () => controls[active + 1]?.click();
  controls.forEach(
    (button, i) =>
      (button.onclick = () => {
        if (trigger)
          window.scrollTo({
            top:
              trigger.start + ((i + 0.43) / 6) * (trigger.end - trigger.start),
            behavior: "smooth",
          });
        else render(i + 0.6);
      }),
  );
  let auto;
  document.querySelector(".stage").addEventListener("click", (e) => {
    if (!e.target.closest("#runGuide")) auto?.kill();
  });
  return (button) => {
    if (auto) {
      auto.paused(!auto.paused());
      button.textContent = auto.paused() ? "▷ Resume" : "Ⅱ Pause";
      return;
    }
    const state = { step: 0 };
    const stop = () => {
      auto = null;
      button.textContent = "▷ Autoplay";
    };
    auto = gsap.to(state, {
      step: 6,
      duration: 39,
      ease: "none",
      onUpdate: () => render(state.step),
      onComplete: stop,
      onInterrupt: stop,
    });
    button.textContent = "Ⅱ Pause";
  };
}
