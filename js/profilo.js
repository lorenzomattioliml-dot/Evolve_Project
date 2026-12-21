// Prendo i campi del form
let campoNome = document.getElementById("nome");
let campoEmail = document.getElementById("email");
let campoCalorie = document.getElementById("obiettivo-calorie");
let campoSedute = document.getElementById("obiettivo-sedute");

// Riempio il form con i dati salvati
campoNome.value = utente.nome;
campoEmail.value = utente.email;
campoCalorie.value = utente.obiettivoCalorie;
campoSedute.value = utente.obiettivoSedute;

// Salvataggio del form
let formProfilo = document.getElementById("form-profilo");
let messaggioProfilo = document.getElementById("messaggio-profilo");

formProfilo.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let nome = campoNome.value.trim();
  let email = campoEmail.value.trim();
  // Number trasforma il testo del campo in un numero
  let calorie = Number(campoCalorie.value);
  let sedute = Number(campoSedute.value);

  let tuttoGiusto = true;

  if (nome === "") {
    mostraErrore("nome", "Inserisci il tuo nome");
    tuttoGiusto = false;
  } else {
    togliErrore("nome");
  }

  if (email.includes("@") === false || email.includes(".") === false) {
    mostraErrore("email", "Inserisci un'email valida");
    tuttoGiusto = false;
  } else {
    togliErrore("email");
  }

  if (calorie <= 0) {
    mostraErrore("obiettivo-calorie", "Inserisci un numero maggiore di 0");
    tuttoGiusto = false;
  } else {
    togliErrore("obiettivo-calorie");
  }

  if (sedute < 1 || sedute > 7) {
    mostraErrore("obiettivo-sedute", "Inserisci un numero da 1 a 7");
    tuttoGiusto = false;
  } else {
    togliErrore("obiettivo-sedute");
  }

  if (tuttoGiusto === true) {
    // aggiorno l'oggetto utente e lo salvo di nuovo
    utente.nome = nome;
    utente.email = email;
    utente.obiettivoCalorie = calorie;
    utente.obiettivoSedute = sedute;
    localStorage.setItem("utente", JSON.stringify(utente));

    console.log("Profilo salvato:", utente);

    // mostro il messaggio di conferma togliendo la classe nascosto
    messaggioProfilo.textContent = "Profilo aggiornato";
    messaggioProfilo.classList.remove("nascosto");
  }
});

// Pulsante per cancellare i dati
let pulsanteCancella = document.getElementById("pulsante-cancella");

pulsanteCancella.addEventListener("click", function () {
  // confirm chiede conferma all'utente e restituisce true o false
  let conferma = confirm("Vuoi davvero cancellare scheda, pasti e sedute?");

  if (conferma === true) {
    localStorage.removeItem("scheda");
    localStorage.removeItem("pasti");
    localStorage.removeItem("sedute");

    messaggioProfilo.textContent = "Dati cancellati";
    messaggioProfilo.classList.remove("nascosto");
  }
});

// Stesse funzioni del login per mostrare e togliere gli errori
function mostraErrore(campo, testo) {
  document.getElementById("errore-" + campo).textContent = testo;
  document.getElementById(campo).classList.add("sbagliato");
}

function togliErrore(campo) {
  document.getElementById("errore-" + campo).textContent = "";
  document.getElementById(campo).classList.remove("sbagliato");
}
