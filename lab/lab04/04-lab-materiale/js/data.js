import { Articolo, Autore, Autori } from "./model.js";
// uso le classi di model
// chiamate per interrogare il server

// GUIDATO: recuperare un array da un file JSON con fetch() e response.json().
async function caricaJSON(percorso) {
    // TODO: eseguire fetch(percorso)
    const risposta = await fetch(percorso);
        // chiamate asincrone come se fossero sincrone -> uso await
        // invio richiesta al server, aspettando che arrivi risposta
        // JavaScript sospende l'esecuzione della funzione async in quel punto
    // TODO: verificare risposta.ok
    console.log(risposta);
    if(!risposta.ok){
        throw new Error("Error HTTP: " + risposta.status);
    }
    const dati = await risposta.json();
    console.log(dati);
    // TODO: convertire la risposta in JSON e controllare che sia un array
    //throw new Error("TODO: implementare caricaJSON()");
    if(!Array.isArray(dati)){
        throw new Error("JSON does not contain array");
    }
    return dati;
}

// GUIDATO: convertire i dati in istanze di Articolo con map().
export async function caricaArticoli() {
    // TODO: usare caricaJSON("./data/articoli.json")
    const datiArticoli = caricaJSON("./data/articoli.json")
    // Campi JSON: Autore, Data, Titolo, Immagine, Testo, id
    .then(dati => dati.map(
        a => new Articolo(
            a.Autore,
            a.Data,
            a.Titolo,
            a.Immagine, 
            a.Testo,
            a.id
        )
    ));
    // controlli consistenza o semplice return
    //throw new Error("TODO: implementare caricaArticoli()");
    return datiArticoli;
}

// AUTONOMO: recuperare e convertire gli autori.
export async function caricaAutori() {
    // TODO: usare caricaJSON("./data/autori.json")
    const datiAutori = await caricaJSON("./data/autori.json");
    // Creare le istanze di Autore e poi la collezione Autori
    const autori = datiAutori.map(
        a => new Autore(
            a.nome,
            a.cognome,
            a.email,
            a.argomenti
        )
    );
    //throw new Error("TODO: implementare caricaAutori()");
    return new Autori(autori);
}
