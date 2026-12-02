# Tecnologie Web — a.a. 2026/2027 (6 CFU)

Repository personale con slide di teoria, laboratori, esercizi di preparazione al compito, quiz, specifiche di progetto e archivio del corso 25-26.

---

## Come accedere al sito (Course Hub)

Tutto il materiale è navigabile da un'unica interfaccia web nella cartella [`site/`](site/index.html).

### Opzione consigliata (server locale — supporta tutti i lab)
I laboratori con `fetch()`, JSON o Vue (`lab04`–`lab06`) richiedono HTTP invece di `file://` per evitare blocchi CORS.

Dalla cartella principale `tecnologieweb/`:

```bash
python3 -m http.server 8000
```

Poi apri nel browser:

```text
http://localhost:8000/site/
```

> Per `lab07` (PHP) è invece necessario un server PHP locale (es. XAMPP/Apache).

### Opzione rapida (apertura diretta)
Puoi aprire direttamente [`site/index.html`](site/index.html) nel browser: funziona subito per tutte le slide PDF, i quiz, gli esercizi HTML/CSS e i laboratori `lab01`–`lab03`.

### Funzionalità del sito
- **Ricerca istantanea e filtri** per categoria (`Teoria`, `Laboratori`, `Esercizi`, `Quiz`, `Progetto`, `Archivio 25-26`).
- **Lightbox integrato per i Quiz** per sfogliare gli screenshot con frecce da tastiera (`←` / `→` / `Esc`).
- **Tracker di progresso** con salvataggio locale nel browser (`localStorage`).
- **Tema chiaro/scuro** e collegamenti rapidi agli strumenti di validazione (W3C, CSS Validator, MAUVE++).

---

## Struttura del repository

| Cartella / File | Contenuto |
| :--- | :--- |
| [`site/`](site/) | Hub web statico (`index.html`, `styles.css`, `data.js`, `app.js`) con tutti i collegamenti al materiale |
| [`intro/`](intro/) | Slide introduttive del corso (`0_introduzione.pdf`) |
| [`fondamenti/`](fondamenti/) | Architettura del Web, presentazione extra e link di approfondimento |
| [`HTML/`](HTML/) | Slide HTML (`2`–`5`), esercizi sulle tabelle e preparazione compito |
| [`CSS/`](CSS/) | Slide CSS (`6`–`7`, Tailwind CSS), esempi base/Flexbox/Media Query e preparazione compito |
| [`programmazione/`](programmazione/) | Slide e materiali su **JavaScript** (`8`–`10` + preparazione compito), **Vue** (`11`) e **PHP** (`12`) |
| [`design/`](design/) | Slide su Web Design, Accessibilità Web, Usabilità/UX e seminario SEO |
| [`lab/`](lab/) | Laboratori `lab01`–`lab07` (tracce PDF, materiale lanciabile in HTML, soluzioni e note in `importanti.txt`) |
| [`quiz/`](quiz/) | Screenshot dei quiz di teoria e dei laboratori (`quiz-lab1`–`quiz-lab6`) |
| [`progetto/`](progetto/) & [`specifiche_progetto.pdf`](specifiche_progetto.pdf) | Specifiche ufficiali del progetto d'esame ed esempio di relazione |
| [`tecnologie web 25-26/`](tecnologie%20web%2025-26/) | Archivio dell'anno 25-26: indice Panopto, teoria, lab 1–8 e simulazione d'esame |
