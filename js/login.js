// Login finto: controllo i campi e salvo l'utente nel browser
// se ha già fatto il login lo mando subito alla dashboard
if (localStorage.getItem("utente") !== null) {
  window.location.href = "index.html";
}

let formLogin = document.getElementById("form-login");

formLogin.addEventListener("submit", function (evento) {
  // blocco il comportamento normale del form, che ricaricherebbe la pagina
  evento.preventDefault();

  // prendo i valori scritti dall'utente, trim toglie gli spazi all'inizio e alla fine
  let nome = document.getElementById("nome").value.trim();
  let email = document.getElementById("email").value.trim();
  let password = document.getElementById("password").value;

  // parto pensando che sia tutto giusto, se trovo un errore la metto a false
  let tuttoGiusto = true;

  // controllo il nome
  if (nome === "") {
    mostraErrore("nome", "Inserisci il tuo nome");
    tuttoGiusto = false;
  } else {
    togliErrore("nome");
  }

  // controllo che l'email abbia la chiocciola e il punto
  if (email.includes("@") === false || email.includes(".") === false) {
    mostraErrore("email", "Inserisci un'email valida");
    tuttoGiusto = false;
  } else {
    togliErrore("email");
  }

  // controllo che la password abbia almeno 6 caratteri
  if (password.length < 6) {
    mostraErrore("password", "La password deve avere almeno 6 caratteri");
    tuttoGiusto = false;
  } else {
    togliErrore("password");
  }

  // se è tutto giusto salvo l'utente e vado alla dashboard
  if (tuttoGiusto === true) {
    // la password non la salvo, il login è solo simulato
    let nuovoUtente = {
      nome: nome,
      email: email,
      obiettivoCalorie: 2400,
      obiettivoSedute: 4,
    };

    // localStorage salva solo testo, quindi trasformo l'oggetto con JSON.stringify
    localStorage.setItem("utente", JSON.stringify(nuovoUtente));

    // stampo i dati nella console per simulare l'invio
    console.log("Login simulato:", nuovoUtente);

    window.location.href = "index.html";
  }
});

// Scrive il messaggio di errore sotto il campo e colora il bordo di rosso
function mostraErrore(campo, testo) {
  document.getElementById("errore-" + campo).textContent = testo;
  document.getElementById(campo).classList.add("sbagliato");
}

// Toglie il messaggio di errore e il bordo rosso
function togliErrore(campo) {
  document.getElementById("errore-" + campo).textContent = "";
  document.getElementById(campo).classList.remove("sbagliato");
}
