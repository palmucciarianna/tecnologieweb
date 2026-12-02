const app = Vue.createApp(
    {
        data(){
            return {
                messaggio: "prova testo"
            }
        },
        methods: {
            maiuscolo(){
                this.messaggio = this.messaggio.toUpperCase();
            },
            minuscolo(){
                this.messaggio = this.messaggio.toLowerCase();
            },
            sposta(){
                this.messaggio = this.messaggio.slice(5) + this.messaggio.slice(0, 5);
            }
        }
    }
);
app.mount("#app")