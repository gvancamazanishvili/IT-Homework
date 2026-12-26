// შექმენით h2 თეგი და შეინახეთ JS ფაილში.
// მოცემულია პაროლი:  "abc123" 
    
// მომხმარებელს პრომპტით ჰკითხეთ პაროლი,
// თუ გამოიცნობს, მაშინ h2 ში მწვანედ დაიბეჭდოს "Welcome",
// თუ ვერა, წითლად "User not found..."
    


let message = document.getElementById("message");


let password = "abc123";
let userInput = prompt("Enter your password: ");

if(userInput == password){
    message.innerHTML = "Welcome"
    message.style.color = "green"
}else{
    message.innerHTML = "User not found..."
    message.color = "red"
}