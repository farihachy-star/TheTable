const hamburger = document.getElementById("hamburger");
const menu1 = document.getElementById("menu1");
const menu2 = document.getElementById("menu2");

hamburger.addEventListener("click", () => {
    menu1.classList.toggle("active");
    menu2.classList.toggle("active");
    hamburger.classList.toggle("active");
});