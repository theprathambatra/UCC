import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/latin-900.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "./style.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { guide } from "./guide.js";
gsap.registerPlugin(ScrollTrigger);
const $ = (s) => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
import("./mascot.js")
  .then(({ mount }) => mount($("#model"), $("#rotate"), reduce))
  .catch(console.warn);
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
  link.innerHTML = [...link.textContent]
    .map(
      (c, i) =>
        '<span style="transition-delay:' + i * 12 + 'ms">' + c + "</span>",
    )
    .join("");
}
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
function building(x, y, w, n) {
  return `<g transform="translate(${x} ${y})"><path d="M0 800V0l${w * 0.35} -45L${w} 0v800M${w * 0.35} -45V800"/>${repeat(n, (i) => `<path d="M0 ${i * 31}l${w * 0.35} ${-45 + i * 2} L${w} ${i * 31}v5L${w * 0.35} ${i * 33 - 40} 0 ${i * 31 + 5}Z"/>`)}${repeat(12, (i) => `<path d="M${(w * i) / 12} ${-45 * Math.min(i / 4.2, (12 - i) / 7.8)}V800"/>`)}</g>`;
}
$(".sky").innerHTML =
  `<svg viewBox="0 0 1440 800" preserveAspectRatio="xMaxYMax slice" fill="none" stroke="currentColor" stroke-width="1">
<g opacity=".6">${building(390, 625, 146, 12)}${building(531, 505, 178, 16)}${building(710, 556, 163, 14)}${building(1100, 530, 179, 14)}</g>
<g transform="translate(1295 197)"><path d="M0 600V0h26v600M-381 0H135v-18H-381zM-310 -18L13 -88 114 -18M-76 -18L13 -88 5 -18H21L13 -88M-25 0h70v28h-70zM-24 4h14v17h-14ZM82 0v35h51V0M-324 0v122h7V0"/>
${repeat(22, (i) => `<path d="M0 ${i * 26}l26 26H0l26-26"/>`)}
${repeat(28, (i) => `<path d="M${-380 + i * 18} 0l9-18 9 18"/>`)}
<path d="M-327 122h14l-7 11v6a5 5 0 1 1-5 5"/></g>
${building(1340, 398, 183, 18)}${building(1245, 636, 135, 10)}${building(579, 665, 204, 10)}
</svg>`;
const form = $("form");
function calc() {
  const area = form.querySelector("input[type=number]").valueAsNumber,
    [min, max] = $("select").selectedIndex ? [13, 14] : [18, 20];
  const low = Math.ceil(area / max),
    high = Math.ceil(area / min);
  $("output").value =
    area > 0 && isFinite(area)
      ? (low === high ? low : low + "–" + high) +
        (high === 1 ? " bag" : " bags")
      : "Enter an area";
  $("#rate").textContent =
    min + "–" + max + " sq ft per 40 kg bag at 10 mm thickness";
}
form.oninput = calc;
form.onsubmit = (e) => e.preventDefault();
calc();
guide(gsap, ScrollTrigger, reduce);
if (!reduce) {
  document.documentElement.style.scrollBehavior = "smooth";
  gsap.from(".copy > *,h1>span", {
    opacity: 0,
    y: 38,
    stagger: 0.07,
    duration: 0.78,
    ease: "power3.out",
  });
  gsap.from(".sun", { scale: 0, duration: 0.95, ease: "back.out(1.3)" });
  gsap.from("#model,.shadow", {
    yPercent: -15,
    opacity: 0,
    duration: 1,
    ease: "power3.out",
  });
  gsap.to(".sky svg", {
    yPercent: 18,
    scrollTrigger: {
      trigger: ".hero",
      start: "top top",
      end: "bottom top",
      scrub: true,
    },
  });
  gsap.to(".sun", {
    scale: 1.24,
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
  window.addEventListener("load", async () => {
    await document.fonts.ready;
    ScrollTrigger.refresh();
    destination.scrollIntoView({ behavior: "instant", block: "start" });
  }, {once: true});
}
