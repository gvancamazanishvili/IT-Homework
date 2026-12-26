// 1.  მომხმარებელს ჯერ შემოაყვანინეთ საწყისი რიცხვი, ხოლო მეორე პროპმპტით
//     საბოლოო, დაბეჭდეთ რენდომული რიცხვი ამ ინტერვალიდან;


let num1 = +prompt("Enter your desired number to generate: ");
let num2 = +prompt("Enter your desired number to generate: ");
console.log(Math.floor(Math.random() * (num1 - num2) + num1));