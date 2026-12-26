let userInfo = prompt("Enter your favorite car: ");
let word = "Lada"

if(userInfo.trim().length < 3){
    console.log("The word must be greater then 3");
}else{
    let sentence = "My Favorite Car is LADA.";
    console.log(sentence.replace("LADA", userInfo.trim()));
}




// მოცემულია ტექსტი:    
// მომხმარელს სთხოვეთ შემოიყვანოს საუკეთესო ბრენდი, ოღონდ მინიმუმ 3 ასობგერა
// უნდა ჩაწეროს, რა ბრენდსაც შემოიყვანს ამ წინადადებაში "LADA" მაგ სიტყვით
// უნდა შეიცვასლოს
