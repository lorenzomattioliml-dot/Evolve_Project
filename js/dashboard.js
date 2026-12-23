// La variabile utente arriva da auth.js
// Saluto con il nome dell'utente
document.getElementById("saluto").textContent = "Ciao, " + utente.nome;

// Sedute di allenamento
// se non c'è niente di salvato Number(null) mi dà 0
let sedute = Number(localStorage.getItem("sedute"));

let testoSedute = document.getElementById("testo-sedute");
let barraSedute = document.getElementById("barra-sedute");

// aggiorna il testo e la barra delle sedute
function mostraSedute() {
  testoSedute.textContent = sedute + " su " + utente.obiettivoSedute + " sedute questa settimana";

  // calcolo la percentuale, Math.min non la fa andare oltre 100
  let percentuale = Math.min((sedute / utente.obiettivoSedute) * 100, 100);
  barraSedute.style.width = percentuale + "%";
}

mostraSedute();

let pulsanteSeduta = document.getElementById("pulsante-seduta");
let messaggio = document.getElementById("messaggio-dashboard");

pulsanteSeduta.addEventListener("click", function () {
  sedute = sedute + 1;
  localStorage.setItem("sedute", sedute);
  mostraSedute();

  // messaggio di conferma
  messaggio.textContent = "Seduta registrata";
  messaggio.classList.remove("nascosto");
});

// Pulsante per azzerare le sedute quando inizia una nuova settimana
let pulsanteAzzera = document.getElementById("pulsante-azzera");

pulsanteAzzera.addEventListener("click", function () {
  sedute = 0;
  localStorage.setItem("sedute", sedute);
  mostraSedute();

  messaggio.textContent = "Sedute azzerate, buona settimana";
  messaggio.classList.remove("nascosto");
});

// Calorie di oggi

// leggo i pasti salvati, se non ce ne sono parto da una lista vuota
let pasti = JSON.parse(localStorage.getItem("pasti"));
if (pasti === null) {
  pasti = [];
}

// sommo le calorie di tutti i pasti
let totaleCalorie = 0;
for (let i = 0; i < pasti.length; i++) {
  totaleCalorie = totaleCalorie + pasti[i].calorie;
}

document.getElementById("testo-calorie").textContent = totaleCalorie + " su " + utente.obiettivoCalorie + " kcal oggi";

let percentualeCalorie = Math.min((totaleCalorie / utente.obiettivoCalorie) * 100, 100);
document.getElementById("barra-calorie").style.width = percentualeCalorie + "%";

// Lista dei pasti

let listaPasti = document.getElementById("lista-pasti");

if (pasti.length === 0) {
  listaPasti.innerHTML = "<li class='testo-secondario'>Nessun pasto registrato</li>";
}

for (let i = 0; i < pasti.length; i++) {
  // creo una riga per ogni pasto
  let riga = document.createElement("li");
  riga.classList.add("riga");
  riga.textContent = pasti[i].nome + " (" + pasti[i].calorie + " kcal)";
  listaPasti.appendChild(riga);
}

// Lista della scheda

let scheda = JSON.parse(localStorage.getItem("scheda"));
if (scheda === null) {
  scheda = [];
}

let listaScheda = document.getElementById("lista-scheda");

if (scheda.length === 0) {
  listaScheda.innerHTML = "<li class='testo-secondario'>Nessun esercizio nella scheda</li>";
}

for (let i = 0; i < scheda.length; i++) {
  let riga = document.createElement("li");
  riga.classList.add("riga");
  riga.textContent = scheda[i].nome;
  listaScheda.appendChild(riga);
}
