<?php
class AuthController {
    private $repository;

    public function __construct($repository) {
        $this->repository = $repository;
    }

    public function login() {
        /* TODO */
        // legge body JSON della richiesta e lo decodifica in un array associativo
        $data = json_decode(file_get_contents("php://input"), true);
        // controlla che body sia valido e che username e password siano stringhe non vuote
        if (!is_array($data) || !is_string($data["username"] ?? NULL) || !is_string($data["password"] ?? NULL) || trim($data["username"]) === '' || $data["password"] === '') {
            // se i dati mancano o non sono validi -> errore 400 (Bad Request)
            ResponseHelper::error('Credenziali non valide', 400);
            return;
        }
        // verifica username e password nel database tramite il repository e salva il risultato in $user
        $user = $this->repository->authenticate(trim($data["username"]), $data["password"]);
        // se non esiste alcun autore attivo con quelle credenziali, risponde con 401 (Unauthorized)
        if (!$user) {
            ResponseHelper::error('Credenziali non valide', 401);
            return;
        }
        // rigenera l'ID di sessione per sicurezza (previene session fixation)
        session_regenerate_id(true);
        // salva i dati dell'autore autenticato nella sessione PHP
        $_SESSION["autore"] = $user;
        // restituisce al client i dati dell'autore in JSON (status 200 OK)
        // qui il login è completo
        ResponseHelper::json($user);
        return;
    }

    public function session() {
        ResponseHelper::json($_SESSION['autore'] ?? null);
    }

    public function logout() {
        $_SESSION = [];
        session_destroy();
        http_response_code(204);
    }
}
