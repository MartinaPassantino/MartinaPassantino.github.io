/* Martina Passantino — una sola pagina a due colonne.
   - A sinistra il nome; sotto, il contenuto della voce scelta nel menu (C.V., Progetti, Contatti).
   - A destra il menu; aprendo un progetto, al suo posto compare la scheda.
   - I "caratteri nascosti" (· spazio, ¶ fine paragrafo, » tabulazione, ¬ a capo forzato,
     # fine storia) e le guide sono disegnati come in InDesign e si accendono dal footer.
   - Dal footer si cambiano anche la lingua (italiano / inglese) e la modalità chiara / scura.
   I testi e i progetti stanno in projects.js. */

const page = document.getElementById("page");
const pad2 = (n) => String(n).padStart(2, "0");
const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const stored = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };

/* ---------- Caratteri nascosti ---------- */
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;");
const h = (s) => esc(s).replace(/[ \u00a0]/g, (c) => `<span class="sp">${c}</span>`);
const PIL = '<span class="hc pil" aria-hidden="true">¶</span>';
const TAB = '<span class="hc tab" aria-hidden="true">»</span>';
const EOS = '<span class="hc eos" aria-hidden="true">#</span>';
// a capo forzato dentro un paragrafo (InDesign: ¬)
const NOT = '<span class="hc brk" aria-hidden="true">¬</span>';
const BRK = NOT + "<br>";
// più righe con a capo forzato: l'ultima parola di ogni riga resta attaccata al suo ¬
const linesBRK = (arr) => arr.map((l, i) => {
  const s = String(l);
  if (i === arr.length - 1) return h(s);
  const k = s.lastIndexOf(" ");
  return `${k < 0 ? "" : h(s.slice(0, k)) + " "}<span class="nobr">${h(s.slice(k + 1))}${NOT}</span><br>`;
}).join("");
// un valore può essere un testo o un elenco di righe
const asLines = (v) => linesBRK(Array.isArray(v) ? v : [v]);

/* ---------- Lingua (italiano / inglese) ---------- */
const STR = {
  it: { hcHide: "Nascondi caratteri nascosti", hcShow: "Mostra caratteri nascosti",
        client: "Committente", year: "Anno", role: "Ruolo", format: "Formato",
        course: "Materia", teacher: "Docente", supervisor: "Relatore", cosupervisor: "Correlatore", collaborators: "Collaboratori", collaborator: "Collaboratore", collaboratorF: "Collaboratrice", coordinator: "Coordinatore di corso", editor: "Coordinatore editoriale", artDirection: "Art direction", visualCuration: "Curatela visiva", cover: "Copertina", isbn: "ISBN",
        cvEdu: "Formazione", cvWork: "Esperienze lavorative", cvWorkshop: "Mostre, talk e workshop", cvCollab: "Collaborazioni",
        typesetting: "Composizione tipografica", interior: "Allestimento interno", pages: "Pagine", binding: "Rilegatura", printed: "Terminato di stampare",
        thesisCourse: "Tesi di laurea triennale",
        phTypesetting: "Carattere, corpo e interlinea", phInterior: "Carta, grammatura e stampa", phFormat: "17x24 cm", phPages: "160", phBinding: "Brossura cucita", phCover: "Carta e finitura", phPrinted: "Mese e anno",
        phDesc: "Testo di presentazione del progetto. In poche righe racconta il tema e il committente, poi le scelte che danno forma al libro: il formato, la carta, i caratteri, la gabbia e la rilegatura. Segue la sequenza delle immagini.",
        phDescId: "Testo di presentazione del progetto. In poche righe racconta il tema e il committente, poi le scelte che danno forma all’identità: il marchio, i caratteri, i colori e le applicazioni. Segue la sequenza delle immagini.",
        phImg: "Immagine",
        projects: "Progetti", other: "Altro", lang: "English", dark: "Modalità scura", light: "Modalità chiara" },
  en: { hcHide: "Hide hidden characters", hcShow: "Show hidden characters",
        client: "Client", year: "Year", role: "Role", format: "Format",
        course: "Course", teacher: "Lecturer", supervisor: "Supervisor", cosupervisor: "Co-supervisor", collaborators: "Collaborators", collaborator: "Collaborator", collaboratorF: "Collaborator", coordinator: "Course coordinator", editor: "Editorial coordinator", artDirection: "Art direction", visualCuration: "Visual curation", cover: "Cover", isbn: "ISBN",
        cvEdu: "Education", cvWork: "Work experience", cvWorkshop: "Exhibitions, Talks & Workshops", cvCollab: "Collaborations",
        typesetting: "Typesetting", interior: "Interior", pages: "Pages", binding: "Binding", printed: "Printed",
        thesisCourse: "Bachelor’s thesis",
        phTypesetting: "Typeface, size and leading", phInterior: "Paper, weight and printing", phFormat: "17x24 cm", phPages: "160", phBinding: "Sewn paperback", phCover: "Paper and finish", phPrinted: "Month and year",
        phDesc: "Project introduction. In a few lines it describes the subject and the client, then the choices that shape the book: format, paper, typefaces, grid and binding. The sequence of images follows.",
        phDescId: "Project introduction. In a few lines it describes the subject and the client, then the choices that shape the identity: the logo, typefaces, colours and applications. The sequence of images follows.",
        phImg: "Image",
        projects: "Projects", other: "Other", lang: "Italiano", dark: "Dark mode", light: "Light mode" },
};
let lang = stored("lang") === "en" ? "en" : "it";
// un testo { it, en } diventa quello della lingua scelta; un testo semplice resta com'è
const t = (v) => (v && typeof v === "object" && !Array.isArray(v) ? v[lang] ?? v.it : v);
const S = (k) => STR[lang][k];

