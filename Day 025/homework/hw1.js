let userInput = prompt("Enter your name: ");

if(userInput.trim().length > 4){
    console.log(`Your name is ${userInput} and is made of ${userInput.length} letters`);
}else{
    console.log("the name is shorter then 4 letters");
}

let number = 5.412562
console.log(number.toFixed(1))