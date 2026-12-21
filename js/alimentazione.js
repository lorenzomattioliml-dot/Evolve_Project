// Pagina alimentazione: aggiungo, elimino e filtro i pasti
// Leggo i pasti salvati, se non ce ne sono parto da una lista vuota
let pasti = JSON.parse(localStorage.getItem("pasti"));
if (pasti === null) {
  pasti = [];
}

let listaPasti = document.getElementById("lista-pasti");
let nessunPasto = document.getElementById("nessun-pasto");
let filtro = document.getElementById("filtro");

// Salva i pasti nel browser
function salvaPasti() {
  localStorage.setItem("pasti", JSON.stringify(pasti));
}

// Aggiorna il totale delle calorie e la barra
function mostraTotale() {
  let totale = 0;
  for (let i = 0; i < pasti.length; i++) {
    totale = totale + pasti[i].calorie;
  }

  document.getElementById("totale-calorie").textContent = "Totale di oggi: " + totale + " kcal su " + utente.obiettivoCalorie;

  let percentuale = Math.min((totale / utente.obiettivoCalorie) * 100, 100);
  document.getElementById("barra-calorie").style.width = percentuale + "%";
}

// Disegna la lista dei pasti, tenendo conto del filtro scelto
function mostraPasti() {
  // svuoto la lista prima di ridisegnarla
  listaPasti.innerHTML = "";

  let pastiMostrati = 0;

  for (let i = 0; i < pasti.length; i++) {
    let pasto = pasti[i];

    // mostro il pasto solo se il filtro è Tutti oppure è uguale al momento del pasto
    if (filtro.value === "Tutti" || filtro.value === pasto.momento) {
      let riga = document.createElement("li");
      riga.classList.add("riga");

      let testo = document.createElement("span");
      testo.textContent = pasto.nome + " (" + pasto.momento + "), " + pasto.calorie + " kcal";

      let pulsanteElimina = document.createElement("button");
      pulsanteElimina.textContent = "Elimina";
      pulsanteElimina.classList.add("pulsante-elimina");

      // quando clicco elimina tolgo il pasto dalla lista con splice
      pulsanteElimina.addEventListener("click", function () {
        pasti.splice(i, 1);
        salvaPasti();
        mostraPasti();
        mostraTotale();
      });

      riga.appendChild(testo);
      riga.appendChild(pulsanteElimina);
      listaPasti.appendChild(riga);

      pastiMostrati = pastiMostrati + 1;
    }
  }

  // se non c'è nessun pasto mostro la scritta, altrimenti la nascondo
  if (pastiMostrati === 0) {
    nessunPasto.classList.remove("nascosto");
  } else {
    nessunPasto.classList.add("nascosto");
  }
}

// Form per aggiungere un pasto
let formPasto = document.getElementById("form-pasto");

formPasto.addEventListener("submit", function (evento) {
  evento.preventDefault();

  let nome = document.getElementById("alimento").value.trim();
  let calorie = Number(document.getElementById("calorie").value);
  let momento = document.getElementById("momento").value;

  let tuttoGiusto = true;

  if (nome === "") {
    mostraErrore("alimento", "Scrivi cosa hai mangiato");
    tuttoGiusto = false;
  } else {
    togliErrore("alimento");
  }

  if (calorie <= 0) {
    mostraErrore("calorie", "Inserisci un numero maggiore di 0");
    tuttoGiusto = false;
  } else {
    togliErrore("calorie");
  }

  if (tuttoGiusto === true) {
    let nuovoPasto = {
      nome: nome,
      calorie: calorie,
      momento: momento,
    };

    // aggiungo il pasto alla lista e salvo
    pasti.push(nuovoPasto);
    salvaPasti();
    console.log("Pasto aggiunto:", nuovoPasto);

    // svuoto il form e aggiorno la pagina
    formPasto.reset();
    mostraPasti();
    mostraTotale();
  }
});

// Quando cambio il filtro ridisegno la lista
filtro.addEventListener("change", function () {
  mostraPasti();
});

// All'apertura della pagina mostro subito pasti e totale
mostraPasti();
mostraTotale();
