import "@fontsource/anton/latin-400.css";
import "@fontsource/ibm-plex-mono/latin-500.css";
import "@fontsource-variable/manrope";
import "./home.css";
import "./center.css";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);
const $ = (s) => document.querySelector(s);
const all = (s) => [...document.querySelectorAll(s)];
const reduce = matchMedia("(prefers-reduced-motion:reduce)").matches;
const menu = $(".hamburger");
function nav(open) {
  $("nav").classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}
menu.onclick = () => nav(!$("nav").classList.contains("open"));
document.addEventListener("click", (e) => {
  if (!menu.contains(e.target)) nav(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") nav(false);
});
// Optional low ambient chord and a short resonant impact on the split control.
let audio,
  master,
  sound = false;
function rumble() {
  if (!sound) return;
  const o = audio.createOscillator(),
    gain = audio.createGain(),
    now = audio.currentTime;
  o.frequency.setValueAtTime(140, now);
  o.frequency.exponentialRampToValueAtTime(35, now + 0.47);
  gain.gain.setValueAtTime(0.24, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.72);
  o.connect(gain).connect(master);
  o.start();
  o.stop(now + 0.75);
}
const soundButton = $("#audio");
if (!window.AudioContext) soundButton.hidden = true;
soundButton.onclick = () => {
  if (!audio) {
    audio = new AudioContext();
    master = audio.createGain();
    master.gain.value = 0;
    master.connect(audio.destination);
    for (const [i, hz] of [
      55, 82.4, 110, 110.26, 164.81, 220.2, 277.18,
    ].entries()) {
      const oscillator = audio.createOscillator(),
        level = audio.createGain(),
        wave = audio.createOscillator(),
        mod = audio.createGain();
      oscillator.frequency.value = hz;
      level.gain.value = 0.036 / (1 + i * 0.44);
      wave.frequency.value = 0.052 + i * 0.021;
      mod.gain.value = level.gain.value * 0.82;
      wave.connect(mod).connect(level.gain);
      oscillator.connect(level).connect(master);
      wave.start();
      oscillator.start();
    }
  }
  sound = !sound;
  audio.resume();
  master.gain.setTargetAtTime(sound ? 0.8 : 0, audio.currentTime, 0.15);
  soundButton.setAttribute("aria-pressed", sound);
  soundButton.lastChild.nodeValue = sound ? "Sound on" : "Sound off";
  rumble();
};
document.addEventListener("visibilitychange", () => {
  if (audio && sound) document.hidden ? audio.suspend() : audio.resume();
});
import("./monument.js")
  .then(({ start }) => start($(".vista"), reduce, rumble))
  .catch(console.warn);
const smooth =
  !reduce && matchMedia("(pointer:fine)").matches
    ? new Lenis({ lerp: 0.12, smoothWheel: true, anchors: true })
    : null;
if (smooth) {
  document.documentElement.style.scrollBehavior = "auto";
  smooth.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => smooth.raf(time * 1000));
}
if (!reduce) {
  gsap.from("h1 b", {
    yPercent: 110,
    stagger: 0.09,
    duration: 1.05,
    ease: "power4.out",
  });
  gsap.from("header,.headline .label,.headline .cta,.floor", {
    opacity: 0,
    y: 13,
    stagger: 0.08,
    duration: 0.7,
    ease: "power2.out",
  });
  const scrub = (trigger, start, end) => ({
    trigger,
    start,
    end,
    scrub: true,
    invalidateOnRefresh: true,
  });
  gsap.matchMedia().add("(min-height:631px)", () => {
    const tunnel = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: scrub(".opening", "top top", "bottom bottom"),
    });
    tunnel
      .to(
        "h1 span:first-child",
        { xPercent: -110, yPercent: -65, rotation: -9, duration: 0.58 },
        0,
      )
      .to(
        "h1 span:last-child",
        { xPercent: 110, yPercent: -65, rotation: 9, duration: 0.58 },
        0,
      )
      .to("h1", { opacity: 0, duration: 0.28 }, 0.16)
      .to(
        ".headline .label,.headline .cta,.floor",
        { autoAlpha: 0, duration: 0.18 },
        0,
      )
      .to("header", { yPercent: -105, duration: 0.31 }, 0.12)
      .to(".vista img", { opacity: 0, duration: 0.26 }, 0.09)
      .fromTo(
        ".passage",
        { scale: 0.12, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.54 },
        0.32,
      )
      .to(".passage", { scale: 1.12, duration: 0.14 }, 0.86);
  });
  gsap.fromTo(
    ".explorer",
    { scale: 0.77, yPercent: 11 },
    {
      scale: 1,
      yPercent: 0,
      ease: "none",
      scrollTrigger: scrub("#products", "top bottom", "top top"),
    },
  );
  gsap.fromTo(
    ".architecture",
    { clipPath: "inset(12% 18% 12% 18% round 4vw)" },
    {
      clipPath: "inset(0% 0% 0% 0% round 0vw)",
      ease: "none",
      scrollTrigger: scrub("#about", "top 95%", "top 8%"),
    },
  );
  gsap.fromTo(
    ".architecture img",
    { scale: 1.24, yPercent: -8 },
    {
      scale: 1,
      yPercent: 8,
      ease: "none",
      scrollTrigger: scrub(".architecture", "top bottom", "bottom top"),
    },
  );
  gsap.from(".architecture p>*", {
    yPercent: 80,
    opacity: 0,
    stagger: 0.22,
    scrollTrigger: scrub(".architecture", "top 80%", "top 7%"),
  });
  gsap.from(".story h3", {
    scale: 0.67,
    opacity: 0.1,
    scrollTrigger: scrub(".story", "top 91%", "top 45%"),
  });
  gsap.from(".story p,.story .under", {
    y: 60,
    opacity: 0,
    stagger: 0.28,
    scrollTrigger: scrub(".story", "top 67%", "bottom 94%"),
  });
  all(".tools a").forEach((a, i) =>
    gsap.fromTo(a, {
      xPercent: i % 2 ? 14 : -14,
      opacity: 0,
    }, {xPercent:0, opacity:1,
      scrollTrigger: scrub(a, "top 99%", "top 76%"),
    }),
  );
  gsap.from(".big", {
    yPercent: 24,
    scale: 0.67,
    opacity: 0.25,
    ease: "none",
    scrollTrigger: scrub("footer", "top bottom", "bottom bottom"),
  });
  gsap.from(".big svg", {
    rotation: 135,
    ease: "none",
    scrollTrigger: scrub("footer", "top bottom", "bottom bottom"),
  });
}
const names = all(".names article"),
  choices = all(".tabs button"),
  host = $(".model"),
  separate = $("#separate");
