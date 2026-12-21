import { coverage } from "./coverage.js";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";
import "./tour.css";
import "./technical.css";
import { player, extent } from "./tour.js";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { guide } from "./guide.js";
gsap.registerPlugin(ScrollTrigger);
const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const inspect = $("#inspect");
inspect.onclick = async () => {
  inspect.disabled = true;
  try {
    const { mount } = await import("./mascot.js");
    const open = inspect.onclick;
    await mount($("#model"), $("#rotate"), reduce);
    if (inspect.onclick === open) throw Error();
    inspect.onclick();
  } catch {
    window.location.href = "./cover.webp";
  } finally {
    inspect.disabled = false;
  }
};
const menu = $(".menu");
function toggle(open) {
  $("#links").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.textContent = open ? "×" : "☰";
}
menu.onclick = () => toggle(!$("#links").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (e.target !== menu) toggle(false);
});
document.onkeydown = (e) => {
  if (e.key === "Escape") toggle(false);
};
for (const link of document.querySelectorAll("nav a")) {
  link.setAttribute("aria-label", link.textContent);
  link.innerHTML = [...link.textContent.replaceAll(" ", "\u00a0")]
    .map(
      (c, i) =>
        '<span style="transition-delay:' + i * 12 + 'ms">' + c + "</span>",
    )
    .join("");
}
const form = $("form");
function calc() {
  const { bags, rate } = coverage(
    form.querySelector("input[type=number]").valueAsNumber,
    $("select").selectedIndex,
  );
  $("output").value = bags;
  $("#rate").textContent = rate + " at 10 mm thickness";
}
form.oninput = calc;
form.onsubmit = (e) => e.preventDefault();
calc();
const manual = guide(gsap, ScrollTrigger, reduce);
const play = player();
const btn = $("#runGuide"),
  stage = $("#application");
btn.onclick = () => {
  if (extent(stage) > 0 && innerHeight > 600 && !reduce)
    play(btn, [
      [stage.offsetTop, 500],
      [stage.offsetTop + extent(stage), 39000],
    ]);
  else manual(btn);
};
if (!reduce) {
  document.documentElement.style.scrollBehavior = "smooth";
  gsap.from(".copy > *,h1>span", {
    opacity: 0,
    y: 38,
    stagger: 0.07,
    duration: 0.78,
    ease: "power3.out",
  });
  gsap.to(".sky img", {
    scale: 1.12,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
  for (const el of document.querySelectorAll(".panel>*,footer h2")) {
    gsap.from(el, {
      y: 60,
      opacity: 0,
      duration: 0.85,
      ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 92%" },
    });
  }
}

// Resolve links from the homepage after the guide, fonts and pin distances settle.
const destination = document.getElementById(location.hash.slice(1));
if (destination) {
  window.addEventListener(
    "load",
    async () => {
      await document.fonts.ready;
      ScrollTrigger.refresh();
      destination.scrollIntoView({ behavior: "instant", block: "start" });
    },
    { once: true },
  );
}
import "./motion.css";
