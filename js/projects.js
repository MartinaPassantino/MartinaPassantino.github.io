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

/*
  TESTI IN DUE LINGUE: dove c'è { it: "...", en: "..." } scrivi la versione
  italiana in "it" e quella inglese in "en". Un testo semplice tra virgolette
  vale per tutte e due le lingue (per esempio i titoli dei progetti).
*/
const SITE = {
  name: "Martina Passantino",
  owner: "Martina Passantino",
  // La breve descrizione sotto il nome, nella pagina iniziale (\n\n = nuovo paragrafo)
  intro: {
    it: "Graphic ed editorial designer con sede a Palermo, vive e svolge attualmente la propria attività a Catania (CT). Laureata con Lode in Graphic Design presso l’Accademia di Belle Arti di Palermo, continua i suoi studi frequentando il biennio specialistico in Design per l’Editoria.\n\nCon un forte interesse verso l’editoria, la tipografia e la rilegatoria, orienta la propria ricerca progettuale sull’esplorazione della progettazione editoriale come un’esperienza sensoriale e visiva.",
    en: "Graphic and editorial designer based in Palermo, currently living and working in Catania (CT). After graduating with honours in Graphic Design from the Accademia di Belle Arti di Palermo, she is continuing her studies with a master’s degree in Design for Publishing.\n\nWith a strong interest in publishing, typography and bookbinding, her design research explores editorial design as a sensory and visual experience.",
  },
  email: "ciao@nomecognome.it",     // DA CAMBIARE
  instagram: "https://instagram.com/",
  linkedin: "https://linkedin.com/",
  updated: "12.2026",
  // Testo della cartella "C.V." (DA SCRIVERE: per ora è un esempio)
  bio: {
    it: "Martina Passantino è una graphic designer specializzata in progettazione editoriale.",
    en: "Martina Passantino is a graphic designer specialising in editorial design.",
  },
  cv: [
    ["2025—", { it: "Esempio, Editorial Designer", en: "Example, Editorial Designer" }],
    ["2023", { it: "Esempio, Formazione", en: "Example, Education" }],
  ],
};

/*
  LE CARTELLE della pagina iniziale (la prima è sempre "C.V.").
  Ogni progetto finisce nella cartella della sua "type".
  Un progetto può stare in più cartelle: type: ["Editorial design", "Visual identity"]
  Dentro ogni cartella i progetti sono in ordine di anno, dal più recente.
*/
const FOLDERS = [
  { type: "Editorial design", id: "editorial-design", name: { it: "Progettazione editoriale", en: "Editorial design" } },
  { type: "Visual identity", id: "visual-identity", name: { it: "Identità visiva", en: "Visual identity" } },
];

/*
  SPECIFICHE DELLA SCHEDA (dal generale al particolare; quelle vuote non si vedono):
  - year            Anno
  - course          Materia (solo progetti universitari)          DA CAMBIARE
  - teacher         Docente (per la tesi: Relatore)               DA CAMBIARE
  - cosupervisor    Correlatore (solo tesi)
  - thesis: true    progetto di tesi triennale (al posto della materia)
  - collaborators   Collaboratori                                  DA CAMBIARE
  - typesetting     Composizione tipografica
  - interior        Allestimento interno (più carte: ["carta 1", "carta 2"], una per riga)
  - description     Descrizione: { it: "…", en: "…" } (riga vuota = nuovo paragrafo)
  - format          Formato
  - pages           Pagine
  - binding         Rilegatura
  - printed         Terminato di stampare (es. "Febbraio 2025")
  Finché typesetting, interior, format, pages e binding non sono scritti,
  la scheda mostra dei segnaposto.
*/
const PROJECTS = [
  // 2026
  { slug: "pov-points-of-view", title: "PoV – Points of View", year: 2026, type: ["Visual identity", "Editorial design"], collaborators: "Nome Cognome, Nome Cognome", images: [] },
  { slug: "archivio-fotografico-lettere-urbane", title: "Archivio fotografico Lettere urbane", year: 2026, type: "Editorial design", course: { it: "Nome della materia", en: "Course name" }, teacher: "Prof. Nome Cognome", images: [] },
  // 2025
  { slug: "lettere-urbane", title: "Lettere urbane", year: 2025, type: "Editorial design", thesis: true,
    teacher: "Alessandro Fiorentino",
    cosupervisor: "Giovanni Zuccarello",
    typesetting: "Elza Text by D. Sabino © Blackletra",
    interior: ["Fedrigoni Splendorgel Extra White 100 g/m²", "Fedrigoni Murillo Nero 190 g/m²"],
    format: "21x28,5 cm",
    pages: "420",
    binding: "Cucito a filo refe",
    printed: { it: "Febbraio 2025", en: "February 2025" },
    description: { it: "Può la tipografia definire l’identità di un luogo? Questa ricerca indaga il ruolo delle insegne tipografiche nello spazio urbano, con particolare riferimento al contesto di Palermo, città in cui la stratificazione storica si riflette anche nel paesaggio tipografico.\n\nOltre la loro funzione comunicativa, le insegne costituiscono testimonianze culturali e sociali. La loro progressiva scomparsa compromette la diversità tipografica, rendendo necessaria una riflessione sulla tutela di questo patrimonio visivo." },
    images: [] },
  // 2024
  { slug: "oltre-il-muro", title: "Oltre il muro", year: 2024, type: "Editorial design", course: { it: "Nome della materia", en: "Course name" }, teacher: "Prof. Nome Cognome", images: [] },
  { slug: "e-ora", title: "E ora?", year: 2024, type: "Editorial design", course: { it: "Nome della materia", en: "Course name" }, teacher: "Prof. Nome Cognome", images: [] },
  { slug: "il-cammino-di-santiago", title: "Il Cammino di Santiago", year: 2024, type: "Visual identity", course: { it: "Nome della materia", en: "Course name" }, teacher: "Prof. Nome Cognome", collaborators: "Nome Cognome, Nome Cognome", images: [] },
  { slug: "nonno-nunzio", title: "Nonno Nunzio", year: 2024, type: "Editorial design", collaborators: "Nome Cognome, Nome Cognome", images: [] },
  // 2023
  { slug: "in-memoria-di-ko", title: "In memoria di KO", year: 2023, type: "Editorial design", collaborators: "Nome Cognome, Nome Cognome", images: [] },
];
