let display = document.getElementById("display");

let firstNumber = "";
let operator = "";
let currentNumber = "";


function input(button) {

    let value = button.value;


    // DEL button
    if (value === "del") {

        if (currentNumber !== "") {
            currentNumber = currentNumber.slice(0, -1);
        }

        display.value = firstNumber + operator + currentNumber;

        return;
    }
    
    // AC button
    if (value === "AC") {
        
        firstNumber = "";
        operator = "";
        currentNumber = "";
        
        display.value = "";
        
        return;
    }
    
    
    // Equal button
    if (value === "=") {
        
        calculate();
        
        return;
    }
    //checked
    

    // Operators
    if (value === "+" ||
        value === "-" ||
        value === "*" ||
        value === "/" ||
        value === "%") {

        // If we already have a complete expression,
        // calculate it first.
        if (firstNumber !== "" &&
            operator !== "" &&
            currentNumber !== "") {

            calculate();
        }


        // If this is the first operator
        if (firstNumber === "") {

            firstNumber = currentNumber;
            currentNumber = "";
        }

        operator = value;

        display.value = firstNumber + operator;

        return;
    }


    // Numbers and decimal
    currentNumber += value;

    display.value = firstNumber + operator + currentNumber;
}



function calculate() {

    if (firstNumber === "" ||
        operator === "" ||
        currentNumber === "") {

        return;
    }


    let num1 = Number(firstNumber);
    let num2 = Number(currentNumber);

    let result;


    if (operator === "+") {

        result = num1 + num2;
    }

    else if (operator === "-") {

        result = num1 - num2;
    }

    else if (operator === "*") {

        result = num1 * num2;
    }

    else if (operator === "/") {

        if (num2 === 0) {
            display.value = "Cannot divide by 0";
            return;
        }

        result = num1 / num2;
    }

    else if (operator === "%") {

        result = num1 * (num2/100);
    }


    // Result becomes the new first number
    firstNumber = String(result);

    // Reset operator and second number
    operator = "";
    currentNumber = "";

    display.value = firstNumber;
}