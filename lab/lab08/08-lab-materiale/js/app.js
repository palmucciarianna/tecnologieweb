import { router } from './router.js';
import { auth, ripristinaSessione, logout } from './auth.js';
import { Sidebar } from './components/Sidebar.js';

try {
    await ripristinaSessione();
} catch (e) {
    console.error(e);
}

const app = Vue.createApp({
    components: { Sidebar },
    data() {
        return {
            auth,
            errore: ''
        };
    },
    methods: {
        async esci() {
            /* TODO */
            // azzera eventuali errori precedenti prima di tentare il logout
            this.errore = '';
            try {
                // chiama POST /api/logout tramite auth.js e azzera auth.utente
                await logout();
                // torna alla home dopo la disconnessione (ricorda this. nei methods!)
                this.$router.push('/');
            } catch (e) {
                // mostra l'eventuale messaggio di errore nel paragrafo sopra il layout
                this.errore = e.message;
            }
        }
    }
});
app.use(router); // accessibile ovunque
app.mount('#app');
