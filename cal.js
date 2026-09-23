// // // // //creating a calculator


// // // // //addition function, takes two integer and returns its sum.
// // // // function add(a, b){
// // // //     return a+b;
// // // // }

// // // // //subtract function, takes two integer as input and returns its difference.
// // // // function subtract(a, b){
// // // //     return a-b;
// // // // }

// // // // //multiple function, takes two integer as input and returns its product.
// // // // function multiple(a, b){
// // // //     return a*b;
// // // // }

// // // // //divide function, takes two integer as input and returns its quotient.
// // // // function divide(a, b){
// // // //     return a/b;
// // // // }

// // // // //percent function, takes two integer and find the b% of a.
// // // // function percent(a, b){
// // // //     let p= a*(b/100);
// // // //     return p;
// // // // }


// // // // //taking input from user and converting it into number.
// // // // let a=Number(prompt("Enter first number: "));

// // // // //taking input of the operation required.
// // // // let c=prompt("Enter the operation required: ");

// // // // //taking input from user and converting it into number.
// // // // let b=Number(prompt("Enter second number: "));



// // // // //applying switch statement to call the function required by the user.
// // // // switch (c){
// // // //     case "+":
// // // //         console.log(`${a} + ${b} = ${add(a,b)}`);
// // // //         break;
// // // //     case "-":
// // // //         console.log(`${a} - ${b} = ${subtract(a,b)}`);
// // // //         break;
// // // //     case "*":
// // // //         console.log(`${a} * ${b} = ${multiple(a,b)}`);
// // // //         break;
// // // //     case "/":
// // // //         console.log(`${a} / ${b} = ${divide(a,b)}`);
// // // //         break;
// // // //     case "%":
// // // //         console.log(`${a} % ${b} = ${percent(a,b)}`);
// // // //         break;
// // // //     default:
// // // //         console.log("Check the operator entered...");
// // // // }


// // // // function input(button){
// // // //     let a= button.value;
// // // //     console.log(a);
// // // // }


// // // // a.onclick=()=>{
// // // //     console.log(a);
// // // // }



// // // let display = document.getElementById("display");

// // // function input(button) {
// // //     let value = button.value;

// // //     // Clear
// // //     if (value == "AC") {
// // //         display.value = "";
// // //     }

// // //     // Equal
// // //     else if (value == "=") {
// // //         try {
// // //             let expression = display.value;

// // //             // Convert X into multiplication
// // //             //expression = expression.replace(/X/g, "*");

// // //             // Convert percentage
// // //             expression = expression.replace(/(\d+)%/g, "$1/100");

// // //             display.value = eval(expression);
// // //         }
// // //         catch {
// // //             display.value = "Error";
// // //         }
// // //     }

// // //     // Multiplication
// // //     else if (value == "X") {
// // //         display.value += "*";
// // //     }

// // //     // Percentage
// // //     else if (value == "%") {
// // //         display.value += "%";
// // //     }

// // //     // All other buttons
// // //     else {
// // //         display.value += value;
// // //     }
// // // }



// // let display = document.getElementById("display");

// // let firstNumber = "";
// // let operator = "";
// // let result = "";

// // function input(button) {
// //     let value = button.value;

// //     // AC
// //     if (value == "AC") {
// //         display.value = "";
// //         firstNumber = "";
// //         operator = "";
// //         result = "";
// //     }

// //     // Backspace
// //     else if (value == "del") {
// //         display.value = display.value.slice(0, -1);
// //     }

// //     // Operator button
// //     else if (value == "+" || value == "-" || value == "*" || value == "/") {

// //         // If we already have first number and operator,
// //         // calculate the previous expression first
// //         if (firstNumber != "" && operator != "" && display.value != "") {

// //             let secondNumber = Number(display.value);

// //             if (operator == "+") {
// //                 result = Number(firstNumber) + secondNumber;
// //             }
// //             else if (operator == "-") {
// //                 result = Number(firstNumber) - secondNumber;
// //             }
// //             else if (operator == "*") {
// //                 result = Number(firstNumber) * secondNumber;
// //             }
// //             else if (operator == "/") {
// //                 result = Number(firstNumber) / secondNumber;
// //             }

// //             // Show result
// //             display.value = result;

// //             // Result becomes first number
// //             firstNumber = result;
// //         }
// //         else {
// //             // First operator
// //             firstNumber = display.value;
// //         }

// //         // Current operator becomes new operator
// //         operator = value;

// //         // Clear display so user can enter next number
// //         display.value = "";
// //     }

// //     // Equal
// //     else if (value == "=") {

// //         if (firstNumber != "" && operator != "" && display.value != "") {

// //             let secondNumber = Number(display.value);

// //             if (operator == "+") {
// //                 result = Number(firstNumber) + secondNumber;
// //             }
// //             else if (operator == "-") {
// //                 result = Number(firstNumber) - secondNumber;
// //             }
// //             else if (operator == "*") {
// //                 result = Number(firstNumber) * secondNumber;
// //             }
// //             else if (operator == "/") {
// //                 result = Number(firstNumber) / secondNumber;
// //             }

// //             display.value = result;

// //             firstNumber = result;
// //             operator = "";
// //         }
// //     }

// //     // Numbers
// //     else {
// //         display.value += value;
// //     }
// // }


// let display = document.getElementById("display");

// let firstNumber = "";
// let operator = "";

// function input(button) {

//     let value = button.value;

//     // AC
//     if (value == "AC") {
//         display.value = "";
//         firstNumber = "";
//         operator = "";
//     }

//     // Backspace
//     else if (value == "X") {
//         display.value = display.value.slice(0, -1);
//     }

//     // Operator
//     else if (value == "+" || value == "-" ||
//              value == "*" || value == "/") {

//         // If an operator and two operands already exist,
//         // calculate them first
//         if (firstNumber != "" && operator != "" && display.value != "") {

//             let secondNumber = Number(display.value);

//             if (operator == "+") {
//                 firstNumber = Number(firstNumber) + secondNumber;
//             }
//             else if (operator == "-") {
//                 firstNumber = Number(firstNumber) - secondNumber;
//             }
//             else if (operator == "*") {
//                 firstNumber = Number(firstNumber) * secondNumber;
//             }
//             else if (operator == "/") {
//                 firstNumber = Number(firstNumber) / secondNumber;
//             }

//             display.value = firstNumber;
//         }
//         else {
//             firstNumber = display.value;
//         }

//         operator = value;

//         // DON'T clear the display
//         display.value += value;
//     }

//     // Equal
//     else if (value == "=") {

//         if (firstNumber != "" && operator != "") {

//             // Find the second number from the expression
//             let expression = display.value;
//             let secondNumber = expression.substring(
//                 expression.lastIndexOf(operator) + 1
//             );

//             secondNumber = Number(secondNumber);

//             if (operator == "+") {
//                 firstNumber = Number(firstNumber) + secondNumber;
//             }
//             else if (operator == "-") {
//                 firstNumber = Number(firstNumber) - secondNumber;
//             }
//             else if (operator == "*") {
//                 firstNumber = Number(firstNumber) * secondNumber;
//             }
//             else if (operator == "/") {
//                 firstNumber = Number(firstNumber) / secondNumber;
//             }

//             display.value = firstNumber;

//             operator = "";
//         }
//     }

//     // Number / decimal
//     else {
//         display.value += value;
//     }
// }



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