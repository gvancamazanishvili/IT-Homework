

let userAge = +prompt("Enter your age: ")

if(userAge < 5){
    console.log("შესვლა უფასოა");
}else if( userAge > 5 && userAge  < 12){
    console.log("გადასახდელია 15₾");
}else if(userAge > 12 && userAge < 18){
    console.log("გადასახდელია 25 ლარი");
}else{
    console.log("გადასახდელია 35 ლარი");
}