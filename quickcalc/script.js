const display = document.getElementById("display");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetScreen = false;

// Update calculator display
function updateDisplay() {
    display.textContent = currentInput;
}

// Enter numbers
function inputNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (shouldResetScreen) {
        currentInput = number;
        shouldResetScreen = false;
    } else if (currentInput === "0") {
        currentInput = number;
    } else {
        currentInput += number;
    }

    updateDisplay();
}

// Enter decimal point
function inputDecimal() {
    if (currentInput === "Error" || shouldResetScreen) {
        currentInput = "0";
        shouldResetScreen = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select mathematical operator
function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    if (operator !== null && !shouldResetScreen) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldResetScreen = true;
}

// Perform calculation
function calculate() {
    if (operator === null || previousInput === null) return;

    const firstNumber = Number(previousInput);
    const secondNumber = Number(currentInput);

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            if (secondNumber === 0) {
                currentInput = "Error";
                previousInput = null;
                operator = null;
                shouldResetScreen = true;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    // Avoid excessive decimal places
    currentInput = String(Number(result.toPrecision(12)));

    previousInput = null;
    operator = null;
    shouldResetScreen = true;

    updateDisplay();
}

// Clear calculator
function clearCalculator() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    shouldResetScreen = false;

    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (currentInput === "Error" || shouldResetScreen) {
        currentInput = "0";
        shouldResetScreen = false;
    } else {
        currentInput = currentInput.slice(0, -1);

        if (currentInput === "" || currentInput === "-") {
            currentInput = "0";
        }
    }

    updateDisplay();
}

// Calculate percentage
function calculatePercentage() {
    if (currentInput === "Error") return;

    currentInput = String(Number(currentInput) / 100);
    shouldResetScreen = false;

    updateDisplay();
}

// Change positive number to negative and vice versa
function toggleSign() {
    if (currentInput === "Error" || currentInput === "0") return;

    currentInput = String(Number(currentInput) * -1);

    updateDisplay();
}

// Handle button clicks
document.querySelector(".buttons").addEventListener("click", function(event) {
    const button = event.target;

    if (!button.matches("button")) return;

    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    }

    if (button.dataset.operator) {
        chooseOperator(button.dataset.operator);
    }

    const action = button.dataset.action;

    switch (action) {
        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "decimal":
            inputDecimal();
            break;

        case "equals":
            calculate();
            break;

        case "percent":
            calculatePercentage();
            break;

        case "sign":
            toggleSign();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", function(event) {
    const key = event.key;

    if (/^[0-9]$/.test(key)) {
        inputNumber(key);
    } else if (key === ".") {
        inputDecimal();
    } else if (["+", "-", "*", "/"].includes(key)) {
        chooseOperator(key);
    } else if (key === "Enter" || key === "=") {
        calculate();
    } else if (key === "Backspace") {
        deleteNumber();
    } else if (key === "Escape") {
        clearCalculator();
    } else if (key === "%") {
        calculatePercentage();
    }
});