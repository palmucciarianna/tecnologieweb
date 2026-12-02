// Esercizio autonomo: completare il componente con props, emits e direttive Vue.
export const FiltroArticoli = {
    // TODO: dichiarare le props ricerca e ordinamento

    // TODO: dichiarare gli eventi update:ricerca e update:ordinamento

    template: `
        <div class="filtri" role="search" aria-label="Filtri articoli">
            <label>Cerca
                <input type="search" placeholder="Titolo, testo o autore">
            </label>
            <label>Ordina
                <select>
                    <option value="recenti">Più recenti</option>
                    <option value="titolo">Titolo (A-Z)</option>
                </select>
            </label>
        </div>
    `
};
