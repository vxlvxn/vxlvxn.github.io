const menuToggle = document.getElementById("menuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileNavLinks = document.querySelectorAll(".mobile-nav a");
const topbar = document.querySelector(".mobile-topbar");

let lastScrollY = window.scrollY;

window.addEventListener("scroll", () => {
    if (!topbar || mobileMenu.classList.contains("is-open")) return;
    const currentY = window.scrollY;
    if (currentY > lastScrollY && currentY > 200) {
        topbar.classList.add("hidden");
    } else {
        topbar.classList.remove("hidden");
    }
    if (currentY > 100) {
        topbar.classList.add("scrolled");
    } else {
        topbar.classList.remove("scrolled");
    }
    lastScrollY = currentY;
});

function closeMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.remove("is-open");
    mobileMenu.setAttribute("aria-hidden", "true");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

function openMenu() {
    if (!mobileMenu || !menuToggle) return;
    mobileMenu.classList.add("is-open");
    mobileMenu.setAttribute("aria-hidden", "false");
    menuToggle.classList.add("active");
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.classList.add("menu-open");
}

if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", () => {
        if (mobileMenu.classList.contains("is-open")) {
            closeMenu();
        } else {
            openMenu();
        }
    });
}

if (mobileNavLinks.length) {
    mobileNavLinks.forEach((link) => {
        link.addEventListener("click", closeMenu);
    });
}

window.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
});

window.addEventListener("resize", () => {
    closeMenu();
});
