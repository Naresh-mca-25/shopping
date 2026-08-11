let cart = [];


let total = 0;

function addToCart(name, price) {

    const product = {
        name: name,
        price: price
    };
    cart.push(product);

    total += price;
    updateCart();

}

function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const totalPrice = document.getElementById("total-price");
    const cartCount = document.getElementById("cart-count");

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML =
        "<p class='empty-cart'>Your cart is empty.</p>";

        totalPrice.innerHTML = "₹0";

        cartCount.innerHTML = "0";

        return;

    }
    cart.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "cart-item";

        div.innerHTML = `

            <div>

                <h4>${item.name}</h4>

                <p>₹${item.price.toLocaleString()}</p>

            </div>

            <button class="remove-btn"
            onclick="removeItem(${index})">

                Remove

            </button> `;

        cartItems.appendChild(div);
    });
    totalPrice.innerHTML =
        "₹" + total.toLocaleString();

    cartCount.innerHTML =
        cart.length;

}

function removeItem(index) {

    // Reduce Total Amount
    total -= cart[index].price;

    // Remove Product
    cart.splice(index, 1);

    // Refresh Cart
    updateCart();

}

function clearCart() {

    if (cart.length === 0) {

        alert("Your cart is already empty!");

        return;

    }

    let confirmClear = confirm(
        "Do you want to clear all items from the cart?"
    );

    if (confirmClear) {

        cart = [];

        total = 0;

        updateCart();

    }

}

function checkout() {

    if (cart.length === 0) {

        alert("Your cart is empty!");

        return;

    }

    alert(
        "🎉 Order Placed Successfully!\n\n" +
        "Total Amount : ₹" +
        total.toLocaleString() +
        "\n\nThank you for shopping with Naresh Store!"
    );
    cart = [];

    total = 0;

    updateCart();

}

function openCart() {

    document
        .getElementById("cartSidebar")
        .classList.add("active");

}

function closeCart() {

    document
        .getElementById("cartSidebar")
        .classList.remove("active");

}

const searchInput = document.querySelector(".search-box input");

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let value = this.value.toLowerCase();

        let products =
            document.querySelectorAll(".product-card");

        products.forEach(function (product) {

            let name =
                product.querySelector("h3")
                .textContent
                .toLowerCase();

            if (name.includes(value)) {

                product.style.display = "block";

            } else {

                product.style.display = "none";

            }

        });

    });

}

const shopBtn = document.querySelector(".hero button");

if (shopBtn) {

    shopBtn.addEventListener("click", function () {

        document
            .querySelector(".products")
            .scrollIntoView({
                behavior: "smooth"
            });

    });

}

window.onload = function () {

    updateCart();

    console.log("✅ Naresh Store Loaded Successfully");

};