/* ---------- Il menu: C.V., Progetti, Contatti ---------- */
// tipologie del progetto (una o più) e ordine per anno, dal più recente; senza anno va in fondo
const types = (p) => [].concat(p.type || []);
const byYear = (list) => [...list].sort((a, b) => (b.year || 0) - (a.year || 0));
// dentro "Progetti" i lavori sono divisi per categoria (vedi FOLDERS in projects.js)
const known = new Set(FOLDERS.map((f) => f.type));
const groups = [
  ...FOLDERS.map((f) => ({ name: f.name, type: f.type, items: byYear(PROJECTS.filter((p) => types(p).includes(f.type))) })),
  { name: { it: STR.it.other, en: STR.en.other }, items: byYear(PROJECTS.filter((p) => !types(p).some((x) => known.has(x)))) },
].filter((g) => g.items.length);
const folders = [
  { id: "cv", name: "Curriculum", cv: true },
  { id: "progetti", name: { it: STR.it.projects, en: STR.en.projects }, groups },
  { id: "contatti", name: { it: "Contatti", en: "Contact" }, contact: true },
];
// l'indirizzo (#cartella/progetto); i vecchi indirizzi delle categorie portano a "Progetti"
const OLD = ["editorial-design", "visual-identity", "altro"];
const parseHash = () => {
  const [fid, pid] = location.hash.slice(1).split("/");
  return [OLD.includes(fid) ? "progetti" : fid, pid];
};

/* ---------- Contenuti ---------- */
const cvBody = () => `
  <div class="text">
    <div>
      ${SITE.cv.map((sec) => `
        <h3 class="cv-head"><span class="t">${h(S(sec.section))}</span>${PIL}</h3>
        <dl class="facts cv">${sec.items.map(([y, x, tech, kind]) => `<dt>${h(t(y))}${TAB}${kind ? `<span class="tech">${h(t(kind))}${PIL}</span>` : ""}</dt><dd>${asLines(t(x))}${PIL}${tech ? `<span class="tech">${asLines(t(tech))}${PIL}</span>` : ""}</dd>`).join("")}</dl>`).join("")}
    </div>
  </div>`;

