// !!! -> per mantenere strong e tutte le altre funzionalità invariate
// eliminando tutto quello che c'è in script.js e mettendo solo il codice sotto
const messaggio = document.querySelector("#messaggio");

function cambiaTesto(trasforma) {
  const walker = document.createTreeWalker(messaggio, NodeFilter.SHOW_TEXT);

  let nodo;
  while ((nodo = walker.nextNode())) {
    nodo.nodeValue = trasforma(nodo.nodeValue);
  }
}

document.querySelector("#maiuscolo").addEventListener("click", () => {
  cambiaTesto((testo) => testo.toUpperCase());
});

document.querySelector("#minuscolo").addEventListener("click", () => {
  cambiaTesto((testo) => testo.toLowerCase());
});

document.querySelector("#sposta").addEventListener("click", () => {
  const walker = document.createTreeWalker(messaggio, NodeFilter.SHOW_TEXT);

  let rimasti = 5;
  let nodo;
  let ultimoNodo = null;

  while ((nodo = walker.nextNode())) {
    ultimoNodo = nodo;
    if (rimasti <= nodo.length) {
      break;
    }
    rimasti -= nodo.length;
  }

  if (ultimoNodo === null) {
    return;
  }

  const intervallo = document.createRange();
  intervallo.setStart(messaggio, 0);
  intervallo.setEnd(ultimoNodo, Math.min(rimasti, ultimoNodo.length));

  messaggio.append(intervallo.extractContents());
});
