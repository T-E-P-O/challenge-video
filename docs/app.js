// TEPO challenge site — configurazione video.
// Player: asset Full HD della release v0.4 (la 4K è scaricabile dalla release). Al video finale: asset della release v1.0.
const VIDEO = {
  driveFileId: "1qyQCSvqAuew4Vu-T9P6F83fOP-sFE9SG",
  driveFolder: "https://drive.google.com/drive/folders/1LLCPxLvsFUsouXpOc7EeiEuAmsWjdC9W?usp=sharing",
  releaseUrl: "https://github.com/T-E-P-O/challenge-video/releases/download/v0.4/TEPO-video-challenge_v0.4.mp4",
  useRelease: true
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Reveal on scroll */
const revealEls = document.querySelectorAll(".reveal, .plan-bars");
if ("IntersectionObserver" in window && !reducedMotion) {
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      if (e.isIntersecting) {
        e.target.classList.add("inview");
        io.unobserve(e.target);
      }
    }
  }, { threshold: 0.12 });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add("inview"));
}

/* Scroll progress fallback (quando animation-timeline non è supportata) */
if (!CSS.supports("animation-timeline: scroll()")) {
  const bar = document.querySelector(".scroll-progress");
  const onScroll = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    bar.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
  };
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Contatori animati */
const counters = document.querySelectorAll("[data-count]");
const animateCount = (el) => {
  const target = Number(el.dataset.count);
  if (reducedMotion) { el.textContent = target; return; }
  const start = performance.now(), dur = 1200;
  const tick = (now) => {
    const p = Math.min((now - start) / dur, 1);
    el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
};
if ("IntersectionObserver" in window) {
  const cio = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) { animateCount(e.target); cio.unobserve(e.target); }
  }, { threshold: 0.4 });
  counters.forEach((el) => cio.observe(el));
} else {
  counters.forEach(animateCount);
}

/* Player: carica il video solo al click */
const player = document.getElementById("player");
const playBtn = document.getElementById("playBtn");
playBtn.addEventListener("click", () => {
  if (VIDEO.useRelease) {
    const v = document.createElement("video");
    v.src = VIDEO.releaseUrl;
    v.controls = true;
    v.autoplay = true;
    v.setAttribute("playsinline", "");
    v.style.cssText = "position:absolute;inset:0;width:100%;height:100%";
    player.replaceChildren(v);
    return;
  }
  if (VIDEO.driveFileId && !VIDEO.driveFileId.startsWith("__")) {
    const f = document.createElement("iframe");
    f.src = "https://drive.google.com/file/d/" + VIDEO.driveFileId + "/preview";
    f.allow = "autoplay; fullscreen";
    f.allowFullscreen = true;
    f.title = "Anteprima del video TEPO";
    player.replaceChildren(f);
    return;
  }
  window.open(VIDEO.driveFolder, "_blank", "noopener");
});

/* Mini-demo: budget → portafoglio (dati giocattolo, greedy deterministico per CO2/€) */
const INTERVENTIONS = [
  { name: "Fotovoltaico scuole", cost: 0.62, save: 0.118, co2: 210, buildings: 5 },
  { name: "Cappotto termico", cost: 0.54, save: 0.096, co2: 168, buildings: 4 },
  { name: "Pompa di calore", cost: 0.47, save: 0.081, co2: 142, buildings: 4 },
  { name: "Illuminazione LED", cost: 0.21, save: 0.052, co2: 88, buildings: 3 },
  { name: "Serramenti", cost: 0.38, save: 0.047, co2: 74, buildings: 3 },
  { name: "Caldaia efficiente", cost: 0.29, save: 0.039, co2: 61, buildings: 2 },
  { name: "Regolazione e sensori", cost: 0.14, save: 0.027, co2: 39, buildings: 2 },
  { name: "Schermature solari", cost: 0.18, save: 0.016, co2: 24, buildings: 1 }
];
const range = document.getElementById("budgetRange");
const out = document.getElementById("budgetOut");
const grid = document.getElementById("toyBuildings");
const list = document.getElementById("toyList");
const cells = [];
for (let i = 0; i < 24; i++) {
  const c = document.createElement("span");
  c.className = "bld";
  grid.appendChild(c);
  cells.push(c);
}
const fmtM = (v) => "€" + v.toFixed(2).replace(".", ",") + " Mln";
const fmtK = (v) => "€" + Math.round(v * 1000) + "k";

function renderToy() {
  const budget = Number(range.value) / 10;
  out.textContent = fmtM(budget);
  const ranked = [...INTERVENTIONS].sort((a, b) => (b.co2 / b.cost) - (a.co2 / a.cost));
  let spent = 0, save = 0, co2 = 0, lit = 0;
  const chosen = new Set();
  for (const it of ranked) {
    if (spent + it.cost <= budget + 1e-9) {
      chosen.add(it.name);
      spent += it.cost; save += it.save; co2 += it.co2; lit += it.buildings;
    }
  }
  cells.forEach((c, i) => c.classList.toggle("on", i < lit));
  document.getElementById("kpiInvest").textContent = fmtM(spent);
  document.getElementById("kpiSave").textContent = fmtK(save) + "/anno";
  document.getElementById("kpiCo2").textContent = co2 + " t";
  list.replaceChildren(...INTERVENTIONS.map((it) => {
    const li = document.createElement("li");
    const inside = chosen.has(it.name);
    if (!inside) li.className = "out";
    const name = document.createElement("span");
    name.textContent = it.name + " · " + fmtM(it.cost);
    const tag = document.createElement("span");
    tag.className = "tag" + (inside ? "" : " tag-out");
    tag.textContent = inside ? "entra: miglior rapporto CO₂/€" : "non entra: budget";
    li.append(name, tag);
    return li;
  }));
}
range.addEventListener("input", renderToy);
renderToy();
