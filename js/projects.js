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
  // La breve descrizione sotto il nome, nella pagina iniziale (DA RISCRIVERE con parole tue)
  intro: "Ciao, sono Martina. Progetto libri, riviste e tutto ciò che si sfoglia: mi piace trovare la forma giusta perché una storia arrivi a chi legge.",
  // Frasi della schermata di caricamento: ogni volta ne esce una a caso
  loading: [
    "Arancina, non arancino. Sì, lo so che sono a Catania: carico la pagina e cambio discorso.",
    "Una palermitana a Catania: sto caricando i progetti e intanto difendo l'arancina.",
    "Un attimo, sto spazzando la cenere dell'Etna dal portfolio.",
    "Nata a Palermo, a Catania per ora. Il caricamento invece è quasi definitivo.",
  ],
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
  Finché questo elenco è vuoto, tutti i progetti stanno in un'unica cartella "Progetti".
  Esempio:
    { type: "Libro", name: "Libri" },
    { type: "Rivista", name: "Riviste" },
*/
const FOLDERS = [];

const PROJECTS = [
  { slug: "pov-points-of-view", title: "PoV – Points of View", images: [] },
  { slug: "il-cammino-di-santiago", title: "Il Cammino di Santiago", images: [] },
  { slug: "oltre-il-muro", title: "Oltre il muro", images: [] },
  { slug: "lettere-urbane", title: "Lettere urbane", images: [] },
  { slug: "e-ora", title: "E ora?", images: [] },
  { slug: "in-memoria-di-ko", title: "In memoria di KO", images: [] },
  { slug: "nonno-nunzio", title: "Nonno nunzio", images: [] },
];
