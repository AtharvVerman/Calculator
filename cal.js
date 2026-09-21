// //creating a calculator


// //addition function, takes two integer and returns its sum.
// function add(a, b){
//     return a+b;
// }

// //subtract function, takes two integer as input and returns its difference.
// function subtract(a, b){
//     return a-b;
// }

// //multiple function, takes two integer as input and returns its product.
// function multiple(a, b){
//     return a*b;
// }

// //divide function, takes two integer as input and returns its quotient.
// function divide(a, b){
//     return a/b;
// }

// //percent function, takes two integer and find the b% of a.
// function percent(a, b){
//     let p= a*(b/100);
//     return p;
// }


// //taking input from user and converting it into number.
// let a=Number(prompt("Enter first number: "));

// //taking input of the operation required.
// let c=prompt("Enter the operation required: ");

// //taking input from user and converting it into number.
// let b=Number(prompt("Enter second number: "));



// //applying switch statement to call the function required by the user.
// switch (c){
//     case "+":
//         console.log(`${a} + ${b} = ${add(a,b)}`);
//         break;
//     case "-":
//         console.log(`${a} - ${b} = ${subtract(a,b)}`);
//         break;
//     case "*":
//         console.log(`${a} * ${b} = ${multiple(a,b)}`);
//         break;
//     case "/":
//         console.log(`${a} / ${b} = ${divide(a,b)}`);
//         break;
//     case "%":
//         console.log(`${a} % ${b} = ${percent(a,b)}`);
//         break;
//     default:
//         console.log("Check the operator entered...");
// }


function input(){
    let a= document.getElementById("x").value;
    console.log(a);
}


// a.onclick=()=>{
//     console.log(a);
// }
