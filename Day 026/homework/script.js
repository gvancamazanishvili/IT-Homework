// Boarding pass

// part 1
let fullname = prompt("Enter your name: ");
let age  = +prompt("Enter your age: ");
let luggage = +prompt("Enter your luggage weight: ");
let baseCity = 'TBS';
let destination = prompt("Enter your dastination: ");
let basePrice = 300

// part 2
fullname  = fullname.toUpperCase();
destination  = destination.slice(0, 3).toUpperCase();

// part 3
let gate = Math.floor(Math.random()  * 20) + 1;
let seatRow = Math.floor(Math.random() * 35) + 1;
let flightNumber = Math.floor(Math.random() * 9000) + 1000;


// part 4
let discount = 0
if (age < 12){
    discount = 50;
}else if(age < 18){
    discount = 25;
}else if(age > 65){
    discount = 30;
}else{
    discount = 0
}

// final price

let limit = 20
let ticketPrice = basePrice - (basePrice * discount / 100)
let extraWeight = luggage - limit;
const extraFee = luggage > limit ? extraWeight * 8 : 0;

let totalPrice = ticketPrice + extraFee;

// part 5
const planeClass = totalPrice > 400 ? "Business 💎" : "Economy";

// part 6

const div = document.getElementById("div");

div.innerHTML = `
    <div>სახელი გვარი: <h1>${fullname}</h1></div>
    <p>მარშრუტი: ${baseCity} -> ${destination}</p>
    <p>რეისის ნომერი: SK-${flightNumber}</p>
    <p>ჭიშკარი: ${gate} | ადგილი: ${seatRow}</p>
    <p>კლასი: ${planeClass}</p>
    <p>ფასდაკლება: ${discount > 0 ? `${discount}%` : "ფასდაკლების გარეშე"}</p>
    <p>ბარგის სტატუსი: ${
        luggage <= limit
        ? `<span style="color: green;">ლიმიტშია</span>`
        : `<span style="color: red;">ზედმეტი წონა ${extraWeight} -  ${extraFee}₾</span>`
    }</p>
    <p>ფასი: ${totalPrice.toFixed(2)} ₾</p>
    <button ${age < 18 ? "disabled" : ""}>CHECK IN</button>
`;
