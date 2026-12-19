// 1. Variabile del contatore
let counter = 0;

// 2. Creazione degli elementi
const container = document.createElement("div");
container.classList.add("counter-container");

const number = document.createElement("p");
number.classList.add("counter-number");

const buttonPlus = document.createElement("button");
buttonPlus.textContent = "+";
buttonPlus.classList.add("button-plus", "counter-button");
buttonPlus.setAttribute("aria-label", "Aumenta");

const buttonMinus = document.createElement("button");
buttonMinus.textContent = "−";
buttonMinus.classList.add("button-minus", "counter-button");
buttonMinus.setAttribute("aria-label", "Diminuisci");

// 3. Funzioni
function displayCounter() {
  number.textContent = counter;
}

function increaseCounter() {
  counter += 1;
  displayCounter();
}

function decreaseCounter() {
  counter -= 1;
  displayCounter();
}

// 4. Eventi
buttonPlus.addEventListener("click", increaseCounter);
buttonMinus.addEventListener("click", decreaseCounter);

// 5. Inserimento nella pagina e avvio
container.append(buttonMinus, number, buttonPlus);

document.body.append(container);

displayCounter();
