
console.log("Hello World");

// Selezione degli elementi del DOM
const messaggio = document.querySelector("#messaggio");
const btnMaiuscolo = document.querySelector("#maiuscolo");
const btnMinuscolo = document.querySelector("#minuscolo");
const btnSposta = document.querySelector("#sposta");

// Confronto tra innerHTML e innerText
console.log("innerHTML:", messaggio.innerHTML);
console.log("innerText:", messaggio.innerText);

// Pulsante Maiuscolo
btnMaiuscolo.addEventListener("click", () => {
    messaggio.innerText = messaggio.innerText.toUpperCase();
});

// Pulsante Minuscolo
btnMinuscolo.addEventListener("click", () => {
    messaggio.innerText = messaggio.innerText.toLowerCase();
});

// Pulsante Sposta
btnSposta.addEventListener("click", () => {
    const testo = messaggio.innerText;

    if (testo.length >= 5) {
        const primaParte = testo.substring(0, 5);
        const secondaParte = testo.substring(5);

        messaggio.innerText = secondaParte + primaParte;
    }
});
