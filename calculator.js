let currentInput = "";
let previousInput = "";
let operator = null;

const add = (a, b) => a + b; 
const subtract = (a, b) => a - b; 
const multiply = (a, b) => a * b; 
const divide = (a, b) => (b === 0 ? "Erreur" : a / b); 
const power = (a, b) => Math.pow(a, b); 
const squareRoot = (a) => (a < 0 ? "Erreur" : Math.sqrt(a)); 
const factorial = (n) => { 
    if (n < 0) return "Erreur";
    if (n === 0 || n === 1) return 1;
    let res = 1;
    for (let i = 2; i <= n; i++) res *= i;
    return res;
};

function updateScreen() {
    const screen = document.getElementById('screen');
    screen.innerText = currentInput || previousInput || "0";
}

function appendNumber(num) {
    if (num === '.' && currentInput.includes('.')) return; 
    currentInput += num;
    updateScreen();
}

function setOperator(op) {
    if (currentInput === "" && previousInput === "") return;
    if (previousInput !== "" && currentInput !== "") {
        executeCalculate(); 
    }
    operator = op;
    previousInput = currentInput || previousInput;
    currentInput = "";
}

function executeCalculate() {
    if (operator === null || currentInput === "") return;
    
    const a = parseFloat(previousInput);
    const b = parseFloat(currentInput);
    let result;

    switch (operator) {
        case '+': result = add(a, b); break;
        case '-': result = subtract(a, b); break;
        case '*': result = multiply(a, b); break;
        case '/': result = divide(a, b); break;
        case '**': result = power(a, b); break;
        default: return;
    }

    currentInput = result.toString();
    operator = null;
    previousInput = "";
    updateScreen();
}

function calculateSpecial(type) {
    let val = parseFloat(currentInput || previousInput);
    if (isNaN(val)) return;
    
    let result = (type === 'sqrt') ? squareRoot(val) : factorial(val);
    currentInput = result.toString();
    updateScreen();
}

function clearScreen() { 
    currentInput = "";
    previousInput = "";
    operator = null;
    updateScreen();
}

function deleteLast() { 
    currentInput = currentInput.slice(0, -1);
    updateScreen();
}

document.addEventListener('keydown', (e) => {
    if (e.key >= 0 && e.key <= 9) appendNumber(e.key);
    if (e.key === '.') appendNumber('.');
    if (['+', '-', '*', '/'].includes(e.key)) setOperator(e.key);
    if (e.key === 'Enter') executeCalculate();
    if (e.key === 'Escape') clearScreen();
    if (e.key === 'Backspace') deleteLast();
});