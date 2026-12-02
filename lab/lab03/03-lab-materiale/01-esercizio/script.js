console.log("Hello world!");

const messaggio = document.querySelector("p");
console.log(messaggio.innerText);
console.log(messaggio.innerHTML);

// querySelector per selezionare il bottone con id "maiuscolo" e aggiungere un event listener per il click
// se gli metto "button" prende il pirmo
// non può essere button:first-child, perchè prima c'è un h1, quindi non è il primo figlio
// funziona solo se metto button:first-of-type, perché prende il primo button, indipendentemente da quanti altri elementi ci siano prima
document.querySelector("button").addEventListener("click", () => {
  // messaggio.innerText.toUpperCase(); -> restituisce solo una nuova (immutabile), non cambia quella di origine
  // quindi creo una nuova e la assegno a quella di origine
  messaggio.innerText = messaggio.innerText.toUpperCase();
});

// per tutti i bottoni -> querySelectorAll ma return diverso (collection)
// oppure -> document.querySelector("button:nth-child(4)")
document.querySelectorAll("button")[1].addEventListener("click", () => {
  messaggio.innerText = messaggio.innerText.toLowerCase();
});

document.querySelector("#sposta").addEventListener("click", () => {
  // opzione 1:
  // messaggio.style.position = "absolute";
  // messaggio.style.left = Math.floor(Math.random() * (window.innerWidth - messaggio.offsetWidth)) + "px";
  // messaggio.style.top = Math.floor(Math.random() * (window.innerHeight - messaggio.offsetHeight)) + "px";

  // opzione 2:
  const primaParte = messaggio.innerHTML.substring(0, 5);
  const secondaParte = messaggio.innerHTML.substring(5);
  messaggio.innerHTML = secondaParte + primaParte;

  // risolvere la cosa degli spazi bianchi -> quando facendo spostamento è alla fine li toglie
  // uso innerHTML invece di innerText, così mantiene gli spazi bianchi
});
