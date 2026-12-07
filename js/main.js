/* Martina Passantino — il sito si apre con un elenco di cartelle.
   - Pagina iniziale: le cartelle scritte come in un elenco di file (C.V./, Riviste/, …)
     una per tipologia, vedi FOLDERS in projects.js
   - Clic su una cartella: si apre e mostra i suoi progetti in lista
   - Clic su un progetto: immagini e testo si aprono sotto il titolo
   I "caratteri nascosti" (· spazio, ¶ fine paragrafo, » tabulazione, # fine storia)
   sono disegnati come in InDesign e si accendono/spengono dal footer. */

const page = document.getElementById("page");
const pad2 = (n) => String(n).padStart(2, "0");
const slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/* ---------- Caratteri nascosti ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const h = (s) => esc(s).replace(/ /g, '<span class="sp"> </span>');
const PIL = '<span class="hc pil" aria-hidden="true">¶</span>';
const TAB = '<span class="hc tab" aria-hidden="true">»</span>';
const EOS = '<span class="hc eos" aria-hidden="true">#</span>';

/* ---------- Le cartelle ---------- */
const folders = [
  { id: "cv", name: "C.V.", cv: true },
  ...FOLDERS.map((f) => ({ id: slugify(f.name), name: f.name, items: PROJECTS.filter((p) => p.type === f.type) })),
].filter((f) => f.cv || f.items.length);
// Progetti senza tipologia (o con una non elencata in FOLDERS) finiscono in "Progetti" / "Altro"
const known = new Set(FOLDERS.map((f) => f.type));
const others = PROJECTS.filter((p) => !known.has(p.type));
if (others.length) {
  const name = FOLDERS.length ? "Altro" : "Progetti";
  folders.push({ id: slugify(name), name, items: others });
}


/* ---------- Contenuti ---------- */
const cvBody = () => `
  <div class="text">
    <p class="lead">${h(SITE.bio)}${PIL}</p>
    <div>
      <ul class="cv">${SITE.cv.map(([y, t]) => `<li><span>${h(y)}</span>${TAB}${h(t)}${PIL}</li>`).join("")}</ul>
      <p class="links">
        <a href="mailto:${SITE.email}">${SITE.email}</a>
        <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>
        <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>${EOS}
      </p>
    </div>
  </div>`;

// I campi vuoti non vengono mostrati; se non c'è ancora niente, appare "In arrivo"
const projectBody = (p) => {
  const images = p.images || [];
  const facts = [["Committente", p.client], ["Anno", p.year], ["Ruolo", p.role], ["Formato", p.format]].filter(([, v]) => v);
  if (!images.length && !p.description && !facts.length) return `<p class="lead">${h("In arrivo")}${EOS}</p>`;
  return `
  ${images.length ? `<div class="strip">
    ${images.map((src, n) => `
      <figure>
        <img src="${src}" alt="${esc(p.title)}, ${n + 1}" loading="lazy" draggable="false">
        <figcaption>${pad2(n + 1)}/${pad2(images.length)}</figcaption>
      </figure>`).join("")}
  </div>` : ""}
  <div class="text">
    ${p.description ? `<p class="lead">${h(p.description)}${PIL}</p>` : "<div></div>"}
    <dl class="facts">${facts.map(([k, v]) => `<dt>${h(k)}${TAB}</dt><dd>${h(v)}${PIL}</dd>`).join("")}</dl>
  </div>`;
};

const row = (f, p, last) => `
  <li class="item" id="${p.slug}">
    <a href="#${f.id}/${p.slug}" class="row">${h(p.title)}${p.year ? `<sup>${p.year}</sup>` : ""}${last ? EOS : PIL}</a>
    <div class="panel"><div><div class="panel-inner">${projectBody(p)}</div></div></div>
  </li>`;

const footer = `
  <footer>
    <a href="mailto:${SITE.email}">${SITE.email}</a>
    <span>${h(SITE.tagline)}</span>
    <span>${h("Ultimo aggiornamento:")} ${SITE.updated}</span>
    <button id="toggle-hc" type="button"></button>
  </footer>
  <img class="preview" id="preview" alt="">`;

/* ---------- Le due viste ---------- */
function renderDesk() {
  page.className = "desk-view";
  page.innerHTML = `
    <header class="crumbs"><span>${h(SITE.name)}</span>${PIL}</header>
    ${SITE.intro ? `<p class="intro">${h(SITE.intro)}${PIL}</p>` : ""}
    <ul class="list desk">
      ${folders.map((f, i) => `
        <li class="item">
          <a class="row folder" href="#${f.id}">${h(f.name)}/${f.items ? `<sup>${f.items.length}</sup>` : ""}${i === folders.length - 1 ? EOS : PIL}</a>
        </li>`).join("")}
    </ul>
    ${footer}`;
}

