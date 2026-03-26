const menuToggle = document.querySelector(".menu-toggle");
const navPanel = document.querySelector(".nav-panel");

if (menuToggle && navPanel) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navPanel.classList.toggle("is-open");
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navPanel.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navPanel.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    document.addEventListener("click", (event) => {
        const clickedInsideNav = navPanel.contains(event.target) || menuToggle.contains(event.target);
        if (!clickedInsideNav) {
            navPanel.classList.remove("is-open");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));

document.querySelectorAll("[data-password-toggle]").forEach((button) => {
    button.addEventListener("click", () => {
        const field = document.querySelector(button.dataset.passwordToggle);
        if (!field) {
            return;
        }

        const isPassword = field.getAttribute("type") === "password";
        field.setAttribute("type", isPassword ? "text" : "password");
        button.textContent = isPassword ? "Hide" : "Show";
    });
});

const showToast = (message) => {
    const currentToast = document.querySelector(".toast");
    if (currentToast) {
        currentToast.remove();
    }

    const toast = document.createElement("div");
    toast.className = "toast";
    toast.textContent = message;
    document.body.appendChild(toast);

    window.setTimeout(() => {
        toast.remove();
    }, 3200);
};

document.querySelectorAll("[data-demo-form]").forEach((form) => {
    form.addEventListener("submit", (event) => {
        event.preventDefault();
        showToast("Frontend demo submitted successfully. Connect a backend next if you want live data.");
        form.reset();
    });
});

const year = document.getElementById("year");
if (year) {
    year.textContent = new Date().getFullYear();
}

const bookingDate = document.getElementById("booking-date");
if (bookingDate) {
    const today = new Date().toISOString().split("T")[0];
    bookingDate.setAttribute("min", today);
}
