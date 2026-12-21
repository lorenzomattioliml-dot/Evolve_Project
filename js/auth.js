// Questo file lo collego a tutte le pagine tranne quella di login e serve per controllare se l'utente ha fatto il login e per il pulsante esci
// Leggo l'utente salvato nel browser
let utente = JSON.parse(localStorage.getItem("utente"));

// Se non trovo nessun utente vuol dire che non ha fatto il login, quindi lo mando alla pagina di login
if (utente === null) {
  window.location.href = "login.html";
}

// Pulsante esci
let pulsanteEsci = document.getElementById("pulsante-esci");

pulsanteEsci.addEventListener("click", function () {
  // cancello l'utente salvato e torno al login
  localStorage.removeItem("utente");
  window.location.href = "login.html";
});
