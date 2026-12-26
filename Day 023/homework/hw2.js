
let firstNum = +prompt("Enter your first number: ");
let secondNumber = +prompt("Enter your second Number: ");
let operator = prompt("Enter your operator: + - * or / ");


if(operator == "+"){
    console.log(firstNum + secondNumber);
}else if(operator == "-"){
    console.log(firstNum - secondNumber);
}else if(operator == "*"){
    console.log(firstNum * secondNumber);
}else if(operator == "/"){
    console.log(firstNum / secondNumber);
}