function renderFolder(f, openSlug) {
  page.className = "folder-view";
  const items = f.items || [];
  page.innerHTML = `
    <header class="crumbs">
      <a href="#" class="home">${h(SITE.name)}</a>/${h(f.name)}/${PIL}
    </header>
    ${f.cv
      ? `<div class="cv-view">${cvBody()}</div>`
      : `<ul class="list">${items.map((p, i) => row(f, p, i === items.length - 1)).join("")}</ul>`}
    <p class="back"><a href="#">←${h(" Tutte le cartelle")}</a></p>
    ${footer}`;
  if (openSlug) openItem(openSlug, false);
}

function render() {
  const [fid, pid] = location.hash.slice(1).split("/");
  const f = folders.find((x) => x.id === fid);
  f ? renderFolder(f, pid) : renderDesk();
  setHC(hcOn);
  window.scrollTo(0, 0);
}

/* ---------- Apri / chiudi un progetto dentro la cartella ---------- */
function openItem(slug, scroll) {
  const el = slug && document.getElementById(slug);
  const valid = !!(el && el.querySelector(".panel"));
  document.querySelectorAll(".item").forEach((li) => li.classList.toggle("open", valid && li === el));
  page.classList.toggle("has-open", valid);
  const fid = location.hash.slice(1).split("/")[0];
  history.replaceState(null, "", `#${fid}${valid ? "/" + slug : ""}`);
  if (valid && scroll) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 60);
}

page.addEventListener("click", (e) => {
  // apertura cartella con animazione
  const folder = e.target.closest(".folder");
  if (folder) {
    e.preventDefault();
    if (folder.classList.contains("opening")) return;
    folder.classList.add("opening");
    page.classList.add("leaving");
    setTimeout(() => (location.hash = folder.getAttribute("href")), 280);
    return;
  }
  const r = e.target.closest(".row");
  if (r) {
    e.preventDefault();
    hidePreview();
    const li = r.parentElement;
    openItem(li.classList.contains("open") ? null : li.id, true);
    return;
  }
  if (e.target.closest("#toggle-hc")) setHC(!hcOn);
});

/* ---------- Anteprima che segue il mouse (sui progetti chiusi) ---------- */
const hidePreview = () => document.getElementById("preview")?.classList.remove("visible");
page.addEventListener("mouseover", (e) => {
  const preview = document.getElementById("preview");
  const r = e.target.closest(".row");
  const p = r && PROJECTS.find((x) => x.slug === r.parentElement.id);
  if (!preview || !p || !(p.images || []).length || r.parentElement.classList.contains("open")) return hidePreview();
  if (preview.getAttribute("src") !== p.images[0]) preview.src = p.images[0];
  preview.classList.add("visible");
});
page.addEventListener("mouseleave", hidePreview);
window.addEventListener("mousemove", (e) => {
  const preview = document.getElementById("preview");
  if (preview) preview.style.transform = `translate(${e.clientX + 24}px, ${e.clientY + 24}px)`;
});

/* ---------- Trascina le immagini con il mouse ---------- */
page.addEventListener("pointerdown", (e) => {
  const strip = e.target.closest(".strip");
  if (!strip || e.pointerType !== "mouse") return;
  const x0 = e.clientX, s0 = strip.scrollLeft;
  strip.classList.add("dragging");
  const move = (ev) => (strip.scrollLeft = s0 - (ev.clientX - x0));
  const up = () => {
    strip.classList.remove("dragging");
    window.removeEventListener("pointermove", move);
    window.removeEventListener("pointerup", up);
  };
  window.addEventListener("pointermove", move);
  window.addEventListener("pointerup", up);
});

/* ---------- Caratteri nascosti on/off (la scelta resta salvata) ---------- */
let hcOn = true;
try { hcOn = localStorage.getItem("hc") !== "0"; } catch (e) {}
function setHC(on) {
  hcOn = on;
  document.body.classList.toggle("hc-on", on);
  const btn = document.getElementById("toggle-hc");
  if (btn) btn.innerHTML = h(on ? "Nascondi caratteri nascosti" : "Mostra caratteri nascosti");
  try { localStorage.setItem("hc", on ? "1" : "0"); } catch (e) {}
}

window.addEventListener("hashchange", render);
render();

/* ---------- Schermata di caricamento (una volta per visita) ---------- */
(function loader() {
  const lines = SITE.loading || [];
  let seen = false;
  try { seen = sessionStorage.getItem("loaded") === "1"; sessionStorage.setItem("loaded", "1"); } catch (e) {}
  if (!lines.length || seen) return;
  const el = document.createElement("div");
  el.id = "loader";
  el.innerHTML = `<p>${h(lines[Math.floor(Math.random() * lines.length)])}${PIL}</p><span class="count">00%</span>`;
  document.body.appendChild(el);
  const count = el.querySelector(".count");
  const t0 = performance.now(), dur = 2200;
  const close = () => { el.classList.add("done"); setTimeout(() => el.remove(), 600); };
  el.addEventListener("click", close);
  (function tick(now) {
    const k = Math.min(1, (now - t0) / dur);
    count.innerHTML = `${pad2(Math.round(k * 100))}%${k === 1 ? EOS : ""}`;
    k < 1 ? requestAnimationFrame(tick) : setTimeout(close, 350);
  })(t0);
})();
