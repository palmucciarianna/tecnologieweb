import { richiestaAPI, jsonOptions } from './data.js';

// stato reattivo condiviso: contiene i dati dell'autore loggato (o null se non autenticato)
export const auth = Vue.reactive({ utente: null });

// chiede al backend (GET /api/sessione) se c'è già una sessione PHP attiva
// e aggiorna auth.utente con i dati dell'autore (o null se non loggato)
export async function ripristinaSessione() {
    auth.utente = await richiestaAPI('sessione');
}

export async function login(username, password) {
    /* TODO */
    // jsonOptions('POST', ...) prepara { method: 'POST', header JSON, body JSON.stringify({ username, password }) }
    // richiestaAPI('login', ...) fa fetch('./api/login', ...): 
    // se ok (200) restituisce l'autore, altrimenti lancia Error (400/401).
    // infine salva l'autore restituito in auth.utente, aggiornando la UI reattiva di Vue
    auth.utente = await richiestaAPI('login',
        jsonOptions('POST', { username, password }));
}

export async function logout() {
    /* TODO */
    // invia POST /api/logout per distruggere la sessione PHP lato server 
    // (risponde 204 No Content -> null)
    await richiestaAPI('logout', { method: 'POST' });
    // azzera lo stato reattivo locale 
    // così Vue aggiorna subito l'interfaccia (utente disconnesso)
    auth.utente = null;
}
