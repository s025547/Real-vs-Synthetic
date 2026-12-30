// A spiral of the 12 game steps that turns as you scroll.
const tunnel = document.getElementById("tunnel");
const helix = document.getElementById("helix");
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

ORDER.forEach((key, n) => {
  const card = document.createElement("button");
  card.className = "tile";
  card.innerHTML = `<img src="${img(CASES[key][0], 500)}" alt=""><span>Step ${n + 1}</span>`;
  card.setAttribute("aria-label", `Step ${n + 1}. Start the game`);
  card.onclick = start;
  helix.append(card);
});

let current = 0;
let tiltX = 0;
let tiltY = 0;

addEventListener("pointermove", e => {
  tiltY = (e.clientX / innerWidth - 0.5) * 14;
  tiltX = (e.clientY / innerHeight - 0.5) * -8;
});

function frame() {
  if (!calm && !document.getElementById("intro").hidden) {
    const box = tunnel.getBoundingClientRect();
    const progress = Math.min(1, Math.max(0, -box.top / (box.height - innerHeight)));
    current += (progress - current) * 0.07; // smooth glide

    const radius = Math.min(innerWidth * 0.42, 520);
    [...helix.children].forEach((card, n) => {
      const offset = n - current * (ORDER.length - 1);
      const angle = offset * 40;
      card.style.transform =
        `translate(-50%, -50%) translateY(${offset * 90}px) ` +
        `translateZ(${-radius}px) rotateY(${angle}deg) translateZ(${radius}px)`;
      card.style.opacity = Math.max(0, 1 - Math.abs(offset) / 5);
      card.style.pointerEvents = Math.abs(offset) < 1.5 ? "auto" : "none";
      card.style.visibility = Math.abs(offset) < 4.5 ? "visible" : "hidden";
    });
    helix.style.transform = `rotateX(${tiltX}deg) rotateY(${tiltY}deg)`;
  }
  requestAnimationFrame(frame);
}
frame();
