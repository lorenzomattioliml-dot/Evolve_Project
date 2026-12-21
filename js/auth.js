// Questo file lo collego a tutte le pagine tranne quella di login e serve per controllare se l'utente ha fatto il login e per il pulsante esci
// Leggo l'utente salvato nel browser
let utente = JSON.parse(localStorage.getItem("utente"));
if (utente === null) {
  window.location.href = "login.html";
}

// Pulsante Esci
let pulsanteEsci = document.getElementById("pulsante-esci");

pulsanteEsci.addEventListener("click", function () {
  // cancello l'utente salvato e torno al login
  localStorage.removeItem("utente");
  window.location.href = "login.html";
});

// Funzioni per gli errori dei form
function mostraErrore(campo, testo) {
  document.getElementById("errore-" + campo).textContent = testo;
  document.getElementById(campo).classList.add("sbagliato");
}

// Toglie il messaggio di errore e il bordo rosso
function togliErrore(campo) {
  document.getElementById("errore-" + campo).textContent = "";
  document.getElementById(campo).classList.remove("sbagliato");
}
