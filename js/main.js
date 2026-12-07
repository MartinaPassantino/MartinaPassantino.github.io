/* Martina Passantino — la pagina è una pila di cartelle d'archivio.
   - Ogni progetto (più il C.V.) è una cartella con la sua linguetta
   - Le linguette si alternano su tre colonne, come in uno schedario
   - Clic su una linguetta: la cartella si apre (diventa nera) e mostra il contenuto
   I "caratteri nascosti" (· spazio, ¶ fine paragrafo, » tabulazione, # fine storia)
   sono disegnati come in InDesign e si accendono/spengono dal footer. */

const page = document.getElementById("page");
const pad2 = (n) => String(n).padStart(2, "0");

/* ---------- Caratteri nascosti ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const h = (s) => esc(s).replace(/ /g, '<span class="sp"> </span>');
const PIL = '<span class="hc pil" aria-hidden="true">¶</span>';
const TAB = '<span class="hc tab" aria-hidden="true">»</span>';
const EOS = '<span class="hc eos" aria-hidden="true">#</span>';

/* ---------- Le cartelle: prima il C.V., poi i progetti ---------- */
const folders = [
  { slug: "cv", title: "C.V.", cv: true },
  ...PROJECTS,
];

/* ---------- Posizione delle schede: sparse, una sopra l'altra ----------
   0 = tutta a sinistra, 1 = tutta a destra (cambia i numeri per spostarle) */
const SPREAD = [0.08, 0.3, 0.62, 0, 0.42, 0.18, 0.7, 0.36];

/* ---------- La linguetta: il nome + la curva che scende sulla cartella ---------- */
const FLANK_R = `<svg class="flank" viewBox="0 0 30 40" preserveAspectRatio="none" aria-hidden="true">
  <path class="fill" d="M0 0C17 0 15 40 30 40V41H0Z"/><path class="line" d="M0 0C17 0 15 40 30 40"/></svg>`;

/* ---------- Contenuti ---------- */
const cvBody = () => `
  <div class="meta">
    <span class="num">00</span>
    <div class="desc">
      <p>${h(SITE.bio)}${PIL}</p>
      <ul class="cv">${SITE.cv.map(([y, t]) => `<li><span>${h(y)}</span>${TAB}${h(t)}${PIL}</li>`).join("")}</ul>
      <p class="links">
        <a href="mailto:${SITE.email}">${SITE.email}</a>
        <a href="${SITE.instagram}" target="_blank" rel="noopener">Instagram</a>
        <a href="${SITE.linkedin}" target="_blank" rel="noopener">LinkedIn</a>${EOS}
      </p>
    </div>
    <span class="date"></span>
  </div>`;

// I campi vuoti non vengono mostrati; se non c'è ancora niente, appare "In arrivo"
const projectBody = (p, n) => {
  const images = p.images || [];
  const facts = [["Committente", p.client], ["Ruolo", p.role], ["Formato", p.format]].filter(([, v]) => v);
  return `
  <div class="meta">
    <span class="num">${pad2(n)}</span>
    <div class="desc">
      <p>${h(p.description || "In arrivo")}${facts.length ? PIL : EOS}</p>
      ${facts.length ? `<dl class="facts">${facts.map(([k, v], i) => `<dt>${h(k)}${TAB}</dt><dd>${h(v)}${i === facts.length - 1 ? EOS : PIL}</dd>`).join("")}</dl>` : ""}
    </div>
    <span class="date">${p.year ? h(String(p.year)) : ""}</span>
  </div>
  ${images.length ? `<div class="strip">
    ${images.map((src, i) => `
      <figure>
        <img src="${src}" alt="${esc(p.title)}, ${i + 1}" loading="lazy" draggable="false">
        <figcaption>${pad2(i + 1)}/${pad2(images.length)}</figcaption>
      </figure>`).join("")}
  </div>` : ""}`;
};

const folder = (f, i) => `
  <section class="folder" id="${f.slug}" style="--x:${SPREAD[i % SPREAD.length]}; --i:${i}">
    <a class="tab" href="#${f.slug}">
      <span class="label"><span>${h(f.title)}${PIL}</span></span>${FLANK_R}
    </a>
    <div class="body">
      <div class="panel"><div><div class="panel-inner">${f.cv ? cvBody() : projectBody(f, i)}</div></div></div>
    </div>
  </section>`;

function render() {
  page.innerHTML = `
    <header class="crumbs">
      <p class="path">${h("Archivio / Progetti editoriali")}</p>
      <h1>${h(SITE.name)}${PIL}</h1>
    </header>
    <div class="stack">${folders.map(folder).join("")}</div>
    <footer>
      <a href="mailto:${SITE.email}">${SITE.email}</a>
      <span>${h(SITE.tagline)}</span>
      <span>${h("Ultimo aggiornamento:")} ${SITE.updated}</span>
      <button id="toggle-hc" type="button"></button>
    </footer>
    <img class="preview" id="preview" alt="">`;
  setHC(hcOn);
  // vecchi link tipo #progetti/slug: vale l'ultima parte
  openFolder(location.hash.slice(1).split("/").pop(), false);
}

/* ---------- Apri / chiudi una cartella (una alla volta) ---------- */
function openFolder(slug, scroll) {
  const el = slug && document.getElementById(slug);
  const valid = !!(el && el.classList.contains("folder"));
  document.querySelectorAll(".folder").forEach((f) => f.classList.toggle("open", valid && f === el));
  history.replaceState(null, "", valid ? `#${slug}` : location.pathname + location.search);
  if (valid && scroll) setTimeout(() => el.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
}

page.addEventListener("click", (e) => {
  const tab = e.target.closest(".tab");
  if (tab) {
    e.preventDefault();
    hidePreview();
    const f = tab.parentElement;
    openFolder(f.classList.contains("open") ? null : f.id, true);
    return;
  }
  if (e.target.closest("#toggle-hc")) setHC(!hcOn);
});

/* ---------- Anteprima che segue il mouse (sulle cartelle chiuse con immagini) ---------- */
const hidePreview = () => document.getElementById("preview")?.classList.remove("visible");
page.addEventListener("mouseover", (e) => {
  const preview = document.getElementById("preview");
  const tab = e.target.closest(".tab");
  const p = tab && PROJECTS.find((x) => x.slug === tab.parentElement.id);
  if (!preview || !p || !(p.images || []).length || tab.parentElement.classList.contains("open")) return hidePreview();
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

window.addEventListener("hashchange", () => openFolder(location.hash.slice(1).split("/").pop(), true));
render();
