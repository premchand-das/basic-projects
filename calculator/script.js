let display = document.getElementById('display');
let currentInput = '';
let operator = '';
let firstNumber = null;
let secondNumber = null;

function appendNumber(number) {
  currentInput += number;
  display.value = currentInput;
}

function appendOperator(op) {
  if (firstNumber === null) {
    firstNumber = parseFloat(currentInput);
    operator = op;
    currentInput = '';
    display.value = '';
  } else {
    secondNumber = parseFloat(currentInput);
    calculate();
    operator = op;
  }
}

function clearDisplay() {
  currentInput = '';
  firstNumber = null;
  secondNumber = null;
  operator = '';
  display.value = '';
}

function calculate() {
  if (firstNumber === null || currentInput === '') return;

  secondNumber = parseFloat(currentInput);
  let result;

  switch (operator) {
    case '+':
      result = firstNumber + secondNumber;
      break;
    case '-':
      result = firstNumber - secondNumber;
      break;
    case '*':
      result = firstNumber * secondNumber;
      break;
    case '/':
      if (secondNumber === 0) {
        result = 'Error';
      } else {
        result = firstNumber / secondNumber;
      }
      break;
    default:
      return;
  }

  display.value = result;
  firstNumber = result;
  currentInput = '';
  operator = '';
}
