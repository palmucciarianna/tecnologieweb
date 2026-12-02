const jsonAutori = `[
    {
        "nome": "Gino",
        "cognome": "Pino",
        "email": "gino.pino@blogtw.com",
        "argomenti": "HTML, CSS, JavaScript"
    },
    {
        "nome": "Cippa",
        "cognome": "Lippa",
        "email": "cippa.lippa@blogtw.com",
        "argomenti": "PHP"
    },
    {
        "nome": "Mario",
        "cognome": "Rossi",
        "email": "mario.rossi@blogtw.com",
        "argomenti": "HTML, CSS, Accessibilità"
    },
    {
        "nome": "Anna",
        "cognome": "Bianchi",
        "email": "anna.bianchi@blogtw.com",
        "argomenti": "Vue.js, JavaScript, CSS"
    }
]`;

class Autore {
    constructor(nome, cognome, email, argomenti){
        this.nome = nome;
        this.cognome = cognome;
        this.email = email;
        this.argomenti = argomenti;
    }

    getNomeCompleto() {
        return this.nome + " " + this.cognome;
    }

    toConsole(){
        console.log("Nome: " + this.getNomeCompleto());
        console.log("Email: " + this.email);
        console.log("Argomenti: " + this.argomenti);
    }

    toDOM(){
        const tr = document.createElement("tr");

        const nome = document.createElement("th");
        nome.scope = "row";
        nome.textContent = this.getNomeCompleto();

        const email = document.createElement("td");
        email.textContent = this.email;

        const argomenti = document.createElement("td");
        argomenti.textContent = this.argomenti;

        tr.append(nome, email, argomenti);

        return tr;
    }
}

class Autori {
    constructor(autori){
        this.autori = autori;
    }

    toConsole(){
        this.autori.forEach(autore => {
            autore.toConsole();
        });
    }

    toDOM(){
        const table = document.createElement("table");

        const caption = document.createElement("caption");
        caption.textContent = "Autori del blog";

        const thead = document.createElement("thead");
        const intestazione = document.createElement("tr");

        const colonne = [
            "Nome e cognome",
            "Email",
            "Argomenti"
        ];

        colonne.forEach(colonna => {
            const th = document.createElement("th");
            th.scope = "col";
            th.textContent = colonna;
            intestazione.append(th);
        });

        thead.append(intestazione);

        const tbody = document.createElement("tbody");

        this.autori.forEach(autore => {
            tbody.append(autore.toDOM());
        });

        table.append(caption, thead, tbody);

        return table;
    }
}

// parsing autori dal JSON
const dati = JSON.parse(jsonAutori);

// conversione in istanze della classe Autore
const elencoAutori = dati.map(a => new Autore(
    a.nome,
    a.cognome,
    a.email,
    a.argomenti
));

// creazione della collezione
const autori = new Autori(elencoAutori);

// Stampa nella console
autori.toConsole();

// generazione della tabella
const contenitore = document.querySelector("main > section");
// contenitore.append(autori.toDOM());
contenitore.replaceChildren(autori.toDOM()); // per sostituire la vecchia tabella con quella 4 autori