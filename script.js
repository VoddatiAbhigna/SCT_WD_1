window.addEventListener("scroll", function () {
    let navbar = document.getElementById("navbar");

    // Navbar effect
    if (window.scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    // Active links
    let sections = document.querySelectorAll(".section");
    let navLinks = document.querySelectorAll("nav ul li a");

    sections.forEach((section, index) => {
        if (window.scrollY >= section.offsetTop - 60) {
            navLinks.forEach(link => link.classList.remove("active"));
            navLinks[index].classList.add("active");
        }
    });

    // Progress bar
    let scrollTop = document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let progress = (scrollTop / height) * 100;
    document.getElementById("progressBar").style.width = progress + "%";

    // Fade animation
    let fades = document.querySelectorAll(".fade");
    fades.forEach(fade => {
        if (window.scrollY > fade.offsetTop - 500) {
            fade.classList.add("show");
        }
    });
});

// Mobile menu
let toggle = document.querySelector(".menu-toggle");
let menu = document.querySelector("nav ul");

toggle.addEventListener("click", () => {
    menu.classList.toggle("show");
});