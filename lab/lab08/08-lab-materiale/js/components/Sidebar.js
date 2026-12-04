// per trasformare i campi del DB in quelli usati dal template (id, titolo, immagine)
import { richiestaAPI, modifiche, adattaArticolo } from '../data.js';

export const Sidebar = {
    data() {
        return {
            articoli: [],
            categorie: [],
            errore: '',
            versione: modifiche
        };
    },
    watch: {
        versione: { immediate: true, handler: 'carica' }
    },
    methods: {
        async carica() {
            /* TODO */
            // azzera errori precedenti 
            this.errore = '';
            try {
                // esegue le due richieste GET in parallelo e aspetta che entrambe finiscano
                const [articoli, categorie] = await Promise.all([
                    richiestaAPI('articoli/casuali'),
                    richiestaAPI('categorie')
                ]);
                // adatta ogni articolo dal formato API (titoloarticolo, imgarticolo...) al formato Vue (titolo, immagine...)
                this.articoli = articoli.map(adattaArticolo);
                // salva l'elenco delle categorie così com'è
                this.categorie = categorie;
            } catch (e) {
                this.errore = e.message;
            }
        }
    },
    template: `
        <aside>
            <p v-if="errore" class="errore">{{ errore }}</p>
            <section>
                <h2>Articoli casuali</h2>
                <ul class="popular-posts">
                    <li v-for="a in articoli" :key="a.id">
                        <img :src="a.immagine" alt="">
                        <router-link :to="'/articolo/' + a.id">{{ a.titolo }}</router-link>
                    </li>
                </ul>
            </section>
            <section>
                <h2>Categorie</h2>
                <ul>
                    <li v-for="c in categorie" :key="c.idcategoria">
                        <router-link :to="'/categoria/' + c.nomecategoria">{{ c.nomecategoria }}</router-link>
                    </li>
                </ul>
            </section>
        </aside>
    `
};
