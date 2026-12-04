# Lab 8: Blog Vue.js + API REST PHP & Autenticazione

Progetto completo del blog con frontend **Vue 3** (`index.html`, `js/`) e backend **API REST PHP + MySQLi** (`api/index.php`, `controllers/`, `repositories/`).

---

**Routing:** lato backend è [`api/index.php`](api/index.php) a smistare le richieste verso i controller in base a metodo HTTP ed endpoint (lato frontend se ne occupa [`js/router.js`](js/router.js)).

**Nota Vue:** nei `methods` dei componenti ricordati sempre di usare `this.` per accedere a dati e router (es. `this.$router.push(...)`, `this.errore`).

---

## Come avviare il progetto
1. Avvia **Apache** e **MySQL** da **XAMPP**.
2. Se non l'hai già fatto nel lab precedente, importa in **phpMyAdmin** (in quest'ordine):
   - `database/creazione_db.sql`
   - `database/inserisci_dati.sql`
3. Controlla la connessione in `config/database.php` (host `localhost`, utente `root`, password vuota, database `blogtw` — su Mac con XAMPP, se dà errore di connessione, aggiungi la porta `3306` o usa `127.0.0.1`).
4. Apri nel browser:
   - Frontend: `http://localhost/tecweb/08-lab-materiale/`
   - Test API: `http://localhost/tecweb/08-lab-materiale/api/articoli`

---

## Cosa c'è da fare (`/* TODO */`)

### Backend (PHP)
- **`repositories/AuthorRepository.php`** → `authenticate($username, $password)`: cercare l'autore attivo nel DB e verificare le credenziali.
- **`controllers/AuthController.php`** → `login()`: leggere il body JSON, validare i campi, autenticare l'utente, salvare l'autore in `$_SESSION['autore']` e rispondere con JSON (o errore `400`/`401`).

### Frontend (Vue 3 / JS)
- **`js/auth.js`** → `login(username, password)` e `logout()`: chiamare `POST /api/login` e `POST /api/logout` aggiornando `auth.utente`.
- **`js/views/Login.js`** → `invia()`: chiamare `login(...)`, mostrare la conferma e fare redirect (es. verso `/gestione`).
- **`js/app.js`** → `esci()`: chiamare `logout()`, gestire eventuali errori e fare redirect.
- **`js/components/Sidebar.js`** → `carica()`: caricare articoli casuali (`articoli/casuali`) e categorie (`categorie`).
- **`js/views/GestioneArticoli.js`** → `elimina(a)`: chiamare `DELETE /api/articoli/{id}`, aggiornare la lista e incrementare `modifiche.value`.
