# Evolve

Evolve è una web app per gestire in un unico posto il proprio allenamento e la propria alimentazione.
È il progetto finale del corso di Web Development ed è scritta solo con HTML, CSS e JavaScript, senza librerie.

Il sito è una simulazione: il login è finto e i dati restano salvati solo nel browser di chi lo usa.


## Come avviare il progetto

1. Scaricare e scompattare la cartella del progetto.
2. Aprire il file `login.html` con il browser, oppure con l'estensione Live Server di VS Code.
3. Fare il login con un nome, un'email valida e una password di almeno 6 caratteri.

Serve la connessione a internet per il font Poppins e per la ricerca degli esercizi.


## Pagine

| Pagina | File | Cosa si può fare |
|---|---|---|
| Login | `login.html` | Accedere con un login simulato, con controllo dei campi |
| Dashboard | `index.html` | Vedere il riepilogo del giorno, segnare una seduta di allenamento completata, azzerare le sedute a inizio settimana |
| Allenamento | `allenamento.html` | Cercare esercizi da una API esterna e aggiungerli o toglierli dalla propria scheda |
| Alimentazione | `alimentazione.html` | Aggiungere ed eliminare i pasti del giorno, filtrarli per momento della giornata, vedere il totale delle calorie |
| Profilo | `profilo.html` | Modificare nome, email e obiettivi, cancellare i dati salvati |


## Funzionalità

- **Login simulato**: se l'utente non ha fatto l'accesso viene rimandato alla pagina di login, se lo ha già fatto viene portato alla dashboard. Il pulsante Esci lo disconnette.
- **Form con validazione**: login, nuovo pasto e profilo controllano i dati con JavaScript e mostrano un messaggio di errore sotto il campo sbagliato. I dati inviati vengono stampati nella console.
- **Dati esterni**: la pagina Allenamento usa la Fetch API con async e await per scaricare gli esercizi dalla API gratuita [wger](https://wger.de). Durante il caricamento compare un messaggio e, se la richiesta non va a buon fine, viene mostrato un errore.
- **DOM dinamico**: liste, totali e barre di avanzamento vengono creati e aggiornati da JavaScript.
- **Salvataggio dei dati**: utente, pasti, scheda e sedute sono salvati con localStorage. I pasti ripartono da zero ogni nuovo giorno.
- **Messaggi per l'utente**: conferme dopo il salvataggio e messaggi di errore nei form.
- **Responsive**: layout con Flexbox. Sotto i 900px di larghezza la barra laterale si sposta in alto.
- **Extra**: animazione CSS sui messaggi, transizione sui pulsanti e meta tag per i motori di ricerca.


## Struttura delle cartelle

```
evolve/
├── index.html
├── login.html
├── allenamento.html
├── alimentazione.html
├── profilo.html
├── favicon.svg
├── README.md
├── css/
│   ├── reset.css
│   └── style.css
└── js/
    ├── auth.js          controllo del login, pulsante Esci, funzioni per gli errori
    ├── login.js
    ├── dashboard.js
    ├── allenamento.js
    ├── alimentazione.js
    └── profilo.js
```


## Note

- Gli esercizi della API sono in inglese, quindi la ricerca funziona con parole come squat, bench press o curl.
- La password non viene salvata, perché il login è solo una simulazione.


## Autore

Lorenzo Mattioli, Business Technology Management, Epicode Institute of Technology
