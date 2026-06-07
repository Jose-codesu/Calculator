console.log('javascript.js loaded');


let firstNumber = "";
let operator = "";
let secondNumber = "";

const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const equalsBtn = document.querySelector("#equalsBtn");
const clearBtn = document.querySelector("#clearBtn");

let shouldResetDisplay = false;


function handleDigitClick(digit) {
  if (display.textContent === "0" || shouldResetDisplay) {
    updateDisplay(digit);
    shouldResetDisplay = false;
  } else {
    updateDisplay(display.textContent + digit);
  }

  if (operator === "") {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}


function updateDisplay(value) {
  display.textContent = value;
}

function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}

function multiply(a, b) {
    return a * b;
}

function divide(a, b) {
    return a / b;
}

function operate(operator, firstNumber, secondNumber) {
  const first = Number(firstNumber);
  const second = Number(secondNumber);

  if (operator === "+") {
    return add(first, second);
  }

  if (operator === "-") {
    return subtract(first, second);
  }

  if (operator === "*") {
    return multiply(first, second);
  }

  if (operator === "/") {
    return divide(first, second);
  }
}

digitButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleDigitClick(button.dataset.digit);
  });
});

console.log(add(3, 5));
console.log(subtract(10, 4));
console.log(multiply(6, 7));
console.log(divide(20, 5));
console.log(operate("+", "12", "7"));
console.log(operate("-", "12", "7"));
console.log(operate("*", "12", "7"));
console.log(operate("/", "12", "4"));
