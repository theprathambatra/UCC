import "@fontsource/anton/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource-variable/manrope";
import "./motion.css";
import "./pages.css";
import "./experiences.css";
import "./interactive.css";
import { mountVilla } from "./villa.js";
import { mountStudio } from "./grout.js";
import { mountBrief } from "./brief.js";

const $ = (s) => document.querySelector(s),
  all = (s) => [...document.querySelectorAll(s)];
const motion = matchMedia("(prefers-reduced-motion: no-preference)");
const menu = $("#menu");
function open(on) {
  menu.setAttribute("aria-expanded", on);
  menu.setAttribute("aria-label", on ? "Close menu" : "Open menu");
  $("#site").classList.toggle("shown", on);
}
menu.onclick = () => open(!$("#site").classList.contains("shown"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) open(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#site").classList.contains("shown")) {
    open(false);
    menu.focus();
  }
});
if ("IntersectionObserver" in window && motion.matches) {
  const obs = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (isIntersecting) {
          target.classList.add("seen");
          obs.unobserve(target);
        }
      }),
    { threshold: 0.07 },
  );
  all("[data-reveal]").forEach((el) => obs.observe(el));
}
if ($(".filters")) {
  const entries = all("[data-group]"),
    buttons = all("[data-filter]"),
    search = $("#search");
  let group = "all";
  function filter() {
    const term = search.value.trim().toLowerCase();
    let count = 0;
    buttons.forEach((btn) =>
      btn.setAttribute("aria-pressed", btn.dataset.filter === group),
    );
    for (const el of entries) {
      el.hidden =
        !(group === "all" || el.dataset.group.split(" ").includes(group)) ||
        !(el.textContent + " " + el.dataset.group).toLowerCase().includes(term);
      if (!el.hidden) {
        count++;
        if (motion.matches)
          el.animate(
            [
              { opacity: 0.36, transform: "translateY(8px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 300, easing: "ease-out" },
          );
      }
    }
    $("#empty").hidden = count !== 0;
    $("#total").textContent =
      String(count).padStart(2, "0") +
      " " +
      (count === 1 ? "result" : "results");
  }
  buttons.forEach(
    (btn) =>
      (btn.onclick = () => {
        group = btn.dataset.filter;
        filter();
      }),
  );
  $("#clear").onclick = () => {
    search.value = "";
    group = "all";
    filter();
    search.focus();
  };
  search.oninput = filter;
  filter();
}
if ($(".blueprint")) mountVilla();
if ($("#swatches")) mountStudio();
if ($("#brief")) mountBrief();