// Contatti: un breve testo grande come la bio, con l'email per intero e i social come link nella frase
const contactBody = () => {
  const a = (u, label) => `<a class="contact-link" href="${esc(u)}"${u.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${h(label)}</a>`;
  const socials = [["Instagram", SITE.instagram], ["Behance", SITE.behance], ["LinkedIn", SITE.linkedin]].filter(([, u]) => u).map(([k, u]) => a(u, k));
  const and = lang === "en" ? " and " : " e ";
  const list = socials.length > 1 ? socials.slice(0, -1).join(", ") + h(and) + socials[socials.length - 1] : socials.join("");
  const T = lang === "en"
    ? ["For editorial projects and collaborations: ", "You can also find me on"]
    : ["Per progetti editoriali e collaborazioni: ", "Mi trovi anche su"];
  return `
  <div class="text">
    <div class="contact-text">
      ${SITE.email ? `<p>${h(T[0])}${a(`mailto:${SITE.email}`, SITE.email)}${socials.length ? PIL : EOS}</p>` : ""}
      ${socials.length ? `<p>${h(T[1])}${BRK}${list}${EOS}</p>` : ""}
    </div>
  </div>`;
};

// Scheda del progetto, nella colonna di destra. I campi vuoti non vengono mostrati.
// Finché un progetto non ha testi e immagini, la scheda mostra dei segnaposto
// (specifiche del libro, descrizione e cornici vuote come in InDesign):
// appena in projects.js si scrivono i dati veri, i segnaposto spariscono.
const PH_RATIOS = ["3/2", "2/3", "2/3", "4/3", "3/2"];
const phFrame = (ratio, n, tot) => `
  <figure class="ph-frame" style="aspect-ratio:${ratio}">
    <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <rect x="0" y="0" width="100" height="100"/><line x1="0" y1="0" x2="100" y2="100"/><line x1="100" y1="0" x2="0" y2="100"/>
    </svg>
    <figcaption>${h(S("phImg"))} ${pad2(n)}/${pad2(tot)}</figcaption>
  </figure>`;

// group = la categoria da cui si apre il progetto: da "Identità visiva" e "Comunicazione visiva"
// la scheda non mostra le specifiche del libro (composizione, formato, pagine…)
const projectBody = (p, group = "") => {
  const identity = group === "Visual identity";
  const flat = identity || group === "Visual communication";
  const images = p.images || [];
  // specifiche dal generale al particolare, in due tabelle separate:
  // prima il contesto (anno, corso, docente, collaboratori), poi i dettagli del volume
  const context = [
    [S("year"), p.year],
    [S("client"), t(p.client)],
    // per la tesi niente "Materia": solo la scritta, nella colonna dei valori
    p.thesis ? [null, S("thesisCourse")] : [S("course"), t(p.course)],
    [S(p.thesis ? "supervisor" : "teacher"), t(p.teacher)],
    [S("cosupervisor"), t(p.cosupervisor)],
    // un solo nome (nessuna virgola né "e"): etichetta al singolare
    [S(!/,| e /.test(t(p.collaborators) || "") ? (p.collaboratorFemale ? "collaboratorF" : "collaborator") : "collaborators"), t(p.collaborators)],
    [S("role"), t(p.role)],
    // stessa persona, ruolo diverso a seconda della cartella da cui si apre
    identity ? [S("artDirection"), t(p.artDirection)] : [S("visualCuration"), t(p.visualCuration)],
    [S("coordinator"), t(p.coordinator)],
    [S("editor"), t(p.editor)],
  ].filter(([, v]) => v);
  // se il progetto ha già i dati veri del volume, i campi mancanti non si vedono;
  // altrimenti la scheda mostra i segnaposto
  const real = ["typesetting", "cover", "interior", "format", "pages", "binding", "printed"].some((k) => p[k]);
  const ph = (k) => (real ? null : S(k));
  const volume = flat && !real ? [] : [
    [S("typesetting"), t(p.typesetting) || ph("phTypesetting")],
    [S("cover"), t(p.cover) || ph("phCover")],
    [S("interior"), t(p.interior) || ph("phInterior")],
    [S("format"), t(p.format) || ph("phFormat")],
    [S("pages"), t(p.pages) || ph("phPages")],
    [S("binding"), t(p.binding) || ph("phBinding")],
    [S("printed"), t(p.printed) || ph("phPrinted")],
    [S("isbn"), t(p.isbn)],
  ].filter(([, v]) => v);
  // un valore può avere più righe (es. due carte): ognuna va a capo con ¬
  const table = (rows) => `<dl class="facts">${rows.map(([k, v]) =>
    `<dt>${k === null ? "" : h(k) + TAB}</dt><dd>${asLines(v)}${PIL}</dd>`).join("")}</dl>`;
  const tot = PH_RATIOS.length;
  return `
  <div class="text">
    <div class="specs">${table(context)}${volume.length ? table(volume) : ""}</div>
    <div class="desc">${(t(p.description) || S(flat ? "phDescId" : "phDesc"))
      .split(/\n\s*\n/).map((par) => `<p class="lead">${h(par.trim())}${PIL}</p>`).join("")}</div>
  </div>
  ${images.length ? `<div class="strip">
    ${images.map((src, n) => `
      <figure>
        <img src="${src}" alt="${esc(p.title)}, ${n + 1}" loading="lazy" draggable="false">
        <figcaption>${pad2(n + 1)}/${pad2(images.length)}</figcaption>
      </figure>`).join("")}
  </div>` : `<div class="ph-grid">${PH_RATIOS.map((r, i) => phFrame(r, i + 1, tot)).join("")}</div><p class="ph-end">${EOS}</p>`}`;
};

