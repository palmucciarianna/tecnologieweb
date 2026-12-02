// Tutti i percorsi sono relativi alla cartella site/ (quindi puntano a ../...)
window.COURSE_DATA = {
  theory: [
    {
      id: "th-intro",
      group: "Introduzione & Fondamenti",
      title: "0. Introduzione al corso",
      tags: ["intro", "programma", "esame"],
      summary: "Struttura del corso (6 CFU), modalità d'esame (scritto + progetto) e panoramica sullo stack client/server.",
      rules: [
        "L'esame verifica sia la parte teorica (domande + esercizi HTML/CSS/JS/PHP) sia il progetto pratico.",
        "Ogni elaborato deve rispettare validazione W3C (HTML + CSS) e accessibilità (WCAG / MAUVE++)."
      ],
      snippets: [],
      quizIds: [],
      links: [
        { label: "Slide PDF", url: "../intro/0_introduzione.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-arch",
      group: "Introduzione & Fondamenti",
      title: "1. Architettura del Web & HTTP",
      tags: ["http", "architettura", "url", "client-server", "tcp", "dns"],
      summary: "Modello client-server, URI/URL, DNS, protocollo HTTP (stateless, metodi, status code, header) e differenza tra web statico e dinamico.",
      rules: [
        "HTTP è stateless: ogni richiesta è indipendente; per mantenere lo stato servono Cookie o Sessioni.",
        "GET è idempotente e sicura (parametri in query string, cachabile); POST invia dati nel body (non idempotente, usata per creare/modificare).",
        "Status code principali: 2xx successo (200 OK, 201 Created), 3xx redirect (301/302), 4xx errore client (400, 401, 403, 404), 5xx errore server (500).",
        "Struttura URL: schema://host[:porta]/percorso?query#frammento."
      ],
      snippets: [
        {
          title: "Richiesta e Risposta HTTP",
          lang: "http",
          code: `GET /api/articoli?categoria=web HTTP/1.1
Host: example.com
Accept: application/json

HTTP/1.1 200 OK
Content-Type: application/json; charset=utf-8`
        }
      ],
      quizIds: ["qz-arch"],
      links: [
        { label: "Slide PDF", url: "../fondamenti/1_architettura.pdf", kind: "pdf" },
        { label: "Chapter 2 (PPT)", url: "../fondamenti/risorse/Chapter_2_V6.3 (1).ppt", kind: "file" },
        { label: "Link utili (.txt)", url: "../fondamenti/risorse/link.txt", kind: "file" }
      ]
    },
    {
      id: "th-html-intro",
      group: "HTML",
      title: "2. HTML Introduzione & Semantica",
      tags: ["html", "tag", "struttura", "semantica", "doctype"],
      summary: "HTML5 descrive la struttura e il significato (semantica) dei contenuti, non la presentazione.",
      rules: [
        "Inizia sempre con <!DOCTYPE html> e imposta <html lang=\"it\"> (obbligatorio per accessibilità e screen reader).",
        "Usa tag semantici (<header>, <nav>, <main>, <article>, <section>, <aside>, <footer>) al posto di <div> generici.",
        "Un solo <h1> per pagina (o gerarchia coerente h1 → h2 → h3 senza saltare livelli).",
        "Usa <strong> (importanza semantica) ed <em> (enfasi), non <b> o <i> per stile."
      ],
      snippets: [
        {
          title: "Scheletro HTML5 semantico",
          lang: "html",
          code: `<!DOCTYPE html>
<html lang="it">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Titolo Pagina</title>
</head>
<body>
  <header><nav>...</nav></header>
  <main>
    <article><h1>Titolo</h1><p>Testo...</p></article>
  </main>
  <footer>...</footer>
</body>
</html>`
        }
      ],
      quizIds: ["qz-html-intro"],
      links: [
        { label: "Slide PDF", url: "../HTML/2_html_intro.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-html-struttura",
      group: "HTML",
      title: "3. HTML Struttura, Link, Liste & Multimedia",
      tags: ["html", "liste", "link", "immagini", "alt", "multimedia"],
      summary: "Collegamenti ipertestuali, liste ordinate/non ordinate/di definizione, immagini e contenuti multimediali accessibili.",
      rules: [
        "Ogni <img> informativa DEVE avere l'attributo alt descrittivo; se puramente decorativa usa alt=\"\" (stringa vuota).",
        "I testi dei link devono essere autoesplicativi (evita \"clicca qui\", preferisci \"Scarica il programma PDF\").",
        "Liste: <ul> (non ordinata), <ol> (ordinata), <dl>/<dt>/<dd> (definizioni); i <li> vanno solo dentro <ul> o <ol>.",
        "Percorsi relativi: ./ (cartella corrente), ../ (cartella superiore), / (root del sito)."
      ],
      snippets: [
        {
          title: "Immagine accessibile con figure e link",
          lang: "html",
          code: `<figure>
  <img src="img/schema.png" alt="Schema architettura client-server">
  <figcaption>Architettura HTTP</figcaption>
</figure>
<a href="docs/guida.pdf" target="_blank" rel="noopener">Apri guida (PDF)</a>`
        }
      ],
      quizIds: ["qz-html-struttura", "qz-html-tabelle"],
      links: [
        { label: "Slide PDF", url: "../HTML/3_html_struttura.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-html-tabelle",
      group: "HTML",
      title: "4. HTML Tabelle",
      tags: ["html", "tabelle", "table", "scope", "caption", "accessibilità"],
      summary: "Tabelle esclusivamente per dati tabellari (mai per layout), strutturate con thead, tbody, tfoot e attributi di accessibilità.",
      rules: [
        "Usa <caption> per dare un titolo alla tabella e <thead> / <tbody> / <tfoot> per separare intestazione, corpo e piè.",
        "Ogni cella di intestazione usa <th> (non <td>) con scope=\"col\" oppure scope=\"row\" per gli screen reader.",
        "Per celle unite usa colspan=\"N\" (colonne) e rowspan=\"N\" (righe); per tabelle complesse usa headers e id."
      ],
      snippets: [
        {
          title: "Tabella accessibile W3C",
          lang: "html",
          code: `<table>
  <caption>Orario Lezioni</caption>
  <thead>
    <tr>
      <th scope="col">Giorno</th>
      <th scope="col">Materia</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <th scope="row">Lunedì</th>
      <td>Tecnologie Web</td>
    </tr>
  </tbody>
</table>`
        }
      ],
      quizIds: ["qz-html-tabelle"],
      links: [
        { label: "Slide PDF", url: "../HTML/4_html_tabelle.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-html-form",
      group: "HTML",
      title: "5. HTML Form & Validazione",
      tags: ["html", "form", "input", "label", "validazione", "fieldset"],
      summary: "Raccolta dati utente, associazione label-input, tipi HTML5 e attributi di validazione client-side.",
      rules: [
        "Ogni campo di input DEVE avere una <label for=\"id\"> associata (l'attributo id dell'input deve coincidere con for della label).",
        "L'attributo name è ciò che viene inviato al server (senza name il campo non parte nel submit!).",
        "Raggruppa input correlati (es. radio button) con <fieldset> e <legend>.",
        "La validazione HTML5 (required, type=\"email\", min, max, pattern) migliora l'UX ma va SEMPRE ripetuta lato server."
      ],
      snippets: [
        {
          title: "Form accessibile con validazione",
          lang: "html",
          code: `<form action="/login.php" method="post">
  <fieldset>
    <legend>Credenziali</legend>
    <label for="email">Email</label>
    <input id="email" name="email" type="email" required autocomplete="email">

    <label for="pwd">Password</label>
    <input id="pwd" name="password" type="password" minlength="8" required>
  </fieldset>
  <button type="submit">Accedi</button>
</form>`
        }
      ],
      quizIds: ["qz-html-form"],
      links: [
        { label: "Slide PDF", url: "../HTML/5_html_form.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-css-intro",
      group: "CSS & Layout",
      title: "6. CSS Intro, Selettori, Box Model & Flexbox",
      tags: ["css", "box model", "flexbox", "selettori", "specificità", "layout"],
      summary: "Cascata, specificità, Box Model (content, padding, border, margin) e layout monodimensionale con Flexbox.",
      rules: [
        "Specificità (dal più forte): inline style > #id > .classe / :pseudo-classe / [attr] > elemento / ::pseudo-elemento.",
        "Imposta sempre box-sizing: border-box; così width e height includono padding e border (evita sforamenti).",
        "In Flexbox: display: flex sul contenitore; justify-content allinea sull'asse principale, align-items sull'asse trasversale.",
        "Usa flex-wrap: wrap per mandare a capo gli elementi quando non c'è spazio."
      ],
      snippets: [
        {
          title: "Reset Box Model + Centratura Flexbox",
          lang: "css",
          code: `*, *::before, *::after {
  box-sizing: border-box;
}

.container {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
}`
        }
      ],
      quizIds: ["qz-css-box"],
      links: [
        { label: "Slide PDF", url: "../CSS/6_css_intro_boxmodel_flexbox.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-css-resp",
      group: "CSS & Layout",
      title: "7. CSS Visual Effects & Responsiveness",
      tags: ["css", "media query", "responsive", "transition", "animation", "mobile first"],
      summary: "Approccio Mobile-First, media query, unità relative (rem, em, %, vw/vh), transizioni e animazioni CSS.",
      rules: [
        "Mobile-first: scrivi prima lo stile per schermi piccoli e aggiungi @media (min-width: ...) per schermi più grandi.",
        "Non dimenticare <meta name=\"viewport\" content=\"width=device-width, initial-scale=1.0\"> nell'<head>.",
        "Preferisci unità relative (rem per font e spaziature, % / fr per layout) invece di px fissi.",
        "Usa transition per cambi di stato semplici (:hover) e @keyframes + animation per sequenze multi-step."
      ],
      snippets: [
        {
          title: "Media Query Mobile-First & Transition",
          lang: "css",
          code: `.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.btn {
  transition: background-color 0.2s ease, transform 0.15s ease;
}`
        }
      ],
      quizIds: ["qz-css-vis"],
      links: [
        { label: "Slide PDF", url: "../CSS/7_css_visualeffect_responsiveness.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-tailwind",
      group: "CSS & Layout",
      title: "Tailwind CSS (2026-2027)",
      tags: ["css", "tailwind", "utility", "responsive"],
      summary: "Framework utility-first: classi atomiche per spacing, flexbox, grid, colori, stati (:hover/:focus) e breakpoint responsivi.",
      rules: [
        "Breakpoint mobile-first: nessuna prefisso = mobile, sm: (640px), md: (768px), lg: (1024px), xl: (1280px).",
        "Stati interattivi con prefissi: hover:bg-blue-700, focus:ring-2, disabled:opacity-50.",
        "Usa @apply nei CSS separati solo per componenti molto ripetuti, altrimenti preferisci le utility dirette in HTML."
      ],
      snippets: [
        {
          title: "Card responsiva con Tailwind",
          lang: "html",
          code: `<div class="max-w-md mx-auto p-6 bg-white rounded-xl shadow-md md:flex md:items-center gap-4">
  <img class="w-16 h-16 rounded-full object-cover" src="avatar.svg" alt="Speaker">
  <div>
    <h2 class="text-lg font-semibold text-slate-900">Nome Speaker</h2>
    <button class="mt-2 px-4 py-1.5 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
      Dettagli
    </button>
  </div>
</div>`
        }
      ],
      quizIds: ["qz-lab2"],
      links: [
        { label: "Slide PDF", url: "../CSS/Tailwind-CSS_Tecnologie-Web_2026-2027.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-js-intro",
      group: "Programmazione (JS, Vue, PHP)",
      title: "8. JavaScript Intro & Sintassi",
      tags: ["js", "javascript", "sintassi", "funzioni", "oggetti", "array"],
      summary: "Tipizzazione dinamica, scope (let/const), funzioni, arrow function, metodi degli array e oggetti/classi ES6.",
      rules: [
        "Usa sempre const (di default) o let (se riassegni); evita var perché ha function-scope e hoisting problematico.",
        "Usa === e !== (confronto stretto valore + tipo) invece di == / != per evitare conversioni implicite.",
        "Metodi array fondamentali: map() trasforma, filter() filtra, find() trova il primo, reduce() aggrega.",
        "Attenzione a this: nelle arrow function this è ereditato dal contesto lessicale esterno."
      ],
      snippets: [
        {
          title: "Array methods & Destructuring",
          lang: "javascript",
          code: `const articoli = [
  { id: 1, titolo: "HTML", letto: true },
  { id: 2, titolo: "CSS", letto: false }
];

const daLeggere = articoli
  .filter(({ letto }) => !letto)
  .map(a => a.titolo);`
        }
      ],
      quizIds: ["qz-js-sintassi"],
      links: [
        { label: "Slide PDF", url: "../programmazione/JS/8_js_intro_sintassi.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-js-dom",
      group: "Programmazione (JS, Vue, PHP)",
      title: "9. JavaScript DOM ed Eventi",
      tags: ["js", "dom", "eventi", "validazione", "querySelector"],
      summary: "Selezione e manipolazione degli elementi del DOM, gestione eventi, bubbling/delegation e validazione form.",
      rules: [
        "Carica lo script con <script src=\"app.js\" defer></script> oppure attendi DOMContentLoaded.",
        "Preferisci document.querySelector() / querySelectorAll() e addEventListener() (mai onclick inline in HTML).",
        "Nei form usa event.preventDefault() sul submit per validare via JS prima di inviare o aggiornare la pagina.",
        "Per sicurezza contro XSS, usa textContent per inserire testo utente (evita innerHTML con dati non fidati)."
      ],
      snippets: [
        {
          title: "Gestione submit form + DOM",
          lang: "javascript",
          code: `const form = document.querySelector("#login-form");
const msg = document.querySelector("#errore");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = form.elements.email.value.trim();
  if (!email.includes("@")) {
    msg.textContent = "Inserisci un'email valida.";
    return;
  }
  msg.textContent = "";
});`
        }
      ],
      quizIds: ["qz-dom", "qz-lab3"],
      links: [
        { label: "Slide PDF", url: "../programmazione/JS/9_js_DOM_eventi.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-js-async",
      group: "Programmazione (JS, Vue, PHP)",
      title: "10. JavaScript Async, Promise & AJAX (Fetch)",
      tags: ["js", "async", "fetch", "ajax", "json", "promise"],
      summary: "Programmazione asincrona, Event Loop, Promise, async/await e chiamate HTTP con Fetch API + JSON.",
      rules: [
        "fetch() rigetta la Promise SOLO per errori di rete, NON per HTTP 404/500: controlla sempre if (!res.ok) throw new Error(...).",
        "Ricorda sempre di gestire gli errori con try { ... } catch (err) { ... } attorno ad await.",
        "JSON.stringify(obj) converte un oggetto JS in stringa JSON; response.json() fa il parsing della risposta.",
        "Le richieste fetch() verso file locali richiedono un server HTTP (es. python3 -m http.server), non file://."
      ],
      snippets: [
        {
          title: "Fetch GET e POST con async/await",
          lang: "javascript",
          code: `async function caricaArticoli() {
  try {
    const res = await fetch("data/articoli.json");
    if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
    const dati = await res.json();
    return dati;
  } catch (err) {
    console.error("Errore caricamento:", err);
    return [];
  }
}`
        }
      ],
      quizIds: ["qz-lab6"],
      links: [
        { label: "Slide PDF", url: "../programmazione/JS/10_js_async_ajax.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-vue",
      group: "Programmazione (JS, Vue, PHP)",
      title: "11. Vue.js",
      tags: ["vue", "componenti", "router", "spa", "js", "direttive"],
      summary: "Reattività dichiarativa, direttive (v-bind, v-on, v-model, v-if, v-for), computed, componenti (props/emit) e Vue Router.",
      rules: [
        "Usa sempre :key univoca nei cicli v-for (es. :key=\"item.id\").",
        "Non combinare mai v-if e v-for sullo stesso elemento: usa <template v-for> o filtra con una computed property.",
        "Flusso dati tra componenti: il padre passa dati con props, il figlio notifica cambiamenti con $emit.",
        "Usa computed per valori derivati (cachati) e methods per azioni/eventi."
      ],
      snippets: [
        {
          title: "Componente Vue 3 (Options API)",
          lang: "javascript",
          code: `const app = Vue.createApp({
  data() {
    return { filtro: "", articoli: [] };
  },
  computed: {
    filtrati() {
      return this.articoli.filter(a =>
        a.titolo.toLowerCase().includes(this.filtro.toLowerCase())
      );
    }
  },
  async mounted() {
    const res = await fetch("data/articoli.json");
    this.articoli = await res.json();
  }
});`
        }
      ],
      quizIds: ["qz-lab5"],
      links: [
        { label: "Slide PDF", url: "../programmazione/Vue/11_vue.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-php",
      group: "Programmazione (JS, Vue, PHP)",
      title: "12. PHP Sintassi, Sessioni & Sicurezza",
      tags: ["php", "backend", "sql", "sicurezza", "sessioni", "pdo", "xss"],
      summary: "Esecuzione server-side, superglobali ($_GET, $_POST, $_SESSION), connessione DB con PDO e difesa da SQL Injection, XSS e password hashing.",
      rules: [
        "MAI concatenare input utente nelle query SQL: usa sempre Prepared Statements ($stmt = $pdo->prepare(...); $stmt->execute([...])).",
        "Previeni XSS facendo escaping dell'output HTML con htmlspecialchars($str, ENT_QUOTES, 'UTF-8').",
        "Password: salva solo hash con password_hash($pwd, PASSWORD_DEFAULT) e verifica con password_verify($pwd, $hash).",
        "Chiama session_start() all'inizio dello script prima di qualsiasi output HTML; al logout usa session_destroy()."
      ],
      snippets: [
        {
          title: "Query sicura con PDO + Output escape",
          lang: "php",
          code: `<?php
session_start();
$stmt = $pdo->prepare("SELECT id, nome, password FROM utenti WHERE email = ?");
$stmt->execute([$_POST["email"]]);
$utente = $stmt->fetch();

if ($utente && password_verify($_POST["password"], $utente["password"])) {
  $_SESSION["user_id"] = $utente["id"];
  echo htmlspecialchars($utente["nome"], ENT_QUOTES, "UTF-8");
}
?>`
        }
      ],
      quizIds: [],
      links: [
        { label: "Slide PDF", url: "../programmazione/PHP/12_php_sintassi_sicurezza.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-design",
      group: "Design, Accessibilità & UX",
      title: "13. Web Design",
      tags: ["design", "colore", "tipografia", "layout", "gerarchia"],
      summary: "Principi visivi (allineamento, prossimità, ripetizione, contrasto), teoria del colore, tipografia leggibile e griglie.",
      rules: [
        "Gerarchia visiva: guida l'occhio con dimensione, peso, colore e spazio bianco (whitespace).",
        "Contrasto colore sufficiente tra testo e sfondo (WCAG AA: almeno 4.5:1 per testo normale, 3:1 per testo grande).",
        "Limita la palette (colore primario, secondario/accento, neutri) e usa massimo 2 famiglie di font."
      ],
      snippets: [],
      quizIds: ["qz-design"],
      links: [
        { label: "Slide PDF", url: "../design/13_webdesign.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-a11y",
      group: "Design, Accessibilità & UX",
      title: "14. Accessibilità Web (WCAG & ARIA)",
      tags: ["accessibilità", "wcag", "aria", "screen reader", "tastiera"],
      summary: "I 4 principi WCAG (Percepibile, Utilizzabile, Comprensibile, Robusto), navigazione da tastiera, ruoli semantici e attributi ARIA.",
      rules: [
        "Principi POUR: Percepibile (alt text, contrasto), Utilizzabile (tutto raggiungibile via Tab/Invio), Comprensibile (lang, errori chiari), Robusto (HTML valido).",
        "Prima regola ARIA: se esiste un elemento HTML nativo semantico (<button>, <nav>, <main>), usa quello invece di <div role=\"button\">.",
        "Non rimuovere mai :focus / outline senza fornire un indicatore di focus visibile alternativo.",
        "Valida sempre con W3C Validator e MAUVE++ 2.1."
      ],
      snippets: [
        {
          title: "Skip link & Bottone accessibile",
          lang: "html",
          code: `<a class="skip-link" href="#contenuto-principale">Vai al contenuto principale</a>
<button type="button" aria-label="Chiudi finestra" aria-expanded="false">✕</button>`
        }
      ],
      quizIds: ["qz-a11y"],
      links: [
        { label: "Slide PDF", url: "../design/14_accessibilità_Web.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-ux",
      group: "Design, Accessibilità & UX",
      title: "15. Usabilità & UX",
      tags: ["usabilità", "ux", "euristiche", "nielsen", "test"],
      summary: "Definizione ISO di usabilità (efficacia, efficienza, soddisfazione), le 10 euristiche di Nielsen e valutazione UX.",
      rules: [
        "10 Euristiche di Nielsen da ricordare: visibilità dello stato del sistema, corrispondenza col mondo reale, controllo e libertà (Undo), consistenza e standard, prevenzione degli errori.",
        "Altre euristiche chiave: riconoscimento invece del ricordo, flessibilità ed efficienza, design minimalista, messaggi d'errore costruttivi, aiuto e documentazione.",
        "Il feedback dell'interfaccia deve essere immediato (es. spinner su caricamento, conferma su salvataggio)."
      ],
      snippets: [],
      quizIds: ["qz-ux"],
      links: [
        { label: "Slide PDF", url: "../design/15_usabilita_UX.pdf", kind: "pdf" }
      ]
    },
    {
      id: "th-seo",
      group: "Design, Accessibilità & UX",
      title: "Seminario SEO e Accessibilità (DISI Cesena)",
      tags: ["seo", "accessibilità", "seminario", "meta"],
      summary: "Ottimizzazione per i motori di ricerca (SEO on-page), struttura semantica, meta tag, performance e sinergia con l'accessibilità.",
      rules: [
        "SEO e accessibilità condividono molte pratiche: <title> unico e descrittivo, <meta name=\"description\">, gerarchia <h1>–<h3> pulita, alt text sulle immagini.",
        "URL leggibili e parlanti, tempi di caricamento rapidi e sito mobile-friendly migliorano il ranking."
      ],
      snippets: [],
      quizIds: [],
      links: [
        { label: "Slide PDF", url: "../design/Seminario SEO e accessibilità - DISI Cesena - Teoria e esercitazioni - v6.1 .pdf", kind: "pdf" }
      ]
    }
  ],

  labs: [
    {
      id: "lab-01",
      title: "Lab 01 — HTML & CSS",
      subtitle: "Struttura blog, form, contatti, login e stile CSS",
      tags: ["html", "css", "lab01"],
      needsServer: false,
      links: [
        { label: "Traccia PDF", url: "../lab/lab01/01-lab-html-css.pdf", kind: "pdf" },
        { label: "Apri Materiale", url: "../lab/lab01/01-lab-html-css-materiale/index.html", kind: "launch" },
        { label: "Apri Soluzione Intermedia", url: "../lab/lab01/01-lab-html-css-soluzioni-intermedie/index.html", kind: "launch" },
        { label: "Soluzioni (.zip)", url: "../lab/lab01/01-lab-html-css-soluzioni.zip", kind: "zip" }
      ]
    },
    {
      id: "lab-02",
      title: "Lab 02 — Tailwind CSS",
      subtitle: "11 esercizi guidati: card, navbar, griglia, mobile-first, tema, bottoni",
      tags: ["css", "tailwind", "lab02"],
      needsServer: false,
      links: [
        { label: "Slide Lab PDF", url: "../lab/lab02/Tailwind-CSS-Laboratorio-Slides.pdf", kind: "pdf" },
        { label: "01 Primo Contatto", url: "../lab/lab02/esercizi/01-primo-contatto/index.html", kind: "launch" },
        { label: "02 Card Speaker", url: "../lab/lab02/esercizi/02-card-speaker/index.html", kind: "launch" },
        { label: "03 Navbar", url: "../lab/lab02/esercizi/03-navbar/index.html", kind: "launch" },
        { label: "04 Griglia Programma", url: "../lab/lab02/esercizi/04-griglia-programma/index.html", kind: "launch" },
        { label: "05 Mobile First", url: "../lab/lab02/esercizi/05-mobile-first/index.html", kind: "launch" },
        { label: "06 Form e Stati", url: "../lab/lab02/esercizi/06-form-e-stati/index.html", kind: "launch" },
        { label: "07 Colori Tema", url: "../lab/lab02/esercizi/07-colori-del-tema/index.html", kind: "launch" },
        { label: "08 Font e Token", url: "../lab/lab02/esercizi/08-font-e-token/index.html", kind: "launch" },
        { label: "09 Componenti @apply", url: "../lab/lab02/esercizi/09-componenti-apply/index.html", kind: "launch" },
        { label: "10 Bottoni Varianti", url: "../lab/lab02/esercizi/10-bottoni-varianti/index.html", kind: "launch" },
        { label: "11 CSS Separato", url: "../lab/lab02/esercizi/11-css-separato/index.html", kind: "launch" },
        { label: "Materiale (.zip)", url: "../lab/lab02/materiale TailwindCss lab.zip", kind: "zip" },
        { label: "Soluzioni (.zip)", url: "../lab/lab02/soluzioni.zip", kind: "zip" }
      ]
    },
    {
      id: "lab-03",
      title: "Lab 03 — JavaScript (DOM & Validazione)",
      subtitle: "4 esercizi: manipolazione DOM, classe Articolo, gestione autori, login form",
      tags: ["js", "dom", "validazione", "lab03"],
      needsServer: false,
      links: [
        { label: "Traccia PDF", url: "../lab/lab03/03-lab-js.pdf", kind: "pdf" },
        { label: "Es. 1 (Materiale)", url: "../lab/lab03/03-lab-materiale/01-esercizio/index.html", kind: "launch" },
        { label: "Es. 2 Articoli (Mat.)", url: "../lab/lab03/03-lab-materiale/02-esercizio/index.html", kind: "launch" },
        { label: "Es. 3 Autori (Mat.)", url: "../lab/lab03/03-lab-materiale/03-esercizio/contatti.html", kind: "launch" },
        { label: "Es. 4 Login (Mat.)", url: "../lab/lab03/03-lab-materiale/04-esercizio/login.html", kind: "launch" },
        { label: "Es. 1 (Soluzione)", url: "../lab/lab03/03-lab-soluzioni/01-esercizio/index.html", kind: "launch" },
        { label: "Es. 2 (Soluzione)", url: "../lab/lab03/03-lab-soluzioni/02-esercizio/index.html", kind: "launch" },
        { label: "Es. 3 (Soluzione)", url: "../lab/lab03/03-lab-soluzioni/03-esercizio/contatti.html", kind: "launch" },
        { label: "Es. 4 (Soluzione)", url: "../lab/lab03/03-lab-soluzioni/04-esercizio/login.html", kind: "launch" },
        { label: "Soluzioni (.zip)", url: "../lab/lab03/03-lab-soluzioni.zip", kind: "zip" }
      ]
    },
    {
      id: "lab-04",
      title: "Lab 04 — JavaScript (SPA, Router & JSON)",
      subtitle: "Single Page Application con router, model, views e fetch JSON",
      tags: ["js", "spa", "json", "router", "lab04"],
      needsServer: true,
      links: [
        { label: "Traccia PDF", url: "../lab/lab04/04-lab-js.pdf", kind: "pdf" },
        { label: "Apri App Materiale", url: "../lab/lab04/04-lab-materiale/index.html", kind: "launch" },
        { label: "Note avvio (readme.txt)", url: "../lab/lab04/readme.txt", kind: "file" },
        { label: "Materiale (.zip)", url: "../lab/lab04/04-lab-materiale.zip", kind: "zip" },
        { label: "Soluzioni (.zip)", url: "../lab/lab04/04-lab-soluzioni.zip", kind: "zip" }
      ]
    },
    {
      id: "lab-05",
      title: "Lab 05 — Vue.js",
      subtitle: "Introduzione a Vue e migrazione del blog con viste e router",
      tags: ["vue", "js", "spa", "lab05"],
      needsServer: true,
      links: [
        { label: "Traccia PDF", url: "../lab/lab05/05-lab-vue.pdf", kind: "pdf" },
        { label: "Apri Esercizio Iniziale", url: "../lab/lab05/05-lab-materiale/iniziale/index.html", kind: "launch" },
        { label: "Apri Blog Vue", url: "../lab/lab05/05-lab-materiale/blog/index.html", kind: "launch" },
        { label: "Materiale (.zip)", url: "../lab/lab05/05-lab-materiale.zip", kind: "zip" },
        { label: "Soluzioni (.zip)", url: "../lab/lab05/05-lab-soluzioni.zip", kind: "zip" }
      ]
    },
    {
      id: "lab-06",
      title: "Lab 06 — Vue / JS & Componenti",
      subtitle: "FiltroArticoli component, router, viste e dati JSON",
      tags: ["vue", "js", "componenti", "json", "lab06"],
      needsServer: true,
      links: [
        { label: "Apri App Materiale", url: "../lab/lab06/06-lab-materiale/index.html", kind: "launch" },
        { label: "Materiale (.zip)", url: "../lab/lab06/06-lab-materiale.zip", kind: "zip" }
      ]
    },
    {
      id: "lab-07",
      title: "Lab 07 — PHP",
      subtitle: "Traccia e materiale iniziale lato server PHP (richiede XAMPP/PHP)",
      tags: ["php", "backend", "xampp", "lab07"],
      needsServer: true,
      links: [
        { label: "Traccia PDF", url: "../lab/lab07/07-lab-php.pdf", kind: "pdf" },
        { label: "Materiale (file)", url: "../lab/lab07/07-lab-materiale", kind: "file" }
      ]
    }
  ],

  exercises: [
    {
      id: "ex-html-tab",
      group: "HTML",
      title: "Esercizio 1 — Tabella HTML",
      tags: ["html", "tabelle", "esercizio"],
      links: [
        { label: "Apri Pagina HTML", url: "../HTML/esercizi/esercizio1_tabella.html", kind: "launch" }
      ]
    },
    {
      id: "ex-html-prep",
      group: "Preparazione Compito (2026)",
      title: "Preparazione Compito — HTML",
      tags: ["html", "esame", "compito"],
      links: [
        { label: "Apri Soluzione HTML", url: "../HTML/es - preparazione compito/arianna.palmucci@studio.unibo.it.html", kind: "launch" }
      ]
    },
    {
      id: "ex-css-prep",
      group: "Preparazione Compito (2026)",
      title: "Preparazione Compito — CSS",
      tags: ["css", "esame", "compito"],
      links: [
        { label: "Traccia Virtuale (HTML)", url: "../CSS/es - preparazione compito/81924-508499_2026_ Preparazione compito - Esercizio CSS _ Virtuale.html", kind: "launch" },
        { label: "Apri Soluzione", url: "../CSS/es - preparazione compito/esercizio_css/arianna.palmucci@studio.unibo.it.html", kind: "launch" },
        { label: "Soluzione alternativa", url: "../CSS/es - preparazione compito/esercizio_css_chatpgt/vostraemailunibo.html", kind: "launch" },
        { label: "Archivio (.zip)", url: "../CSS/es - preparazione compito/esercizio_css.zip", kind: "zip" }
      ]
    },
    {
      id: "ex-js-prep",
      group: "Preparazione Compito (2026)",
      title: "Preparazione Compito — JavaScript",
      tags: ["js", "javascript", "esame", "compito"],
      links: [
        { label: "Apri Esercizio HTML", url: "../programmazione/JS/es - preparazione compito/esercizio_js/esercizio_javascript.html", kind: "launch" },
        { label: "Script JS", url: "../programmazione/JS/es - preparazione compito/esercizio_js/arianna.palmucci@studio.unibo.it.js", kind: "file" },
        { label: "Video dimostrazione (.mkv)", url: "../programmazione/JS/es - preparazione compito/esercizio_js/dimostrazione.mkv", kind: "file" },
        { label: "Archivio (.zip)", url: "../programmazione/JS/es - preparazione compito/esercizio_js.zip", kind: "zip" }
      ]
    },
    {
      id: "ex-css-flexbox",
      group: "Esempi CSS & Flexbox",
      title: "Esempi Flexbox (10 demo chiave)",
      tags: ["css", "flexbox", "layout"],
      links: [
        { label: "Esempio Completo", url: "../CSS/risorse/esempi_flexbox/esempio_completo.html", kind: "launch" },
        { label: "Centering", url: "../CSS/risorse/esempi_flexbox/centering_10.html", kind: "launch" },
        { label: "Flex Direction", url: "../CSS/risorse/esempi_flexbox/flex_direction_03.html", kind: "launch" },
        { label: "Justify Content", url: "../CSS/risorse/esempi_flexbox/justify_content_04.html", kind: "launch" },
        { label: "Align Items", url: "../CSS/risorse/esempi_flexbox/align_items_05.html", kind: "launch" },
        { label: "Flex Wrap", url: "../CSS/risorse/esempi_flexbox/flex_wrap_06.html", kind: "launch" },
        { label: "Align Content", url: "../CSS/risorse/esempi_flexbox/align_content_07.html", kind: "launch" },
        { label: "Order", url: "../CSS/risorse/esempi_flexbox/order_08.html", kind: "launch" },
        { label: "Flex Grow", url: "../CSS/risorse/esempi_flexbox/flex_grow_12.html", kind: "launch" },
        { label: "Flex Shrink", url: "../CSS/risorse/esempi_flexbox/flex_shrink_13.html", kind: "launch" }
      ]
    },
    {
      id: "ex-css-1",
      group: "Esempi CSS & Flexbox",
      title: "Esempi CSS Base (Box Model, Position, Float)",
      tags: ["css", "selettori", "position", "float", "box model"],
      links: [
        { label: "Box Model", url: "../CSS/risorse/css-1-esempi/box model/00_esempio.html", kind: "launch" },
        { label: "Overflow", url: "../CSS/risorse/css-1-esempi/box model/01_overflow.html", kind: "launch" },
        { label: "Display", url: "../CSS/risorse/css-1-esempi/display/00_esempio.html", kind: "launch" },
        { label: "Position Fixed", url: "../CSS/risorse/css-1-esempi/position/01_fixed.html", kind: "launch" },
        { label: "Position Relative", url: "../CSS/risorse/css-1-esempi/position/02_relative.html", kind: "launch" },
        { label: "Position Absolute", url: "../CSS/risorse/css-1-esempi/position/03_absolute.html", kind: "launch" },
        { label: "Z-Index", url: "../CSS/risorse/css-1-esempi/position/04_zindex.html", kind: "launch" },
        { label: "Float Clear", url: "../CSS/risorse/css-1-esempi/float/04_clear.html", kind: "launch" },
        { label: "Layout Border", url: "../CSS/risorse/css-1-esempi/layout/03_layout_border.html", kind: "launch" }
      ]
    },
    {
      id: "ex-css-2",
      group: "Esempi CSS & Flexbox",
      title: "Esempi CSS Media Query & Animazioni",
      tags: ["css", "media query", "responsive", "transition", "animation"],
      links: [
        { label: "Layout Media Query", url: "../CSS/risorse/8_css2_esempi/layout media query/00_layout.html", kind: "launch" },
        { label: "Print CSS", url: "../CSS/risorse/8_css2_esempi/layout media query/01_print.html", kind: "launch" },
        { label: "Viewport OK", url: "../CSS/risorse/8_css2_esempi/layout media query/02_viewport_ok.html", kind: "launch" },
        { label: "Progressive Enhancement", url: "../CSS/risorse/8_css2_esempi/layout media query/04_progressive_enhancement.html", kind: "launch" },
        { label: "Transition", url: "../CSS/risorse/8_css2_esempi/transition/00_transition.html", kind: "launch" },
        { label: "Animation", url: "../CSS/risorse/8_css2_esempi/transition/01_animation.html", kind: "launch" },
        { label: "Animation Advanced", url: "../CSS/risorse/8_css2_esempi/transition/02_animation-advanced.html", kind: "launch" }
      ]
    }
  ],

  quizzes: [
    {
      id: "qz-arch",
      group: "Quiz Teoria",
      title: "Architettura Web",
      tags: ["quiz", "architettura", "teoria"],
      images: [
        "../quiz/quiz-architettura/quiz-architettura-1.png",
        "../quiz/quiz-architettura/quiz-architettura-2.png"
      ]
    },
    {
      id: "qz-html-intro",
      group: "Quiz Teoria",
      title: "HTML Introduzione",
      tags: ["quiz", "html", "teoria"],
      images: [
        "../quiz/quiz.html-intro-1.png"
      ]
    },
    {
      id: "qz-html-struttura",
      group: "Quiz Teoria",
      title: "HTML Struttura & Multimedia",
      tags: ["quiz", "html", "multimedia", "teoria"],
      images: [
        "../quiz/quiz-html-struttura-multimedia/quiz-html-struttura-multimedia-1.jpeg",
        "../quiz/quiz-html-struttura-multimedia/quiz-html-struttura-multimedia-2.jpeg",
        "../quiz/quiz-html-struttura-multimedia/quiz-html-struttura-multimedia-3.jpeg"
      ]
    },
    {
      id: "qz-html-tabelle",
      group: "Quiz Teoria",
      title: "HTML Link, Tabelle & Liste",
      tags: ["quiz", "html", "tabelle", "liste", "teoria"],
      images: [
        "../quiz/quiz-HTML-link-tabelle-liste/quiz-HTML-link-tabelle-liste-1.png",
        "../quiz/quiz-HTML-link-tabelle-liste/quiz-HTML-link-tabelle-liste-2.png"
      ]
    },
    {
      id: "qz-html-form",
      group: "Quiz Teoria",
      title: "HTML Form & Validazione Codice",
      tags: ["quiz", "html", "form", "validazione", "teoria"],
      images: [
        "../quiz/quiz-HTML-form-validazionecodice/quiz-HTML-form-validazionecodice-1.png",
        "../quiz/quiz-HTML-form-validazionecodice/quiz-HTML-form-validazionecodice-2.png",
        "../quiz/quiz-HTML-form-validazionecodice/quiz-HTML-form-validazionecodice-3.jpg"
      ]
    },
    {
      id: "qz-css-box",
      group: "Quiz Teoria",
      title: "CSS Sintassi, Box Model & Flexbox",
      tags: ["quiz", "css", "box model", "flexbox", "teoria"],
      images: [
        "../quiz/quiz-CSS-sintassi, box model, flexbox/quiz-CSS-sintassi, box model, flexbox-1.png",
        "../quiz/quiz-CSS-sintassi, box model, flexbox/quiz-CSS-sintassi, box model, flexbox-2.png"
      ]
    },
    {
      id: "qz-css-vis",
      group: "Quiz Teoria",
      title: "CSS Visual Effects & Responsiveness",
      tags: ["quiz", "css", "responsive", "teoria"],
      images: [
        "../quiz/quiz-CSSvisual-effect-responsiveness/quiz-CSSvisual-effect-responsiveness-1.png",
        "../quiz/quiz-CSSvisual-effect-responsiveness/quiz-CSSvisual-effect-responsiveness-2.png"
      ]
    },
    {
      id: "qz-js-sintassi",
      group: "Quiz Teoria",
      title: "JS Sintassi e Concetti Principali",
      tags: ["quiz", "js", "javascript", "teoria"],
      images: [
        "../quiz/quiz-js-sintassi e concetti principali-1.jpeg",
        "../quiz/quiz-js-sintassi e concetti principali-2.jpeg"
      ]
    },
    {
      id: "qz-dom",
      group: "Quiz Teoria",
      title: "DOM, Eventi & Validazione",
      tags: ["quiz", "js", "dom", "eventi", "teoria"],
      images: [
        "../quiz/quiz-DOM-eventi-validazione/Screenshot 2026-10-23 alle 10.41.27.png",
        "../quiz/quiz-DOM-eventi-validazione/Screenshot 2026-10-23 alle 10.51.50.png"
      ]
    },
    {
      id: "qz-design",
      group: "Quiz Teoria",
      title: "Web Design",
      tags: ["quiz", "design", "teoria"],
      images: [
        "../quiz/quiz-design/Screenshot 2026-11-12 alle 19.43.16.png",
        "../quiz/quiz-design/Screenshot 2026-11-12 alle 19.44.33.png",
        "../quiz/quiz-design/Screenshot 2026-11-12 alle 19.45.22.png"
      ]
    },
    {
      id: "qz-a11y",
      group: "Quiz Teoria",
      title: "Accessibilità Web",
      tags: ["quiz", "accessibilità", "teoria"],
      images: [
        "../quiz/quiz-accessibilità.png"
      ]
    },
    {
      id: "qz-ux",
      group: "Quiz Teoria",
      title: "Usabilità & UX",
      tags: ["quiz", "ux", "usabilità", "teoria"],
      images: [
        "../quiz/quiz-usabilità-UX/Screenshot 2026-12-01 alle 19.41.20.png",
        "../quiz/quiz-usabilità-UX/Screenshot 2026-12-01 alle 19.41.29.png"
      ]
    },
    {
      id: "qz-lab1",
      group: "Quiz Laboratori",
      title: "Quiz Lab 1",
      tags: ["quiz", "lab01"],
      images: [
        "../quiz/quiz-lab1/Screenshot 2026-10-02 alle 13.55.28.png",
        "../quiz/quiz-lab1/Screenshot 2026-10-02 alle 13.55.33.png",
        "../quiz/quiz-lab1/Screenshot 2026-10-02 alle 13.58.01.png"
      ]
    },
    {
      id: "qz-lab2",
      group: "Quiz Laboratori",
      title: "Quiz Lab 2",
      tags: ["quiz", "lab02"],
      images: [
        "../quiz/quiz-lab2/IMG_1041.PNG",
        "../quiz/quiz-lab2/IMG_1043.PNG",
        "../quiz/quiz-lab2/IMG_1045.PNG"
      ]
    },
    {
      id: "qz-lab3",
      group: "Quiz Laboratori",
      title: "Quiz Lab 3",
      tags: ["quiz", "lab03"],
      images: [
        "../quiz/quiz-lab3/Screenshot 2026-10-23 alle 10.55.34.png",
        "../quiz/quiz-lab3/Screenshot 2026-10-23 alle 10.58.22.png"
      ]
    },
    {
      id: "qz-lab5",
      group: "Quiz Laboratori",
      title: "Quiz Lab 5",
      tags: ["quiz", "lab05"],
      images: [
        "../quiz/quiz-lab5/Screenshot 2026-11-06 alle 10.30.23.png",
        "../quiz/quiz-lab5/Screenshot 2026-11-06 alle 10.31.19.png",
        "../quiz/quiz-lab5/Screenshot 2026-11-06 alle 10.32.22.png",
        "../quiz/quiz-lab5/Screenshot 2026-11-06 alle 10.33.05.png",
        "../quiz/quiz-lab5/Screenshot 2026-11-06 alle 10.33.47.png"
      ]
    },
    {
      id: "qz-lab6",
      group: "Quiz Laboratori",
      title: "Quiz Lab 6",
      tags: ["quiz", "lab06"],
      images: [
        "../quiz/quiz-lab6/Screenshot 2026-11-13 alle 10.19.05.png",
        "../quiz/quiz-lab6/Screenshot 2026-11-13 alle 10.19.37.png"
      ]
    }
  ],

  project: [
    {
      id: "proj-spec",
      title: "Specifiche del Progetto",
      description: "Requisiti ufficiali per il progetto d'esame di Tecnologie Web.",
      tags: ["progetto", "specifiche", "esame"],
      links: [
        { label: "Apri Specifiche PDF", url: "../specifiche_progetto.pdf", kind: "pdf" }
      ]
    },
    {
      id: "proj-relazione",
      title: "Esempio di Relazione",
      description: "Template/esempio di relazione finale da consegnare per il progetto.",
      tags: ["progetto", "relazione", "esempio"],
      links: [
        { label: "Apri Esempio PDF", url: "../progetto/esempio-relazione.pdf", kind: "pdf" }
      ]
    }
  ],

  archive2526: [
    {
      id: "arc-panopto",
      group: "Archivio 25-26",
      title: "Indice Lezioni Panopto 25-26",
      tags: ["panopto", "registrazioni", "25-26"],
      links: [
        { label: "Apri Pagina Panopto", url: "../tecnologie web 25-26/Tecnologie Web 25-26 Panopto.html", kind: "launch" }
      ]
    },
    {
      id: "arc-sim",
      group: "Archivio 25-26 — Esami & Simulazioni",
      title: "Simulazione Compito & Compiti Anni Precedenti",
      tags: ["simulazione", "compiti", "esame", "25-26"],
      links: [
        { label: "Simulazione Compito (.zip)", url: "../tecnologie web 25-26/lab/simulazione/compito.zip", kind: "zip" },
        { label: "Soluzione Simulazione (.zip)", url: "../tecnologie web 25-26/lab/simulazione/simulazione_compito_soluzione.zip", kind: "zip" },
        { label: "Compiti Anni Precedenti (.zip)", url: "../tecnologie web 25-26/lab/esercizi/compiti_anni_precedenti.zip", kind: "zip" },
        { label: "README DB (.txt)", url: "../tecnologie web 25-26/lab/esercizi/README_DB.txt", kind: "file" }
      ]
    },
    {
      id: "arc-es",
      group: "Archivio 25-26 — Esami & Simulazioni",
      title: "Esercizi Preparazione Compito (25-26)",
      tags: ["esercizi", "html", "css", "js", "php", "25-26"],
      links: [
        { label: "Es. HTML (Virtuale)", url: "../tecnologie web 25-26/lab/esercizi/es - html/Preparazione compito - Esercizio HTML _ Virtuale.html", kind: "launch" },
        { label: "Es. CSS (Virtuale)", url: "../tecnologie web 25-26/lab/esercizi/es - css/Preparazione compito - Esercizio CSS _ Virtuale.html", kind: "launch" },
        { label: "Es. JS (Virtuale)", url: "../tecnologie web 25-26/lab/esercizi/es - js/Preparazione compito - Esercizio Javascript _ Virtuale.html", kind: "launch" },
        { label: "Es. PHP (Virtuale)", url: "../tecnologie web 25-26/lab/esercizi/es - php/Preparazione compito - Esercizio PHP _ Virtuale.html", kind: "launch" },
        { label: "Domanda Teoria (Virtuale)", url: "../tecnologie web 25-26/lab/esercizi/es - domanda/Preparazione compito - Domanda _ Virtuale.html", kind: "launch" }
      ]
    },
    {
      id: "arc-teoria-extra",
      group: "Archivio 25-26 — Teoria & Extra",
      title: "Approfondimenti Teoria 25-26 (Bootstrap, PHP, Colore, Testo)",
      tags: ["teoria", "bootstrap", "php", "colore", "testo", "25-26"],
      links: [
        { label: "Bootstrap PDF", url: "../tecnologie web 25-26/teoria/css/13_boostrap.pdf", kind: "pdf" },
        { label: "PHP Intro PDF", url: "../tecnologie web 25-26/teoria/programmazione/9_php_intro.pdf", kind: "pdf" },
        { label: "PHP Sintassi PDF", url: "../tecnologie web 25-26/teoria/programmazione/10_php_sintassi.pdf", kind: "pdf" },
        { label: "PHP Completamento PDF", url: "../tecnologie web 25-26/teoria/programmazione/10_php_completamento.pdf", kind: "pdf" },
        { label: "Esempi PHP (.zip)", url: "../tecnologie web 25-26/teoria/programmazione/esempi php.zip", kind: "zip" },
        { label: "Approfondimento Colore PDF", url: "../tecnologie web 25-26/teoria/design/approfondimento-colore.pdf", kind: "pdf" },
        { label: "Approfondimento Testo PDF", url: "../tecnologie web 25-26/teoria/design/approfondimento-testo.pdf", kind: "pdf" },
        { label: "Conclusioni Corso PDF", url: "../tecnologie web 25-26/teoria/intro/conclusioni.pdf", kind: "pdf" }
      ]
    },
    {
      id: "arc-labs",
      group: "Archivio 25-26 — Lab 1–8",
      title: "Tracce PDF Lab 1–8 (25-26)",
      tags: ["lab", "php", "ajax", "bootstrap", "25-26"],
      links: [
        { label: "Lab 1 HTML", url: "../tecnologie web 25-26/lab/lab1/01-lab-html.pdf", kind: "pdf" },
        { label: "Lab 2 CSS", url: "../tecnologie web 25-26/lab/lab2/02-lab-css.pdf", kind: "pdf" },
        { label: "Lab 3 PHP", url: "../tecnologie web 25-26/lab/lab3/03-lab-php.pdf", kind: "pdf" },
        { label: "Lab 4 PHP", url: "../tecnologie web 25-26/lab/lab4/04-lab-php.pdf", kind: "pdf" },
        { label: "Lab 5 Bootstrap", url: "../tecnologie web 25-26/lab/lab5/05-lab-bootstrap.pdf", kind: "pdf" },
        { label: "Lab 6 PHP", url: "../tecnologie web 25-26/lab/lab6/06-lab-php.pdf", kind: "pdf" },
        { label: "Lab 7 JS", url: "../tecnologie web 25-26/lab/lab7/07-lab-javascript.pdf", kind: "pdf" },
        { label: "Lab 8 PHP & AJAX", url: "../tecnologie web 25-26/lab/lab8/08-lab-php-ajax.pdf", kind: "pdf" }
      ]
    }
  ],

  tools: [
    {
      title: "Checklist validazione (da importanti.txt)",
      items: [
        { label: "W3C Markup Validator", url: "https://validator.w3.org/" },
        { label: "W3C CSS Validator", url: "https://jigsaw.w3.org/css-validator/" },
        { label: "MAUVE++ 2.1 (Accessibilità)", url: "https://mauve.isti.cnr.it/" },
        { label: "DevTools: Network → Disable cache", url: null }
      ]
    },
    {
      title: "Riferimenti Fondamenti (da link.txt)",
      items: [
        { label: "W3C Web Architecture Vol. 1", url: "https://www.w3.org/TR/2004/REC-webarch-20041215/" },
        { label: "Tim Berners-Lee: How It All Started", url: "https://www.w3.org/2004/Talks/w3c10-HowItAllStarted/" },
        { label: "Jakob Nielsen: History of Hypertext", url: "https://www.nngroup.com/articles/hypertext-history/" }
      ]
    }
  ]
};
