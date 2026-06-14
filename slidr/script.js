const images = [
    "images1234/img2.jpg",
    "images1234/img3.jpg",
    "images1234/img4.jpg"
];
let imag = 0;

const slide = document.getElementById("slide");

function ShowSlide() {
    slide.src = images[imag];
}
function nextSlide() {
    imag++;
    if(imag >=images.length){
        imag = 0;
    }
    ShowSlide();
}
function prevSlide() {
    imag--;
    if(imag < 0) {
        imag = images.length - 1;
    }
    ShowSlide();
}