const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => Array.from(document.querySelectorAll(selector));
const clamp = (v, low, high) => Math.min(high, Math.max(low, v));
const reducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

export function createCarousel(root) {
  const track = root.querySelector(".slides");
  const slides = Array.from(track.children);
  const dots = root.querySelector(".dots");
  const pauseButton = root.querySelector("[data-carousel=pause]");
  let index = 0;
  let timer = 0;
  let hovering = false;
  let focused = false;
  let stopped = reducedMotion();
  let active = true;

  dots.innerHTML = slides.map((_, i) => `<button type="button" class="dot" data-slide="${i}" aria-label="Show slide ${i + 1}"></button>`).join("");

  function schedule() {
    clearTimeout(timer);
    pauseButton.textContent = stopped ? "Play slides" : "Pause slides";
    if (stopped || hovering || focused || !active) return;
    timer = setTimeout(() => go(index + 1), 7000);
  }

  function go(next) {
    index = (next + slides.length) % slides.length;
    track.style.transform = `translateX(-${index * 100}%)`;
    slides.forEach((s, i) => {
      s.inert = i !== index;
      s.setAttribute("aria-hidden", String(i !== index));
    });
    Array.from(dots.children).forEach((d, i) => d.setAttribute("aria-current", String(i === index)));
    schedule();
  }

  root.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-slide]");
    if (dot) return go(Number(dot.dataset.slide));
    const control = e.target.closest("[data-carousel]");
    if (!control) return;
    if (control.dataset.carousel === "prev") go(index - 1);
    else if (control.dataset.carousel === "next") go(index + 1);
    else {
      stopped = !stopped;
      focused = false;
      hovering = false;
      schedule();
    }
  });
  root.addEventListener("pointerenter", () => { hovering = true; schedule(); });
  root.addEventListener("pointerleave", () => { hovering = false; schedule(); });
  root.addEventListener("focusin", (e) => { focused = e.target.matches(":focus-visible"); schedule(); });
  root.addEventListener("focusout", () => { focused = false; schedule(); });
  go(0);
  return { setActive(value) { active = value; schedule(); } };
}

export function createMarquee(root, items) {
  const list = items.map(([kind, message]) => `<li><b>${kind}</b>${message}</li>`).join("");
  root.querySelector(".ticker-track").innerHTML = `<ul>${list}</ul><ul aria-hidden="true">${list}</ul>`;
  const button = root.querySelector("button");
  button.addEventListener("click", () => {
    const paused = root.classList.toggle("paused");
    button.textContent = paused ? "Play" : "Pause";
  });
}

export function createLens({ stage, lens, content, zoom, toggle, onUse }) {
  let on = false;
  let position = null;

  function hide() {
    position = null;
    lens.hidden = true;
  }

  function move(x, y, touch = false) {
    if (!on) return;
    const width = stage.clientWidth;
    position = { x: clamp(x, 0, width), y: clamp(y, 0, stage.clientHeight) };
    lens.hidden = false;
    const size = lens.offsetWidth;
    const centre = size / 2 - lens.clientLeft;
    const scale = Number(zoom.value);
    lens.style.left = `${position.x - size / 2}px`;
    lens.style.top = `${position.y - size / 2 - (touch ? size * 0.65 : 0)}px`;
    content.style.width = `${width}px`;
    content.style.transform = `translate(${centre - position.x * scale}px, ${centre - position.y * scale}px) scale(${scale})`;
    onUse();
  }

  function set(value) {
    on = value;
    toggle.setAttribute("aria-pressed", String(value));
    stage.classList.toggle("lens-on", value);
    if (!value) hide();
  }

  function fromPointer(e) {
    const box = stage.getBoundingClientRect();
    move(e.clientX - box.left - stage.clientLeft, e.clientY - box.top - stage.clientTop, e.pointerType === "touch");
  }

  stage.addEventListener("pointermove", fromPointer);
  stage.addEventListener("pointerdown", fromPointer);
  stage.addEventListener("pointerleave", hide);
  stage.addEventListener("pointercancel", hide);
  stage.addEventListener("pointerup", (e) => { if (e.pointerType !== "mouse") hide(); });
  stage.addEventListener("blur", hide);
  stage.addEventListener("keydown", (e) => {
    const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (e.key === "Escape") return hide();
    if (!moves[e.key] || !on || e.target !== stage) return;
    e.preventDefault();
    const from = position || { x: stage.clientWidth / 2, y: stage.clientHeight / 2 };
    move(from.x + moves[e.key][0] * 18, from.y + moves[e.key][1] * 18);
  });
  zoom.addEventListener("input", () => { if (position) move(position.x, position.y); });
  window.addEventListener("resize", hide);

  return {
    toggle: () => set(!on),
    set,
    reset(svg) {
      content.innerHTML = svg;
      hide();
    },
    hide
  };
}

