let cart = [];

let buttons = document.querySelectorAll(".add-to-cart");

buttons.forEach(btn => {
    btn.addEventListener("click", function () {

        let name = this.dataset.name;
        let price = Number(this.dataset.price);
        let img = this.dataset.img;

        addToCart(name, price, img);
    });
});

function addToCart(name, price, img) {

    let existing = cart.find(item => item.name === name);

    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1,
            img: img
        });
    }

    saveCart()
    updateBadge();
    console.log(cart);
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function loadCart() {
    let data = localStorage.getItem("cart");

    if (data) {
        cart = JSON.parse(data);

        cart.forEach(item => {
            if (!item.quantity) {
                item.quantity = 1;
            }
            if (!item.img) {
                item.img = "";
            }
        });
    }
}

function renderCart() {
    let cartDiv = document.getElementById("cart");
    if (!cartDiv) return;

    cartDiv.innerHTML = "";

    cart.forEach((item, index) => {
        cartDiv.innerHTML += `
            <div class="card mb-3" style="max-width: 540px;">
                <div class="row g-0">
                    
                    <div class="col-md-4">
                        <img src="${item.img}" class="img-fluid">
                    </div>
                    
                    <div class="col-md-8">
                        <div class="card-body">
                            <h5 class="card-title">${item.name}</h5>
                            <p class="card-text">Price: ${item.price}</p>
                            <p class="card-text">Quantity: ${item.quantity}</p>

                            <button onclick="removeItem(${index})">
                                Delete
                            </button>

                        </div>
                    </div>

                </div>
            </div>
        `;
    });
}
function updateBadge() {
    let badge = document.querySelector(".cart-badge");

    console.log("badge:", badge);
    console.log("cart:", cart);

    if (!badge) return;

    let total = 0;

    cart.forEach(item => {
        total += item.quantity;
    });

    badge.textContent = total;
}
window.onload = function () {
    loadCart();
    renderCart();
    updateBadge();
}

function removeItem(index) {
    cart.splice(index, 1);
    saveCart();
    renderCart();
    updateBadge();
}
