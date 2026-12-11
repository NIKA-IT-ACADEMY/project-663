// burger menu
// JS მხოლოდ .open კლასს ცვლის, ანიმაცია style.css-ის media query-შია
const burgerBtn = document.querySelector(".burger");
const nav = document.querySelector(".nav");

burgerBtn.addEventListener("click", function () {
  nav.classList.toggle("open");

  if (nav.classList.contains("open")) {
    burgerBtn.textContent = "✕";
  } else {
    burgerBtn.textContent = "☰";
  }
});
