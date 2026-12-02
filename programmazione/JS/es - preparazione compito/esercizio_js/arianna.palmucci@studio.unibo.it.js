// seleziona immagini
const immagini = document.querySelectorAll(".slider-image img");

// metti corrente prima immagine
immagini[0].classList.add("current");

// nascondi quelle dopo il 2
immagini.forEach((immagine, indice) => {
    if (indice >= 2) {
        immagine.style.display = "none";
    }
});

immagini.forEach(
    (immagine, indice) => {
        // al click controlla
        immagine.addEventListener("click", () => {
            if(immagine.classList.contains("current")){
                // do nothing
                return;
            } else {
                // metti a current
                immagini.forEach((img) => {
                    img.classList.remove("current");
                });
                immagine.classList.add("current");
                // aggiorna le immagini
                aggiornaImmagini(indice);
            }
        });
    }
)

function aggiornaImmagini(indiceCorrente){
    immagini.forEach((immagine, indice) => {
        if (
            // indice img è tra quello precedente e quello successivo all'img corrente
            indice >= indiceCorrente - 1 &&
            indice <= indiceCorrente + 1
        ) {
            // visualizza
            immagine.style.display = "";
        } else {
            immagine.style.display = "none";
        }
    });
}