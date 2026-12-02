const form = document.querySelector("form");
const username = document.querySelector("#username");
const password = document.querySelector("#password");

// Creazione dinamica dei messaggi di errore e conferma
const erroreUsername = document.createElement("span");
const errorePassword = document.createElement("span");
const messaggio = document.createElement("p");

username.insertAdjacentElement("afterend", erroreUsername);
password.insertAdjacentElement("afterend", errorePassword);
form.insertAdjacentElement("afterend", messaggio);

// Stili dei messaggi
erroreUsername.style.color = "red";
errorePassword.style.color = "red";
erroreUsername.style.display = "block";
errorePassword.style.display = "block";
messaggio.style.color = "green";

// Gestione del submit
form.addEventListener("submit", (event) => {
    event.preventDefault();

    // Pulizia dei messaggi precedenti
    erroreUsername.textContent = "";
    errorePassword.textContent = "";
    messaggio.textContent = "";

    let valido = true;

    // Validazione username
    const valoreUsername = username.value.trim();
    if (valoreUsername === "") {
        erroreUsername.textContent = "Username obbligatorio.";
        valido = false;
    } else if (valoreUsername.length < 3) {
        erroreUsername.textContent = "Lo username deve contenere almeno 3 caratteri.";
        valido = false;
    }

    // Validazione password
    const valorePassword = password.value;
    if (valorePassword === "") {
        errorePassword.textContent = "Password obbligatoria.";
        valido = false;
    } else if (valorePassword.length < 8) {
        errorePassword.textContent = "La password deve contenere almeno 8 caratteri.";
        valido = false;
    }

    // Conferma se tutto è valido
    if (valido) {
        messaggio.textContent = "Dati validi! Login effettuato con successo.";
    }
});
