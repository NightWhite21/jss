const randomColor = '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');

let button = document.getElementById("btn");

let title = document.getElementById("title");

button.onclick = function () {

    title.innerText="Ти натиснув кнопку";
    document.body.style.backgroundColor =randomColor;
    document.body.style.color ="randomColor"
};