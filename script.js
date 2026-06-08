const screen = document.getElementById('screen');
const buttons = document.querySelectorAll('.button');
const clearButton = document.getElementById('clear');
const equalsButton = document.getElementById('equals');

let expression = '0';
let lastResult = null;

function updateScreen(value) {
  screen.textContent = value;
}

function safeEvaluate(expr) {
  try {
    const cleaned = expr.replace(/×/g, '*').replace(/÷/g, '/');
    const result = Function(`"use strict"; return (${cleaned})`)();
    if (typeof result === 'number' && Number.isFinite(result)) {
      return result;
    }
  } catch (error) {
    // invalid expression, ignore for live preview
  }
  return null;
}

function render() {
  updateScreen(expression);
  const liveResult = safeEvaluate(expression);
  if (liveResult !== null && expression !== '' && expression !== '0') {
    screen.textContent = `${expression} = ${liveResult}`;
  }
}

function appendValue(value) {
  if (expression === '0' && /[0-9.]/.test(value)) {
    expression = value;
  } else {
    expression += value;
  }
  render();
}

function clearScreen() {
  expression = '0';
  lastResult = null;
  render();
}

function calculateResult() {
  const result = safeEvaluate(expression);
  if (result !== null) {
    expression = result.toString();
    lastResult = result;
    render();
  } else {
    updateScreen('Error');
    expression = '0';
  }
}

buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const value = button.dataset.value;
    if (!value) return;

    if (value === '=') {
      calculateResult();
      return;
    }

    appendValue(value);
  });
});

clearButton.addEventListener('click', clearScreen);
equalsButton.addEventListener('click', calculateResult);

window.addEventListener('keydown', (event) => {
  const key = event.key;
  const validChars = '0123456789.+-*/()';

  if (key === 'Enter' || key === '=') {
    event.preventDefault();
    calculateResult();
    return;
  }

  if (key === 'Backspace') {
    event.preventDefault();
    expression = expression.slice(0, -1) || '0';
    render();
    return;
  }

  if (key.toLowerCase() === 'c') {
    event.preventDefault();
    clearScreen();
    return;
  }

  if (validChars.includes(key)) {
    event.preventDefault();
    appendValue(key);
  }
});

render();
