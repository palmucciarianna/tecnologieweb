<?php
class AuthorRepository {
    private $db;

    public function __construct($db) {
        $this->db = $db;
    }

    public function authenticate($username, $password) {
        // Solo per il laboratorio: in produzione usare password_hash e password_verify.

        /* TODO */ // per recuperare autore
        // prepara la query per cercare un autore attivo con username e password corrispondenti 
        // (senza restituire la password)
        $stmt = $this->db->prepare("SELECT idautore, nome, username
        FROM autore WHERE username = ? AND password = ? AND attivo = 1");
        // collega i due parametri stringa (?, ?) a $username e $password
        $stmt->bind_param("ss", $username, $password);
        // esegue la prepared statement sul database
        $stmt->execute();
        // estrae la riga trovata come array associativo (oppure null se non trovata)
        $row = $stmt->get_result()->fetch_assoc();
        // chiude lo statement per liberare le risorse
        $stmt->close();
        // restituisce i dati dell'autore o null
        return $row;
    }

    public function getAll() {
        $result = $this->db->query('SELECT idautore, nome, username FROM autore WHERE attivo = 1 ORDER BY nome');
        return $result->fetch_all(MYSQLI_ASSOC);
    }
}
