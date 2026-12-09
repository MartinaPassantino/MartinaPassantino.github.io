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
  email: "marti.passantino@gmail.com",
  instagram: "https://www.instagram.com/mp.folder/",
  behance: "https://www.behance.net/MartinaPassantino",
  linkedin: "https://www.linkedin.com/in/martina-passantino-15b86b233/",
  copyright: "© 2026 Martina Passantino",   // nel footer, prima colonna
  // Testo della cartella "C.V." (DA SCRIVERE: per ora è un esempio)
  // Il curriculum (cv) è diviso in sezioni: ogni voce è [anni, righe]
  bio: {
    it: "Martina Passantino è una graphic designer specializzata in progettazione editoriale.",
    en: "Martina Passantino is a graphic designer specialising in editorial design.",
  },
  cv: [
    { section: "cvEdu", items: [
      [{ it: "2025 – oggi", en: "2025 – present" }, "Accademia di Belle Arti di Catania",
        { it: ["Diploma accademico di II livello in Design per l’Editoria", "In corso"],
          en: ["Master’s degree in Design for Publishing", "Ongoing"] }],
      ["2021 – 2024", "Accademia di Belle Arti di Palermo",
        { it: ["Laurea Triennale in Design grafico", "110/110 e Lode"],
          en: ["Bachelor’s degree in Graphic Design", "110/110 cum laude"] }],
      ["2016 – 2021", "Liceo artistico “Vincenzo Ragusa e Otama Kiyohara – Filippo Parlatore”",
        { it: ["Diploma di istruzione secondaria superiore in Arti Figurative", "100/100"],
          en: ["High school diploma in Figurative Arts", "100/100"] }],
    ] },
    { section: "cvWork", items: [
      [{ it: "gennaio – febbraio 2024", en: "January – February 2024" }, "Spazio Digitale s.r.l.", { it: "Tirocinio curriculare, 50 h", en: "Curricular internship, 50 h" }],
      [{ it: "settembre 2022 – marzo 2023", en: "September 2022 – March 2023" }, "Liceo artistico “Vincenzo Ragusa e Otama Kiyohara – Filippo Parlatore”", { it: "Tirocinio curriculare, 100 h", en: "Curricular internship, 100 h" }],
    ] },
    { section: "cvWorkshop", items: [
      // [data, titolo e cosa ho fatto, info tecniche (chi lo ha curato, dove), tipo (sotto la data, in grigio)]
      [{ it: "6 giugno 2025", en: "6 June 2025" },
        { it: ["“Una Marina di Libri”", "Presentazione del catalogo “In memoria di Ko”"],
          en: ["“Una Marina di Libri”", "Presentation of the catalogue “In memoria di Ko”"] },
        "Palermo",
        "Talk"],
      [{ it: "30 maggio 2025", en: "30 May 2025" },
        { it: ["“A Sensitive Portrait of Palermo”", "Presentazione del progetto di tesi triennale “Lettere urbane”"],
          en: ["“A Sensitive Portrait of Palermo”", "Presentation of the bachelor’s thesis project “Lettere urbane”"] },
        { it: ["a cura di Maxime Leleux e Lorraine Hellwig", "Bottega 1 – Kulturensemble Palermo"],
          en: ["led by Maxime Leleux and Lorraine Hellwig", "Bottega 1 – Kulturensemble Palermo"] },
        "Workshop"],
      [{ it: "23 marzo – 29 settembre 2024", en: "23 March – 29 September 2024" },
        { it: "“Il Carro, la Festa, la Santa” – ROSALIA400",
          en: "“Il Carro, la Festa, la Santa” – ROSALIA400" },
        { it: "Palazzo Branciforte, Palermo", en: "Palazzo Branciforte, Palermo" },
        { it: "Mostra", en: "Exhibition" }],
    ] },
    { section: "cvCollab", items: [
      // [titolo, cosa ho fatto, info tecniche (in tono più leggero, sotto)]
      ["PoV – Points of View",
        { it: "Progettazione del marchio, dell’identità visiva e del catalogo di fine attività",
          en: "Logo, visual identity and end-of-project catalogue design" },
        { it: ["PRIN AFAM 2024 – Accademia di Belle Arti di Catania (capofila), Conservatorio di Musica “Vincenzo Bellini” di Catania, Accademia di Belle Arti di Urbino", "D.D. n. 2214 del 24 dicembre 2024"],
          en: ["PRIN AFAM 2024 – Accademia di Belle Arti di Catania (lead partner), Conservatorio di Musica “Vincenzo Bellini” di Catania, Accademia di Belle Arti di Urbino", "Directorial Decree no. 2214 of 24 December 2024"] }],
      ["Il Carro, la Festa, la Santa – ROSALIA400",
        { it: "Progettazione grafica e allestimento degli spazi della mostra presso Palazzo Branciforte",
          en: "Graphic design and exhibition layout at Palazzo Branciforte" },
        { it: ["PNRR “CHANGES – Cultural Heritage Active Innovation for Sustainable Society”", "Codice identificativo PE00000020 – CUP: B73D22000620004"],
          en: ["PNRR “CHANGES – Cultural Heritage Active Innovation for Sustainable Society”", "Identification code PE00000020 – CUP: B73D22000620004"] }],
      ["In memoria di Ko",
        { it: "Progettazione editoriale di un catalogo tributo a Ko Sliggers", en: "Editorial design of a tribute catalogue to Ko Sliggers" },
        "ISBN 9788894568844"],
    ] },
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
  { type: "Visual communication", id: "visual-communication", name: { it: "Comunicazione visiva", en: "Visual communication" } },
];

