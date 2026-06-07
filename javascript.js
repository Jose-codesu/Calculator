console.log("javascript.js está conectado");

let firstNumber = "";
let operator = "";
let secondNumber = "";
let shouldResetDisplay = false;

const display = document.querySelector("#display");
const digitButtons = document.querySelectorAll("[data-digit]");
const operatorButtons = document.querySelectorAll("[data-operator]");
const equalsBtn = document.querySelector("#equalsBtn");
const clearBtn = document.querySelector("#clearBtn");
const decimalBtn = document.querySelector("#decimalBtn");
const backspaceBtn = document.querySelector("#backspaceBtn");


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
  if (b === 0) {
    return "ERROR_DIVIDE_BY_ZERO";
  }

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

function roundResult(number) {
  return Math.round(number * 100000000) / 100000000;
}

function updateDisplay(value) {
  display.textContent = value;
}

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

function handleDecimalClick() {
  if (shouldResetDisplay) {
    updateDisplay("0.");
    shouldResetDisplay = false;

    if (operator === "") {
      firstNumber = display.textContent;
    } else {
      secondNumber = display.textContent;
    }

    return;
  }

  if (display.textContent.includes(".")) {
    return;
  }

  updateDisplay(display.textContent + ".");

  if (operator === "") {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}

function handleOperatorClick(nextOperator) {
  if (firstNumber === "") {
    firstNumber = display.textContent;
  }

  if (operator !== "" && secondNumber !== "") {
    const result = operate(operator, firstNumber, secondNumber);

    if (result === "ERROR_DIVIDE_BY_ZERO") {
      handleDivisionByZero();
      return;
    }

    const roundedResult = roundResult(result);

    updateDisplay(roundedResult);
    firstNumber = roundedResult.toString();
    secondNumber = "";
  }

  operator = nextOperator;
  shouldResetDisplay = true;
}

function handleEqualsClick() {
  if (firstNumber === "" || operator === "" || secondNumber === "") {
    return;
  }

  const result = operate(operator, firstNumber, secondNumber);

  if (result === "ERROR_DIVIDE_BY_ZERO") {
    handleDivisionByZero();
    return;
  }

  const roundedResult = roundResult(result);

  updateDisplay(roundedResult);

  firstNumber = roundedResult.toString();
  operator = "";
  secondNumber = "";
  shouldResetDisplay = true;
}



function clearCalculator() {
  firstNumber = "";
  operator = "";
  secondNumber = "";
  shouldResetDisplay = false;
  updateDisplay("0");
}

function handleDivisionByZero() {
  updateDisplay("Nice try 😏");
  firstNumber = "";
  operator = "";
  secondNumber = "";
  shouldResetDisplay = true;
}

function handleBackspaceClick() {
  if (shouldResetDisplay) {
    return;
  }

  if (display.textContent.length === 1) {
    updateDisplay("0");
  } else {
    updateDisplay(display.textContent.slice(0, -1));
  }

  if (operator === "") {
    firstNumber = display.textContent;
  } else {
    secondNumber = display.textContent;
  }
}

function handleKeyboardInput(event) {
  const key = event.key;

  if ("0123456789".includes(key)) {
    handleDigitClick(key);
    return;
  }

  if (key === ".") {
    handleDecimalClick();
    return;
  }

  if (key === "+" || key === "-" || key === "*" || key === "/") {
    handleOperatorClick(key);
    return;
  }

  if (key === "=" || key === "Enter") {
    handleEqualsClick();
    return;
  }

  if (key === "Backspace") {
    event.preventDefault();
    handleBackspaceClick();
    return;
  }

  if (key === "Escape") {
    clearCalculator();
  }
}

digitButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleDigitClick(button.dataset.digit);
  });
});

operatorButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    handleOperatorClick(button.dataset.operator);
  });
});

equalsBtn.addEventListener("click", handleEqualsClick);
clearBtn.addEventListener("click", clearCalculator);
decimalBtn.addEventListener("click", handleDecimalClick);
backspaceBtn.addEventListener("click", handleBackspaceClick);

document.addEventListener("keydown", handleKeyboardInput);
