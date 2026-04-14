let buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(btn => {
    btn.addEventListener("click", function() {
        let name = this.getAttribute("data-name");
        let price = Number(this.getAttribute("data-price"));

        addToCart(name, price);
    });
});

let cart = [];

function loadCart() {
    let data = localStorage.getItem("cart");
    if (data) cart = JSON.parse(data);
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function addToCart(name, price) {
    cart.push({ name, price });

    saveCart();
    updateBadge();
}

function updateBadge() {
    let badge = document.querySelector(".cart-badge");
    badge.textContent = cart.length;
}

window.onload = function() {
    loadCart();
    updateBadge();
}