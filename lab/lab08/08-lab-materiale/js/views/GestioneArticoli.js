import { caricaArticoli, richiestaAPI, modifiche } from '../data.js';
import { auth } from '../auth.js';
export const GestioneArticoli = {
    data() {
        return {
            articoli: [],
            errore: '',
            caricamento: true,
            occupato: false
        };
    },
    async mounted() {
        await this.carica();
    },
    methods: {
        async carica() {
            this.caricamento = true;
            try {
                const articoli = await caricaArticoli();
                this.articoli = articoli.filter(a => a.idautore === Number(auth.utente?.idautore));
            } catch (e) {
                this.errore = e.message;
            } finally {
                this.caricamento = false;
            }
        },
        async elimina(a) {
            /* TODO */
            // azzera errori precedenti 
            this.errore = '';
            try {
                // invia DELETE /api/articoli/{id} al server (risponde 204 No Content se eliminato)
                await richiestaAPI('articoli/' + a.id, { method: 'DELETE' });
                // rimuove subito l'articolo eliminato dall'array locale 
                // senza dover ricaricare tutta la pagina
                this.articoli = this.articoli.filter(x => x.id !== a.id);
                // incrementa il contatore reattivo 
                // così il watcher di Sidebar.js ricarica articoli casuali e categorie
                modifiche.value++;
            } catch (e) {
                this.errore = e.message;
            } finally {
                // riabilita i pulsanti in ogni caso (sia successo che errore)
                this.occupato = false;
            }
        }
    },
    template: `
        <h2>I miei articoli</h2>
        <router-link to="/gestione/nuovo">Nuovo articolo</router-link>
        <p v-if="errore" class="errore" role="alert">{{ errore }}</p>
        <p v-if="caricamento">Caricamento...</p>
        <p v-else-if="!articoli.length">Nessun articolo.</p>
        <article v-for="a in articoli" :key="a.id">
            <h3>{{ a.titolo }}</h3>
            <p>{{ a.data }} | {{ a.categorie.join(', ') }}</p>
            <router-link :to="'/gestione/modifica/' + a.id">Modifica</router-link>
            <button :disabled="occupato" @click="elimina(a)">Elimina</button>
        </article>
    `
};