export function createTooltips(tip) {
  let owner = null;
  const hide = () => {
    tip.hidden = true;
    if (owner) owner.removeAttribute("aria-describedby");
    owner = null;
  };
  const show = (target) => {
    hide();
    owner = target;
    const host = target.closest("dialog") || document.body;
    host.appendChild(tip);
    tip.textContent = target.dataset.tip;
    tip.hidden = false;
    target.setAttribute("aria-describedby", tip.id);
    const box = target.getBoundingClientRect();
    const own = tip.getBoundingClientRect();
    tip.style.left = `${clamp(box.left + box.width / 2 - own.width / 2, 8, document.documentElement.clientWidth - own.width - 8)}px`;
    tip.style.top = `${box.top - own.height - 8 > 8 ? box.top - own.height - 8 : box.bottom + 8}px`;
  };
  const find = (e) => e.target.closest && e.target.closest("[data-tip]");
  document.addEventListener("pointerover", (e) => { const t = find(e); if (t && e.pointerType === "mouse") show(t); });
  document.addEventListener("pointerout", (e) => { if (find(e) && e.pointerType === "mouse") hide(); });
  document.addEventListener("focusin", (e) => { const t = find(e); if (t) show(t); });
  document.addEventListener("focusout", hide);
  document.addEventListener("click", (e) => { const t = find(e); if (t) show(t); else hide(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") hide(); });
  window.addEventListener("scroll", hide, { passive: true });
}

export function createCoach(box) {
  const steps = [
    ["zoom", "tool-zoom", "Turn on the Zoom Lens, then move over the picture."],
    ["info", "tool-info", "Open Photo & File Info to see when and how it was made."],
    ["source", "tool-source", "Open Original Source Check to compare it with trusted records."],
    ["answer", "verdict-form", "Now choose your answer and how sure you are."]
  ];
  let done = new Set();
  let running = false;

  function paint() {
    $$(".coach-target").forEach((el) => el.classList.remove("coach-target"));
    box.hidden = !running;
    if (!running) return;
    const current = steps.find(([key]) => !done.has(key)) || steps[steps.length - 1];
    box.querySelector("ol").innerHTML = steps.map(([key, , label]) => `<li class="${done.has(key) ? "done" : key === current[0] ? "current" : ""}">${label}</li>`).join("");
    $(`#${current[1]}`).classList.add("coach-target");
  }

  return {
    start() { done = new Set(); running = true; paint(); },
    stop() { running = false; paint(); },
    mark(key) { if (running && !done.has(key)) { done.add(key); paint(); } }
  };
}

export function createHint(button, output) {
  let used = false;
  button.addEventListener("click", () => {
    used = true;
    output.textContent = button.dataset.hint;
    output.hidden = false;
    button.setAttribute("aria-expanded", "true");
  });
  return {
    reset(text) {
      used = false;
      button.dataset.hint = text;
      output.hidden = true;
      button.setAttribute("aria-expanded", "false");
    },
    used: () => used
  };
}

export function createBreakdown({ pins, callout }) {
  let item = null;

  function open(i) {
    if (!item || !item.clues[i]) return;
    Array.from(pins.children).forEach((p, n) => p.setAttribute("aria-expanded", String(n === i)));
    callout.innerHTML = `<p class="eyebrow">Clue ${i + 1} of ${item.clues.length}</p><h3>${item.clues[i].title}</h3><p>${item.clues[i].detail}</p>`;
    callout.hidden = false;
  }

  pins.addEventListener("pointerover", (e) => {
    const pin = e.target.closest("[data-pin]");
    if (pin && e.pointerType === "mouse") open(Number(pin.dataset.pin));
  });

  return {
    open,
    clear() {
      item = null;
      pins.innerHTML = "";
      callout.hidden = true;
    },
    show(current) {
      item = current;
      pins.innerHTML = current.clues.map((c, i) => `<button type="button" class="pin tone-${current.verdict}" style="left:${c.x / 8}%;top:${c.y / 6.5}%" data-pin="${i}" aria-expanded="false" aria-label="Clue ${i + 1}: ${c.title}"><span>${i + 1}</span></button>`).join("");
      open(0);
    }
  };
}
