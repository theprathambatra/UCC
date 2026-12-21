export function mountBrief() {
  const $ = (s) => document.querySelector(s);
  const intents = {
    quote: [
      "Get a quote",
      "What do you need, and where?",
      "e.g. 40 bags of Ready Plaster for a project in Pune",
    ],
    advice: [
      "Technical help",
      "What would you like to check?",
      "e.g. Can I tile over an existing bedroom floor?",
    ],
    sample: [
      "Sample request",
      "Which sample and city?",
      "e.g. Light grey grout for a kitchen in Surat",
    ],
    partner: [
      "Dealership",
      "Tell us about your business and location",
      "e.g. I run a building supply store in Nashik.",
    ],
    career: [
      "Join the team",
      "What kind of work interests you?",
      "e.g. I’m a site engineer in Karad interested in technical sales.",
    ],
  };
  const params = new URLSearchParams(location.search);
  const topic = (params.get("topic") || "")
    .replace(/[\r\n]/g, " ")
    .slice(0, 80);
  let intent = Object.hasOwn(intents, params.get("intent"))
    ? params.get("intent")
    : "advice";
  const initial = intent,
    notes = {},
    form = $("#brief"),
    name = $("#person"),
    reply = $("#reply"),
    request = $("#request");
  const prefilling = topic || params.has("body");
  if (topic && !params.has("intent")) {
    for (const k of ["quote", "advice", "sample"]) notes[k] = topic + " ";
  } else if (prefilling)
    notes[intent] = (params.get("body") || topic).slice(0, 450);
  function step(id, focus = true) {
    for (const s of form.querySelectorAll(".step")) s.hidden = s.id !== id;
    $("#counter").textContent = {
      choose: "Step 01 / 02",
      details: "Step 02 / 02",
      review: "Review",
    }[id];
    form.dataset.step = id;
    if (focus) {
      const heading = $("#" + id + " h2");
      heading.focus({ preventScroll: true });
      if (
        form.getBoundingClientRect().top < 0 ||
        heading.getBoundingClientRect().bottom > innerHeight
      )
        form.scrollIntoView({ block: "start" });
    }
  }
  function details(key, focus = true) {
    intent = key;
    const [title, prompt, placeholder] = intents[key];
    $("#details h2").textContent = title;
    $("#subject").textContent = (key === initial && topic) || "Enquiry type";
    $("#prompt").textContent = prompt;
    request.placeholder = placeholder;
    request.value = notes[key] || "";
    $("#change").textContent =
      key === initial && topic ? "Change enquiry" : "Change";
    request.setCustomValidity("");
    step("details", focus);
  }
  form
    .querySelectorAll(".intents button")
    .forEach((btn) => (btn.onclick = () => details(btn.value)));
  $("#change").onclick = $("#details .back").onclick = () => {
    notes[intent] = request.value;
    step("choose");
  };
  $("#review .back").onclick = () => step("details");
  for (const input of [name, reply, request])
    input.oninput = () => input.setCustomValidity("");
  form.onsubmit = (e) => {
    e.preventDefault();
    if (form.dataset.step !== "details") return;
    if (!name.value.trim()) name.setCustomValidity("Enter your name.");
    const contact = reply.value.trim();
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) &&
      !/^\+?[0-9]{7,15}$/.test(contact.replace(/[ \-()]/g, ""))
    )
      reply.setCustomValidity(
        "Enter an email address or a phone number with 7 to 15 digits.",
      );
    if (!request.value.trim()) request.setCustomValidity("Add a short note.");
    if (!form.reportValidity()) return;
    const address =
      (intent === "career" ? "info" : "sales") + "@chemuniversal.in";
    const subject =
      "UCC / " +
      intents[intent][0] +
      (intent === initial && topic ? " / " + topic : "");
    const message = [
      "Hello Universal,",
      "",
      request.value.trim(),
      "",
      name.value.trim(),
      "Reply to " + contact,
    ].join("\r\n");
    $("#to").textContent = address;
    $("#draft").textContent = subject + "\n\n" + message;
    $("#send").href =
      "mailto:" +
      address +
      "?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(message);
    $("#status").textContent = "";
    step("review");
  };
  $("#copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText($("#draft").textContent);
      $("#status").textContent = "Message copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents($("#draft"));
      const sel = getSelection();
      sel.removeAllRanges();
      sel.addRange(range);
      $("#status").textContent = "Message selected. Choose Copy.";
    }
  };
  if (params.has("intent") || params.has("body")) details(intent, false);
  else step("choose", false);
}