const row = (f, p, last, uid, type) => `
  <li class="item" id="${uid}" data-slug="${p.slug}" data-type="${esc(type || "")}">
    <a href="#${f.id}/${uid}" class="row">${h(type === "Editorial design" && p.editorialTitle || p.title)}${last ? EOS : PIL}</a>
  </li>`;

const footer = () => `
  <footer>
    <span>${h(SITE.copyright)}</span>
    <button id="toggle-lang" type="button" lang="${lang === "it" ? "en" : "it"}">${h(S("lang"))}</button>
    <span class="controls">
      <button id="toggle-theme" type="button"></button>
      <button id="toggle-hc" type="button"></button>
    </span>
  </footer>
  <img class="preview" id="preview" alt="">`;

/* ---------- La pagina ----------
   Cliccando una voce del menu il suo contenuto compare a sinistra, sotto il nome
   (non si cambia pagina); ricliccandola, o cliccando il nome, si richiude.
   Cliccando un progetto, la sua scheda prende il posto del menu, a destra. */
// la bio, in apertura del C.V.: solo l'ultimo paragrafo della descrizione in projects.js;
// l'ultima parola resta attaccata al ¶ finale, così non va a capo da sola
const bioHTML = () => {
  const txt = t(SITE.intro);
  if (!txt) return "";
  const words = txt.split(/\n\s*\n/).pop().trim().split(" ");
  const last = words.pop();
  return `<div class="intro cv-bio"><p>${h(words.join(" "))} <span class="nobr">${h(last)}${PIL}</span></p></div>`;
};
const viewHTML = (fid) => {
  const f = folders.find((x) => x.id === fid);
  if (!f) return "";
  if (f.contact) return `<div class="cv-view">${contactBody()}</div>`;
  return f.cv ? `<div class="cv-view">${bioHTML()}${cvBody()}</div>` : `<div class="projects">${projectList(f)}</div>`;
};

