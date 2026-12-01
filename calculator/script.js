const currentOperand = document.getElementById("current-operand");
const previousOperand = document.getElementById("previous-operand");

const numberButtons = document.querySelectorAll("[data-number]");
const operationButtons = document.querySelectorAll("[data-operation]");
const actionButtons = document.querySelectorAll("[data-action]");

let currentValue = "0";
let previousValue = "";
let operation = null;
let resetScreen = false;


// Update calculator display
function updateDisplay() {
    currentOperand.textContent = currentValue;
    previousOperand.textContent = previousValue;
}


// Add numbers
function appendNumber(number) {
    if (currentValue === "Error") {
        currentValue = "0";
    }

    if (resetScreen) {
        currentValue = number;
        resetScreen = false;
        updateDisplay();
        return;
    }

    if (currentValue === "0") {
        currentValue = number;
    } else {
        currentValue += number;
    }

    updateDisplay();
}


// Add decimal point
function appendDecimal() {
    if (resetScreen || currentValue === "Error") {
        currentValue = "0";
        resetScreen = false;
    }

    if (!currentValue.includes(".")) {
        currentValue += ".";
    }

    updateDisplay();
}


// Select operation
function chooseOperation(selectedOperation) {
    if (currentValue === "Error") return;

    if (operation !== null && !resetScreen) {
        calculate();
    }

    previousValue = currentValue;
    operation = selectedOperation;
    resetScreen = true;

    updateDisplay();
}


// Perform calculation
function calculate() {
    if (operation === null || previousValue === "") return;

    const firstNumber = parseFloat(previousValue);
    const secondNumber = parseFloat(currentValue);

    let result;

    switch (operation) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "×":
            result = firstNumber * secondNumber;
            break;

        case "÷":
            if (secondNumber === 0) {
                currentValue = "Error";
                previousValue = "";
                operation = null;
                resetScreen = true;
                updateDisplay();
                return;
            }

            result = firstNumber / secondNumber;
            break;
    }

    currentValue = String(Number(result.toPrecision(12)));

    previousValue = "";
    operation = null;
    resetScreen = true;

    updateDisplay();
}


// Clear calculator
function clearCalculator() {
    currentValue = "0";
    previousValue = "";
    operation = null;
    resetScreen = false;

    updateDisplay();
}


// Delete last digit
function deleteNumber() {
    if (currentValue === "Error" || resetScreen) {
        currentValue = "0";
        resetScreen = false;
    } else {
        currentValue = currentValue.slice(0, -1);

        if (currentValue === "" || currentValue === "-") {
            currentValue = "0";
        }
    }

    updateDisplay();
}


// Calculate percentage
function calculatePercentage() {
    if (currentValue === "Error") return;

    currentValue = String(parseFloat(currentValue) / 100);
    resetScreen = true;

    updateDisplay();
}


// Number button events
numberButtons.forEach(button => {
    button.addEventListener("click", () => {
        appendNumber(button.dataset.number);
    });
});


// Operation button events
operationButtons.forEach(button => {
    button.addEventListener("click", () => {
        chooseOperation(button.dataset.operation);
    });
});


// Special button events
actionButtons.forEach(button => {
    button.addEventListener("click", () => {

        const action = button.dataset.action;

        if (action === "clear") {
            clearCalculator();
        }

        if (action === "delete") {
            deleteNumber();
        }

        if (action === "decimal") {
            appendDecimal();
        }

        if (action === "calculate") {
            calculate();
        }

        if (action === "percentage") {
            calculatePercentage();
        }

    });
});


// Initial display
updateDisplay();
// Keyboard Support
document.addEventListener("keydown", function (event) {

    // Number keys
    if (event.key >= "0" && event.key <= "9") {
        appendNumber(event.key);
    }

    // Decimal point
    else if (event.key === ".") {
        appendDecimal();
    }

    // Operators
    else if (event.key === "+") {
        chooseOperation("+");
    }

    else if (event.key === "-") {
        chooseOperation("-");
    }

    else if (event.key === "*") {
        chooseOperation("×");
    }

    else if (event.key === "/") {
        event.preventDefault();
        chooseOperation("÷");
    }

    // Calculate result
    else if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    // Delete last digit
    else if (event.key === "Backspace") {
        deleteNumber();
    }

    // Clear calculator
    else if (event.key === "Escape") {
        clearCalculator();
    }

    // Percentage
    else if (event.key === "%") {
        calculatePercentage();
    }

});

// Theme Toggle
const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");

    if (document.body.classList.contains("dark-mode")) {
        themeToggle.textContent = "☀️ Light Mode";
    } else {
        themeToggle.textContent = "🌙 Dark Mode";
    }
});