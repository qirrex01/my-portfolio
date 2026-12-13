console.log("Привет, мир!");
let userName = prompt("Как вас зовут?");
if (userName) {
    alert("Привет, " + userName + "!");
}

const myButton = document.getElementById("myBtn");
myButton.addEventListener("click", function () {
    alert("Кнопка нажата!");
});

let clickCount = 0;
const counterButton = document.getElementById("counterBtn");

counterButton.addEventListener("click", function () {
    clickCount += 1;
    console.log("Количество кликов: " + clickCount);
});
console.log("Git настроен!");