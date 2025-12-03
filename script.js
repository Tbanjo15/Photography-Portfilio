// Theme Toggle
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-theme");
    root.setAttribute(
        "data-theme",
        currentTheme === "light" ? "dark" : "light"
    );
});

// Mobile Menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});
