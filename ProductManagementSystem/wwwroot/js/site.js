const darkModeButton = document.getElementById("darkModeToggle");

if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark-mode");

    if (darkModeButton) {
        darkModeButton.innerText = "☀ Light";
    }
}

if (darkModeButton) {
    darkModeButton.addEventListener("click", function () {
        document.body.classList.toggle("dark-mode");

        if (document.body.classList.contains("dark-mode")) {
            localStorage.setItem("theme", "dark");
            darkModeButton.innerText = "☀ Light";
        } else {
            localStorage.setItem("theme", "light");
            darkModeButton.innerText = "🌙 Dark";
        }
    });
}
let cartCount = localStorage.getItem("cartCount") || 0;

const cartCounter = document.getElementById("cartCounter");

if (cartCounter) {
    cartCounter.innerText = `Cart (${cartCount})`;
}

function addToCart() {

    cartCount++;

    localStorage.setItem("cartCount", cartCount);

    if (cartCounter) {
        cartCounter.innerText = `Cart (${cartCount})`;
    }
}