// მომხმარებელს საიტიდან შემოაყვანინეთ რაიმე რიცხვი,
// ამ რიცხვს შემდეგ დაუმატეთ 10 და შეინახეთ ახალ ცვლადში,
// თუ შედეგი იქნება ლუწი, დაილოგოს true, თუ არა false


let userInput = Number(prompt("Enter Your desired Numbers: "))

let newNumber = userInput + 10;

console.log(newNumber % 2 == 0);