let shown;   // la cartella mostrata ora a sinistra
function renderDesk() {
  page.className = "desk-view";
  shown = undefined;
  page.innerHTML = `
    <div class="desk-grid">
      <div class="about">
        <header class="crumbs"><a href="#" class="home">${h(SITE.name)}</a>${PIL}</header>
        <div id="view"></div>
      </div>
      <div class="side">
        <ul class="list desk">
          ${folders.map((f, i) => `
            <li class="item" data-folder="${f.id}">
              <a class="row folder" href="#${f.id}">${h(t(f.name))}${i === folders.length - 1 ? EOS : PIL}</a>
            </li>`).join("")}
        </ul>
        <div id="detail"></div>
      </div>
    </div>
    ${footer()}`;
}

// i progetti, divisi per categoria (il nome della categoria in piccolo sopra)
function projectList(f) {
  const seen = {};
  return f.groups.map((g, gi) => `
    <p class="group">${h(t(g.name))}${PIL}</p>
    <ul class="list">${g.items.map((p, i) => {
      seen[p.slug] = (seen[p.slug] || 0) + 1;
      const uid = seen[p.slug] > 1 ? `${p.slug}--${seen[p.slug]}` : p.slug;
      return row(f, p, gi === f.groups.length - 1 && i === g.items.length - 1, uid, g.type);
    }).join("")}</ul>`).join("");
}

function render() {
  const [fid, pid] = parseHash();
  document.documentElement.lang = lang;
  renderDesk();
  setHC(hcOn);
  setTheme(theme);
  setOpen(fid, pid, false);
}

/* ---------- Apri / chiudi (una cartella alla volta, un progetto alla volta) ---------- */
let openFolder = null, openProject = null;
// uscendo da una sezione (C.V., Progetti, Contatti) il suo contenuto sparisce piano, come quando appare; poi si apre il resto
let leaving = null;
function setOpen(fid, pid, scroll) {
  if (!folders.some((f) => f.id === fid)) fid = null;
  if (leaving) { leaving = [fid, pid, scroll]; return; }
  if (shown !== undefined && fid !== shown && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    // nel C.V. sparisce tutta la colonna nera, nei Contatti il blocco nero, altrove il contenuto della colonna
    const el = shown === "cv" ? document.querySelector(".about") : document.querySelector(shown === "contatti" ? ".contact-text" : "#view > *");
    if (el && !el.classList.contains("out")) {
      leaving = [fid, pid, scroll];
      // il menu risponde subito al clic, mentre la colonna sfuma
      document.querySelectorAll(".desk > .item").forEach((li) => li.classList.toggle("open", li.dataset.folder === fid));
      el.classList.add("out");
      // appena la dissolvenza finisce (o comunque dopo poco) si apre il resto
      let done = false;
      const next = () => { if (done) return; done = true; const a = leaving; leaving = null; setOpen(...a); el.classList.remove("out"); };
      el.addEventListener("animationend", function end(e) { if (e.target === el && e.animationName === "sink") { el.removeEventListener("animationend", end); next(); } });
      setTimeout(next, 160);  // sicurezza, se la fine della dissolvenza non arriva
      return;
    }
  }
  const view = document.getElementById("view");
  if (fid !== shown) { view.innerHTML = viewHTML(fid); shown = fid; }
  const pel = fid === "progetti" && pid ? document.getElementById(pid) : null;
  if (!pel) pid = null;
  openFolder = fid; openProject = pid;
  document.querySelectorAll(".desk > .item").forEach((li) => li.classList.toggle("open", li.dataset.folder === fid));
  document.querySelectorAll(".projects .item").forEach((li) => li.classList.toggle("open", li.id === pid));
  // la scheda del progetto aperto, nella colonna di destra
  const detail = document.getElementById("detail");
  const p = pel && PROJECTS.find((x) => x.slug === pel.dataset.slug);
  if (detail.dataset.uid !== (pid || "")) {
    detail.innerHTML = p ? `<div class="detail-inner">${projectBody(p, pel.dataset.type)}</div>` : "";
    detail.dataset.uid = pid || "";
  }
  // con un progetto aperto, a destra resta solo la sua scheda (C.V. e Progetti spariscono)
  document.querySelector(".side").classList.toggle("has-detail", !!p);
  // con il C.V. aperto, la colonna di sinistra diventa nera con il testo bianco
  document.querySelector(".about").classList.toggle("has-cv", fid === "cv");
  document.querySelector(".about").classList.toggle("has-contact", fid === "contatti");
  document.body.classList.toggle("is-contact", fid === "contatti");  // nei Contatti tutto lo schermo è nero
  history.replaceState(null, "", fid ? `#${fid}${pid ? "/" + pid : ""}` : location.pathname + location.search);
  const target = pid ? detail : view;
  // su computer la colonna di destra resta ferma: si scorre solo su telefono
  if (scroll && matchMedia("(max-width: 700px)").matches) setTimeout(() => {
    const top = target.getBoundingClientRect().top;
    if (top < 0 || top > innerHeight * .6) target.scrollIntoView({ behavior: "smooth", block: "start" });
  }, 120);
}

