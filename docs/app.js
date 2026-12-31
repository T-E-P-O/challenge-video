// TEPO challenge site.
// Player: anteprima v0.4 (prerelease). Il video finale non è ancora pubblicato:
// alla pubblicazione aggiornare VIDEO_URL con l'asset della release finale.
const VIDEO_URL = "https://github.com/T-E-P-O/challenge-video/releases/download/v0.4/TEPO-video-challenge_v0.4.mp4";

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Reveal on scroll: senza JS o con reduced-motion i contenuti sono già visibili. */
const revealEls = document.querySelectorAll(".reveal");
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

/* Player: carica il video solo al click, con stato di errore visibile. */
const player = document.getElementById("player");
const playBtn = document.getElementById("playBtn");
const playerError = document.getElementById("playerError");
playBtn.addEventListener("click", () => {
  const v = document.createElement("video");
  v.src = VIDEO_URL;
  v.controls = true;
  v.autoplay = true;
  v.setAttribute("playsinline", "");
  v.setAttribute("aria-label", "Anteprima v0.4 del video di presentazione di TEPO");
  v.addEventListener("error", () => { playerError.hidden = false; }, { once: true });
  player.replaceChildren(v);
  v.focus();
});

/* Mini-demo: budget → portafoglio di esempio.
   Dati inventati, scelta greedy per rapporto CO2/€: esempio semplificato,
   non il solver CP-SAT di TEPO e nessun risultato dichiarato ottimo.
   Aggiornamento immediato a ogni input, senza animazioni che ritardano. */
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
    tag.textContent = inside ? "nel portafoglio di esempio" : "fuori: budget";
    li.append(name, tag);
    return li;
  }));
}
range.addEventListener("input", renderToy);
renderToy();