/*
  SPECIFICHE DELLA SCHEDA (dal generale al particolare; quelle vuote non si vedono):
  - year            Anno
  - course          Materia (solo progetti universitari)          DA CAMBIARE
  - teacher         Docente (per la tesi: Relatore)               DA CAMBIARE
  - cosupervisor    Correlatore (solo tesi)
  - role            Ruolo nel progetto (più voci: ["…", "…"], una per riga)
  - coordinator     Coordinatore di corso
  - editor          Coordinatore editoriale
  - artDirection    Art direction (solo aperto da Identità visiva)
  - visualCuration  Curatela visiva (solo aperto da Progettazione editoriale)
  - thesis: true    progetto di tesi triennale (al posto della materia)
  - collaborators   Collaboratori (con un solo nome diventa "Collaboratore";
                    aggiungi collaboratorFemale: true per "Collaboratrice")
  - typesetting     Composizione tipografica
  - cover           Copertina
  - interior        Allestimento interno (più carte: ["carta 1", "carta 2"], una per riga)
  - description     Descrizione: { it: "…", en: "…" } (riga vuota = nuovo paragrafo)
  - format          Formato
  - pages           Pagine
  - binding         Rilegatura
  - printed         Terminato di stampare (es. "febbraio 2025")
  - isbn            ISBN
  Finché typesetting, interior, format, pages e binding non sono scritti,
  la scheda mostra dei segnaposto.
*/
const PROJECTS = [
  // 2026
  { slug: "parallels", title: "Parallels", year: 2026, type: "Visual communication",
    client: { it: "Biennio di Cinema, Accademia di Belle Arti di Catania", en: "Film MA programme, Accademia di Belle Arti di Catania" },
    role: { it: "Poster del cortometraggio", en: "Short film poster" },
    description: { it: "Poster per la presentazione di “Parallels”, il cortometraggio realizzato dagli studenti del secondo anno del Biennio di Cinema dell’Accademia di Belle Arti di Catania e proiettato al Catania Film Fest l’11 novembre 2026.\n\nVissuta da sempre all’ombra del celebre padre, una giovane pittrice in crisi trova il diario di una donna dell’Ottocento.",
      en: "Poster for the presentation of “Parallels”, the short film made by second-year students of the Film MA programme at the Accademia di Belle Arti di Catania and screened at the Catania Film Fest on 11 November 2026.\n\nHaving always lived in the shadow of her famous father, a young painter in crisis finds the diary of a nineteenth-century woman." },
    images: [] },
  { slug: "ladri-di-antichita", title: "Ladri di antichità", year: 2026, type: "Visual communication",
    client: "ICOM Sicilia",
    role: { it: ["Locandina dell’evento", "Grafiche social per il profilo dell’Accademia"], en: ["Event poster", "Social media graphics for the Accademia’s profile"] },
    description: { it: "Locandina e grafiche social per “Ladri di antichità. Crimini contro l’arte e sicurezza nei musei”, l’incontro promosso dal Coordinamento regionale ICOM Sicilia all’Accademia di Belle Arti di Catania il 12 novembre 2026, in occasione della Giornata internazionale UNESCO contro il traffico illecito di beni culturali.",
      en: "Poster and social media graphics for “Ladri di antichità. Crimini contro l’arte e sicurezza nei musei” (Antiquities thieves. Crimes against art and security in museums), the talk promoted by the ICOM Sicily regional committee at the Accademia di Belle Arti di Catania on 12 November 2026, on the UNESCO International Day against Illicit Trafficking in Cultural Property." },
    images: [] },
  { slug: "pov-points-of-view", title: "PoV – Points of View", editorialTitle: "Catalogo PoV – Points of View", year: 2026, type: ["Visual identity", "Editorial design"], collaborators: "Alessio Palermo",
    artDirection: "Ludovica Privitera", visualCuration: "Ludovica Privitera", images: [] },
  { slug: "archivio-fotografico-lettere-urbane", title: "Archivio fotografico lettere urbane", year: 2026, type: "Editorial design", course: { it: "Packaging per l’editoria", en: "Packaging for publishing" }, teacher: "Ludovica Privitera", images: [] },
  // 2025
  { slug: "lettere-urbane", title: "Lettere urbane", year: 2025, type: "Editorial design", thesis: true,
    teacher: "Alessandro Fiorentino",
    cosupervisor: "Giovanni Zuccarello",
    typesetting: "Elza Text by D. Sabino © Blackletra",
    cover: { it: "Rigida plastificata opaca", en: "Matte laminated hardcover" },
    interior: ["Fedrigoni Splendorgel Extra White 115 g/m²", "Fedrigoni Murillo Nero 190 g/m²"],
    format: { it: "21x28,5 cm", en: "21x28.5 cm" },
    pages: "420",
    binding: { it: "Cucito a filo refe", en: "Thread-sewn" },
    printed: { it: "febbraio 2025", en: "February 2025" },
    description: { it: "Può la tipografia definire l’identità di un luogo? Questa ricerca indaga il ruolo delle insegne tipografiche nello spazio urbano, con particolare riferimento al contesto di Palermo, città in cui la stratificazione storica si riflette anche nel paesaggio tipografico.\n\nOltre la loro funzione comunicativa, le insegne costituiscono testimonianze culturali e sociali. La loro progressiva scomparsa compromette la diversità tipografica, rendendo necessaria una riflessione sulla tutela di questo patrimonio visivo.",
      en: "Can typography define the identity of a place? This research investigates the role of typographic signs in urban space, with particular reference to Palermo, a city where historical layering is also reflected in its typographic landscape.\n\nBeyond their communicative function, signs are cultural and social testimonies. Their gradual disappearance undermines typographic diversity, calling for a reflection on how to protect this visual heritage." },
    images: [] },
  // 2024
  { slug: "oltre-il-muro", title: "Oltre il muro", year: 2024, type: "Editorial design",
    course: "Graphic Design 3",
    teacher: "Giovanni Zuccarello",
    typesetting: { it: ["Parabolica by J. Hultquist-Todd © JTD", "Millesime by C. Diesel e G. W. Jacobson © Chank Co"],
      en: ["Parabolica by J. Hultquist-Todd © JTD", "Millesime by C. Diesel and G. W. Jacobson © Chank Co"] },
    cover: "Fedrigoni Woodstock Nero 260 g/m²",
    interior: ["Fabriano Selena Green 120 g/m²", "Sappi Quattro Silk 130 g/m²"],
    format: { it: "17,6x25 cm", en: "17.6x25 cm" },
    pages: "192",
    binding: { it: "Svizzera cucita a filo refe con punto catenella ed incrocio con dorsetto scoperto", en: "Swiss binding, thread-sewn with kettle stitch and cross stitch, exposed spine" },
    printed: { it: "novembre 2024", en: "November 2024" },
    description: { it: "Qual è il limite tra libertà d’espressione e la sua repressione? Che cosa accade quando la parola si trasforma in un atto di resistenza? In un’epoca in cui la libertà è sempre più un privilegio, anzichè un diritto inalienabile, sorgono interrogativi cruciali sulla sua vera natura. In luoghi come la Palestina, dove la libertà è negata, cosa significa essere veramente liberi?",
      en: "Where is the line between freedom of expression and its repression? What happens when words become an act of resistance? In an age when freedom is increasingly a privilege rather than an inalienable right, crucial questions arise about its true nature. In places like Palestine, where freedom is denied, what does it mean to be truly free?" },
    images: [] },
  { slug: "e-ora", title: "E ora?", year: 2024, type: "Editorial design",
    course: "Graphic Design 3",
    teacher: "Giovanni Zuccarello",
    typesetting: "OFL Sorts Mill Goudy by © The League of Moveable Type",
    cover: "Fabriano Watercolor Grana Fine 300 g/m²",
    interior: ["Fabriano Selena Green 120 g/m²", "Canson Mi-Teintes Nero 160 g/m²"],
    format: { it: "8,5x11,5 cm", en: "8.5x11.5 cm" },
    pages: "82",
    binding: { it: "Copta con punto catenella", en: "Coptic binding with kettle stitch" },
    printed: { it: "novembre 2024", en: "November 2024" },
    description: { it: "Cosa significa per te essere un adulto? Essere adulti non riguarda solo l’età, ma un processo continuo di crescita interiore. Questo progetto esplora il concetto di “adulting” attraverso la storia di L, che affronta il cambiamento non solo come allontanamento fisico, ma come un percorso emotivo di consapevolezza, imparando a guardare il futuro con occhi nuovi.",
      en: "What does being an adult mean to you? Being an adult is not just about age, but an ongoing process of inner growth. This project explores the concept of “adulting” through the story of L, who faces change not only as a physical departure but as an emotional journey of awareness, learning to look at the future with new eyes." },
    images: [] },
  { slug: "il-cammino-di-santiago", title: "Il Cammino di Santiago", year: 2024, type: "Visual identity",
    course: "Graphic Design 3",
    teacher: "Giovanni Zuccarello",
    collaborators: "Lea Silvana Aiello, Gaia Amoroso",
    role: {
      it: ["Mappe dei 10 percorsi del Cammino di Santiago", "Mappa della città di Santiago", "Logo definitivo", "Animazione della costruzione del logo", "Impaginazione dei sottocapitoli 3.2 e 3.3 “Emanazioni”"],
      en: ["Maps of the 10 routes of the Camino de Santiago", "Map of the city of Santiago", "Final logo", "Logo construction animation", "Layout of subchapters 3.2 and 3.3 “Emanazioni”"],
    },
    typesetting: "Austral Slab © Antipixel Type Studio",
    cover: { it: "Rigida rivestita in similpelle a grana fine", en: "Hardcover in fine-grain faux leather" },
    interior: { it: ["GardaMatte patinata 130 g/m²", "Favini Shiro Echo Bright White 120 g/m²"], en: ["GardaMatte coated 130 g/m²", "Favini Shiro Echo Bright White 120 g/m²"] },
    format: { it: "10x23,5 cm", en: "10x23.5 cm" },
    pages: "208",
    binding: { it: "Cucito a filo refe con dorsetto scoperto", en: "Thread-sewn, exposed spine" },
    printed: { it: "settembre 2024", en: "September 2024" },
    description: { it: "Il rebranding del Cammino di Santiago nasce per attualizzare la sua identità visiva senza intaccarne l’essenza culturale e spirituale. Il nuovo design combina un segno minimale con texture ispirate ai timbri dei viaggiatori e un carattere tipografico distintivo.\n\nIl risultato è un equilibrio tra autenticità e modernità, capace di preservare la storia del pellegrinaggio e renderlo accessibile alle nuove generazioni.",
      en: "The rebranding of the Camino de Santiago updates its visual identity without compromising its cultural and spiritual essence. The new design combines a minimal mark with textures inspired by pilgrims’ stamps and a distinctive typeface.\n\nThe result is a balance between authenticity and modernity, preserving the history of the pilgrimage while making it accessible to new generations." },
    images: [] },
  { slug: "nonno-nunzio", title: "Nonno Nunzio", year: 2024, type: "Editorial design",
    collaborators: "Lea Silvana Aiello", collaboratorFemale: true,
    typesetting: ["Garamond Premier Pro by R. Slimbach © Adobe Originals", "Nitti Typewriter by P. V. Rosmalen © Bold Monday"],
    cover: { it: "Rigida rivestita in Buckram sabbia", en: "Hardcover in sand Buckram" },
    interior: { it: ["Woodstock Betulla 110 g/m²", "Woodstock Cipria 140 g/m²", "Inserti in carta traslucida"], en: ["Woodstock Betulla 110 g/m²", "Woodstock Cipria 140 g/m²", "Translucent paper inserts"] },
    format: { it: "8,5x14 cm", en: "8.5x14 cm" },
    pages: "80",
    binding: { it: "Cucito a filo refe con copertina rigida", en: "Thread-sewn, hardcover" },
    printed: { it: "dicembre 2024", en: "December 2024" },
    description: { it: "Volume commemorativo che dà nuova vita alle poesie di Nonno Nunzio, trasformandole in un’esperienza visiva e materica. La diversità dei componimenti poetici si riflette nel progetto editoriale attraverso tre layout, tre tipologie di carta e inserti differenti, creando un equilibrio tra forma e contenuto. Un omaggio che preserva memoria e parole, rendendole tangibili.",
      en: "A commemorative volume that gives new life to Grandpa Nunzio’s poems, turning them into a visual and tactile experience. The variety of the poems is reflected in the editorial design through three layouts, three types of paper and different inserts, striking a balance between form and content. A tribute that preserves memories and words, making them tangible." },
    images: [] },
  // 2023
  { slug: "in-memoria-di-ko", title: "In memoria di KO", year: 2023, type: "Editorial design",
    collaborators: "Lea Silvana Aiello", collaboratorFemale: true,
    coordinator: "Fausto Gristina",
    editor: "Giovanni Zuccarello",
    typesetting: ["DF Stromboli by J. Sliggers © Dutchfonts", "PP Supply Mono by M. Desjardins © Pangram Pangram", "TT2020 by F. R. Brennan"],
    cover: "Fedrigoni Materica Kraft 250 g/m²",
    interior: "Fedrigoni Arena Smooth Natural 120 g/m²",
    format: "17x24 cm",
    pages: "160",
    binding: { it: "Cucito a filo refe con dorsetto scoperto", en: "Thread-sewn, exposed spine" },
    printed: { it: "febbraio 2024", en: "February 2024" },
    isbn: "9788894568844",
    description: { it: "Il progetto si configura come un omaggio al graphic designer olandese Jakobus “Ko” Sliggers, la cui creatività ha avuto un impatto duraturo nel panorama del design. Il volume raccoglie i tributi editoriali realizzati dagli studenti del corso di Design Grafico dell’Accademia di Belle Arti di Palermo (A.A. 2022/2023), concepiti secondo un approccio da Libro d’Artista e ispirati allo stile di Dumbar. Strutturato in due sezioni, una in italiano e l’altra in inglese, distintiva per l’uso del colore rosso.",
      en: "The project is a tribute to the Dutch graphic designer Jakobus “Ko” Sliggers, whose creativity had a lasting impact on the design world. The volume collects the editorial tributes created by students of the Graphic Design course at the Accademia di Belle Arti di Palermo (academic year 2022/2023), conceived as artist’s books and inspired by Dumbar’s style. It is divided into two sections, one in Italian and one in English, distinguished by the use of the colour red." },
    images: [] },
];