page.addEventListener("click", (e) => {
  if (e.target.closest(".home")) { e.preventDefault(); setOpen(null, null, true); return; }
  const r = e.target.closest(".row");
  if (r) {
    e.preventDefault();
    hidePreview();
    const li = r.parentElement;
    if (li.dataset.folder) setOpen(openFolder === li.dataset.folder ? null : li.dataset.folder, null, true);
    else setOpen("progetti", openProject === li.id ? null : li.id, true);
    return;
  }
  if (e.target.closest("#toggle-hc")) setHC(!hcOn);
  if (e.target.closest("#toggle-theme")) setTheme(theme === "dark" ? "light" : "dark", true);
  if (e.target.closest("#toggle-lang")) {
    lang = lang === "it" ? "en" : "it";
    store("lang", lang);
    const y = window.scrollY;
    render();
    window.scrollTo(0, y);
  }
});

/* ---------- Anteprima che segue il mouse (sui progetti chiusi) ---------- */
const hidePreview = () => document.getElementById("preview")?.classList.remove("visible");
page.addEventListener("mouseover", (e) => {
  const preview = document.getElementById("preview");
  const r = e.target.closest(".row");
  const p = r && PROJECTS.find((x) => x.slug === r.parentElement.dataset.slug);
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
let hcOn = stored("hc") !== "0";
function setHC(on) {
  hcOn = on;
  document.body.classList.toggle("hc-on", on);
  const btn = document.getElementById("toggle-hc");
  if (btn) {
    // solo il simbolo ¶: pieno quando i caratteri nascosti sono accesi, sbiadito quando sono spenti
    btn.textContent = "¶";
    btn.classList.toggle("off", !on);
    btn.setAttribute("aria-pressed", on);
    btn.setAttribute("aria-label", S(on ? "hcHide" : "hcShow"));
    btn.title = S(on ? "hcHide" : "hcShow");
  }
  store("hc", on ? "1" : "0");
}

/* ---------- Modalità chiara / scura (la scelta resta salvata) ---------- */
// all'inizio segue l'impostazione del computer; il tema viene applicato già in index.html
let theme = document.documentElement.dataset.theme || "light";
function setTheme(next, save) {
  theme = next;
  document.documentElement.dataset.theme = next;
  const btn = document.getElementById("toggle-theme");
  if (btn) btn.innerHTML = h(S(next === "dark" ? "light" : "dark"));
  if (save) store("theme", next);
}

window.addEventListener("hashchange", () => setOpen(...parseHash(), true));
render();

/* ---------- Guide di InDesign ----------
   quattro verticali (margini e canale tra le colonne) e due orizzontali (margine in alto
   e riga sopra il footer) */
document.body.insertAdjacentHTML("beforeend", `<div class="guides" aria-hidden="true">${'<i class="v"></i>'.repeat(4)}${'<i class="h"></i>'.repeat(2)}</div>`);
const placeGuides = () => {
  const f = document.querySelector("footer");
  if (f) document.body.style.setProperty("--guide-bottom", `${Math.round(f.getBoundingClientRect().top)}px`);
};
placeGuides();
addEventListener("resize", placeGuides);
addEventListener("load", placeGuides);
