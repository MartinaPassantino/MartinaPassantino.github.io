/*
  ============================================================
  I TUOI DATI E I TUOI PROGETTI
  ============================================================
  Per ogni progetto basta il titolo: gli altri campi si possono
  aggiungere quando sono pronti (quelli vuoti non vengono mostrati).
  - slug:        nome breve senza spazi (usato nell'indirizzo della pagina)
  - type:        tipologia (Libro, Rivista…): serve per le cartelle, vedi FOLDERS
  - year, client, role, format, description: testi del progetto
  - images:      percorsi delle immagini dentro /images/progetti/
                 (la prima è usata anche come anteprima)
  L'ordine nella lista è l'ordine sul sito.
  ============================================================
*/

const SITE = {
  name: "Martina Passantino",
  owner: "Martina Passantino",
  // La breve descrizione sotto il nome, nella pagina iniziale
  intro: "Graphic and editorial designer con sede a Palermo, vive e svolge attualmente la propria attività a Catania (CT). Laureata con Lode in Graphic Design presso l’Accademia di Belle Arti di Palermo, continua i suoi studi frequentando il biennio specialistico in Design per l’Editoria. Con un forte interesse verso l’editoria, la tipografia e la rilegatoria, orienta la propria ricerca progettuale sull’esplorazione della progettazione editoriale come un’esperienza sensoriale e visiva.",
  // La frase in fondo alla pagina
  tagline: "Editorial & book designer. Born in Palermo, based (for now) in Catania.",
  email: "ciao@nomecognome.it",     // DA CAMBIARE
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  updated: "12.2026",
  // Testo della cartella "C.V." (DA SCRIVERE: per ora è un esempio)
  bio: "Martina Passantino è una graphic designer specializzata in progettazione editoriale.",
  cv: [
    ["2025—", "Esempio, Editorial Designer"],
    ["2023", "Esempio, Formazione"],
  ],
};

/*
  LE CARTELLE della pagina iniziale (la prima è sempre "C.V.").
  Ogni progetto finisce nella cartella della sua "type".
  Un progetto può stare in più cartelle: type: ["Editorial design", "Visual identity"]
  Dentro ogni cartella i progetti sono in ordine di anno, dal più recente.
*/
const FOLDERS = [
  { type: "Editorial design", name: "Editorial design" },
  { type: "Visual identity", name: "Visual identity" },
];

const PROJECTS = [
  // 2026
  { slug: "pov-points-of-view", title: "PoV – Points of View", year: 2026, type: ["Visual identity", "Editorial design"], images: [] },
  { slug: "archivio-fotografico-lettere-urbane", title: "Archivio fotografico Lettere urbane", year: 2026, type: "Editorial design", images: [] },
  // 2025
  { slug: "lettere-urbane", title: "Lettere urbane", year: 2025, type: "Editorial design", images: [] },
  // 2024
  { slug: "oltre-il-muro", title: "Oltre il muro", year: 2024, type: "Editorial design", images: [] },
  { slug: "e-ora", title: "E ora?", year: 2024, type: "Editorial design", images: [] },
  { slug: "il-cammino-di-santiago", title: "Il Cammino di Santiago", year: 2024, type: "Visual identity", images: [] },
  // 2023
  { slug: "in-memoria-di-ko", title: "In memoria di KO", year: 2023, type: "Editorial design", images: [] },
  // anno da inserire
  { slug: "nonno-nunzio", title: "Nonno nunzio", type: "Editorial design", images: [] },
];
