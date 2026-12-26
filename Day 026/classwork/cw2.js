    // 2.  შექმენით ქარდი, რომლის background-color ყოველ დარეფრეშებაზე უნდა იყოს სხვადასხვა
    // რენდომული ფერის

const div = document.getElementById("div");

const hue = Math.floor(Math.random() * 360);
const randomColor = `hsl(${hue}, 70%, 42%)`;

card.style.backgroundColor = randomColor;