let current = 0,
  viewer,
  pinned,
  opening = false;
const lock = { value: 0 };
function show(value, instant = false) {
  const index = Math.min(2, Math.floor(value));
  if (index !== current || instant) {
    current = index;
    names.forEach((node, i) => (node.hidden = i !== index));
    choices.forEach((b, i) => b.setAttribute("aria-pressed", i === index));
    host.setAttribute(
      "aria-label",
      [
        "Ready plaster over red brickwork",
        "Ceramic tile on ridged adhesive",
        "Four tiles with contrasting grout joints",
      ][index],
    );
    host.dataset.index = index;
    if (!reduce && !instant)
      gsap.fromTo(
        names[index].children,
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.45,
          stagger: 0.055,
          overwrite: true,
          ease: "power3.out",
        },
      );
  }
  choices.forEach((b, i) =>
    b.style.setProperty(
      "--fill",
      Math.max(0, Math.min(1, value - i)) * 100 + "%",
    ),
  );
  viewer?.update(value, opening);
}
function jump(index) {
  if (pinned && smooth)
    smooth.scrollTo(
      pinned.start + ((index + 0.4) / 3) * (pinned.end - pinned.start),
    );
  else if (pinned)
    window.scrollTo({
      top: pinned.start + ((index + 0.4) / 3) * (pinned.end - pinned.start),
      behavior: "smooth",
    });
  else show(index + 0.45);
}
choices.forEach((button, i) => (button.onclick = () => jump(i)));
separate.onclick = () => {
  opening = !opening;
  separate.setAttribute("aria-pressed", opening);
  separate.firstElementChild.textContent = opening ? "−" : "+";
  separate.lastChild.nodeValue = opening ? " Close view" : " Inspect layers";
  viewer?.update(pinned ? lock.value : current + 0.45, opening);
};
gsap
  .matchMedia()
  .add("(min-height:631px) and (prefers-reduced-motion:no-preference)", () => {
    const animation = gsap.to(lock, {
      value: 3,
      ease: "none",
      onUpdate: () => show(lock.value),
      scrollTrigger: {
        trigger: "#products",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.23,
      },
    });
    pinned = animation.scrollTrigger;
    return () => {
      pinned = null;
      show(current + 0.5, true);
    };
  });
show(0, true);
const observer = new IntersectionObserver(
  ([entry]) => {
    if (!entry.isIntersecting) return;
    observer.disconnect();
    import("./materials.js")
      .then(({ samples }) => {
        viewer = samples(host, reduce);
        if (viewer) {
          host.classList.add("loaded");
          viewer.update(pinned ? lock.value : current + 0.45, opening);
        } else separate.hidden = true;
      })
      .catch(() => (separate.hidden = true));
  },
  { rootMargin: "350px" },
);
observer.observe(host);
