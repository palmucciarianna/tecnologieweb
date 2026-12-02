import {
    mostraHome,
    mostraArchivio,
    mostraContatti,
    mostraLogin,
    mostraArticolo,
    mostraNonTrovata
} from "./views.js";

function router() {
    console.log("ROUTER PARTITO");

    const hash = window.location.hash || "#/";
    console.log("HASH LETTO:", JSON.stringify(hash));
    console.log("CONFRONTO:", hash === "#/archivio");

    // GUIDATO: evidenziare la voce attiva nel menu con aria-current.

    // GUIDATO: riconoscere le rotte Home, Archivio, Contatti e Login.
    // AUTONOMO: riconoscere #/articolo/ID usando startsWith() e split().
    // Per le rotte sconosciute chiamare mostraNonTrovata().

    // Comportamento provvisorio: rende utilizzabile la vista Login
    // anche prima del completamento del router.
    if (hash === "#/") {
        mostraHome();
    } else if (hash === "#/archivio") {
        console.log("click on archive");
        mostraArchivio();
    } else if (hash === "#/login") {
        mostraLogin();
    } else if (hash === "#/contatti") {
        mostraContatti();
    } else if (hash.startsWith("#/articolo/")) {
        const parti = hash.split("/");
        const id = Number(parti[2]);

        if (
            parti.length === 3 &&
            /^[1-9]\d*$/.test(parti[2]) &&
            Number.isSafeInteger(id)
        ) {
            mostraArticolo(parti[2]);
        } else {
            mostraNonTrovata();
        }
    } else {
        mostraNonTrovata();
    }
}

window.addEventListener("hashchange", router);
// quando cambia hash (quindi /#/xxx in url) -> intercetto evento
router();
// quando apri il sito per la 1^ volta non si è ancora verificato nessun cambiamento URL
// senza questa chiamata, la funzione partirebbe soltanto al primo cambio di hash