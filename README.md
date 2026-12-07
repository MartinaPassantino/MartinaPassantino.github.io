# Martina Passantino — portfolio di progetti editoriali

Sito statico (HTML + CSS + JavaScript), senza dipendenze.

## Struttura
Aspetto solo tipografico, bianco e nero. Il sito si apre con un elenco di cartelle scritte
come percorsi (C.V./, Riviste/, Libri/…), una per tipologia. Cliccando una cartella si apre la lista dei suoi progetti;
cliccando un progetto immagini e testo si aprono sotto il titolo.
Nomi e ordine delle cartelle: `FOLDERS` in `js/projects.js` (se è vuoto, tutti i progetti stanno in "Progetti/").
I testi mostrano i "caratteri nascosti" come in InDesign (· spazio, ¶ fine paragrafo, » tabulazione,
# fine storia), grandi quanto il testo e trasparenti; si accendono/spengono dal link nel footer.
Trasparenza: `--hidden-opacity` in `css/style.css`.
- `index.html` — la pagina
- `js/projects.js` — **qui modifichi i tuoi dati, il C.V. e i progetti**
- `css/style.css` — stile (colori, font e grandezza del testo in cima, in `:root`)
- `images/progetti/` — le immagini dei progetti

## Aggiungere un progetto
1. Metti le immagini in `images/progetti/` (JPG o WebP, lato lungo ~2000px).
2. In `js/projects.js` copia un blocco `{ ... }` dentro `PROJECTS` e cambia i campi.

## Vedere il sito
In VS Code: apri la cartella, installa l'estensione **Live Server** e clicca "Go Live".
Oppure dal terminale: `python3 -m http.server 8080` e apri http://localhost:8080

## Pubblicare
Trascina la cartella su Netlify Drop, oppure usa GitHub Pages / Vercel.
