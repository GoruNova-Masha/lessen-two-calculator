const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const orderLink = document.querySelector("#order-link");

if (menuToggle && menu) {
  menuToggle.addEventListener("click", () => {
    menu.classList.toggle("is-open");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.remove("is-open"));
  });
}

if (orderLink) {
  orderLink.addEventListener("click", (event) => {
    event.preventDefault();
    alert("Спасибо за интерес! Замените ссылку на ваш реальный Telegram для приёма заказов.");
  });
}
