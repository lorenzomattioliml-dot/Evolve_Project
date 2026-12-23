// Pagina allenamento: cerco gli esercizi con una API esterna e creo la scheda
// API usata: wger, un database gratuito di esercizi, i nomi sono in inglese
// Indirizzo della API: chiedo gli esercizi in inglese, fino a 1000
let indirizzoApi = "https://wger.de/api/v2/exercise-translation/?format=json&language=2&limit=1000";

// qui salvo tutti gli esercizi scaricati, all'inizio è vuota
let esercizi = [];

// leggo la scheda salvata, se non c'è parto da una lista vuota
let scheda = JSON.parse(localStorage.getItem("scheda"));
if (scheda === null) {
  scheda = [];
}

let statoRicerca = document.getElementById("stato-ricerca");
let listaRisultati = document.getElementById("risultati");
let listaScheda = document.getElementById("lista-scheda");
let schedaVuota = document.getElementById("scheda-vuota");

// Scarica gli esercizi dalla API
// è async perché la risposta del server arriva dopo un po' di tempo
async function scaricaEsercizi() {
  statoRicerca.textContent = "Caricamento...";

  try {
    // await aspetta la risposta del server prima di andare avanti
    let risposta = await fetch(indirizzoApi);

    // se il server risponde con un errore, per esempio 404 o 500, mi fermo
    if (risposta.ok === false) {
      throw new Error("Il server ha risposto con errore " + risposta.status);
    }

    // trasformo la risposta in un oggetto JavaScript
    let dati = await risposta.json();

    // gli esercizi sono dentro la proprietà results
    esercizi = dati.results;
    statoRicerca.textContent = "";
  } catch (errore) {
    // se qualcosa va storto, per esempio manca internet, avviso l'utente
    statoRicerca.textContent = "Impossibile caricare gli esercizi, riprova più tardi";
    console.log(errore);
  }
}

// Controlla se un esercizio è già nella scheda
function giaInScheda(nome) {
  for (let i = 0; i < scheda.length; i++) {
    if (scheda[i].nome === nome) {
      return true;
    }
  }
  return false;
}

// Salva la scheda nel browser
function salvaScheda() {
  localStorage.setItem("scheda", JSON.stringify(scheda));
}

// Disegna la lista della scheda
function mostraScheda() {
  listaScheda.innerHTML = "";

  for (let i = 0; i < scheda.length; i++) {
    let riga = document.createElement("li");
    riga.classList.add("riga");

    let testo = document.createElement("span");
    testo.textContent = scheda[i].nome;

    let pulsanteElimina = document.createElement("button");
    pulsanteElimina.textContent = "Elimina";
    pulsanteElimina.classList.add("pulsante-elimina");

    // tolgo l'esercizio dalla scheda
    pulsanteElimina.addEventListener("click", function () {
      scheda.splice(i, 1);
      salvaScheda();
      mostraScheda();
    });

    riga.appendChild(testo);
    riga.appendChild(pulsanteElimina);
    listaScheda.appendChild(riga);
  }

  // se la scheda è vuota mostro la scritta
  if (scheda.length === 0) {
    schedaVuota.classList.remove("nascosto");
  } else {
    schedaVuota.classList.add("nascosto");
  }
}

// Disegna i risultati della ricerca
function mostraRisultati(trovati) {
  listaRisultati.innerHTML = "";

  for (let i = 0; i < trovati.length; i++) {
    let nomeEsercizio = trovati[i].name;

    let riga = document.createElement("li");
    riga.classList.add("riga");

    let testo = document.createElement("span");
    testo.textContent = nomeEsercizio;

    let pulsanteAggiungi = document.createElement("button");
    pulsanteAggiungi.classList.add("pulsante");

    // se è già nella scheda disattivo il pulsante
    if (giaInScheda(nomeEsercizio) === true) {
      pulsanteAggiungi.textContent = "Aggiunto";
      pulsanteAggiungi.disabled = true;
    } else {
      pulsanteAggiungi.textContent = "Aggiungi";
    }

    pulsanteAggiungi.addEventListener("click", function () {
      scheda.push({ nome: nomeEsercizio });
      salvaScheda();
      mostraScheda();
      console.log("Esercizio aggiunto:", nomeEsercizio);

      pulsanteAggiungi.textContent = "Aggiunto";
      pulsanteAggiungi.disabled = true;
    });

    riga.appendChild(testo);
    riga.appendChild(pulsanteAggiungi);
    listaRisultati.appendChild(riga);
  }
}

// Form di ricerca
let formRicerca = document.getElementById("form-ricerca");

formRicerca.addEventListener("submit", async function (evento) {
  evento.preventDefault();

  let parola = document.getElementById("ricerca").value.trim().toLowerCase();

  if (parola.length < 2) {
    mostraErrore("ricerca", "Scrivi almeno 2 lettere");
    return;
  }
  togliErrore("ricerca");

  // scarico gli esercizi solo la prima volta, poi uso quelli già salvati
  if (esercizi.length === 0) {
    await scaricaEsercizi();
  }

  // se il download non è andato a buon fine mi fermo
  if (esercizi.length === 0) {
    return;
  }

  // tengo solo gli esercizi che contengono la parola cercata
  let trovati = esercizi.filter(function (esercizio) {
    return esercizio.name.toLowerCase().includes(parola);
  });

  // mostro al massimo 10 risultati
  trovati = trovati.slice(0, 10);

  if (trovati.length === 0) {
    statoRicerca.textContent = "Nessun esercizio trovato, prova con una parola in inglese";
  } else {
    statoRicerca.textContent = "Risultati per: " + parola;
  }

  mostraRisultati(trovati);
});

// All'apertura della pagina mostro la scheda salvata
mostraScheda();
