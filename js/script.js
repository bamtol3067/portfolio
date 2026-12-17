const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-menu a");

menuToggle.addEventListener("click", function () {
    navMenu.classList.toggle("active");
});

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        navMenu.classList.remove("active");
    });
});

const tabButtons = document.querySelectorAll(".tab-button");
const tabContents = document.querySelectorAll(".tab-content");

tabButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        tabButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        tabContents.forEach(function (content) {
            content.classList.remove("active");
        });

        button.classList.add("active");

        const target = button.dataset.tab;

        document.getElementById(target).classList.add("active");
    });
});

if (typeof AOS !== "undefined") {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100,
        easing: "ease-out",
        disable: function () {
            return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        }
    });
}