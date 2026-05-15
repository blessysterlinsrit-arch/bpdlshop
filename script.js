let searchInput = document.getElementById("searchInput");

/* ---------------- ADD TO CART ---------------- */

function addToCart(name, price) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
        name: name,
        price: Number(price)
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(name + " added to cart!");

    window.location.href = "cart.html";
}

/* ---------------- SEARCH FUNCTION ---------------- */

if (searchInput) {

    searchInput.addEventListener("keyup", function () {

        let filter = searchInput.value.toLowerCase();

        let products = document.querySelectorAll(".product-card");

        products.forEach(product => {

            let text = product.innerText.toLowerCase();

            if (text.includes(filter)) {
                product.style.display = "block";
            } else {
                product.style.display = "none";
            }

        });

    });

}

/* ---------------- CATEGORY FILTER ---------------- */

function filterCategory(category) {

    let products = document.querySelectorAll(".product-card");

    products.forEach(product => {

        let productCategory = product.getAttribute("data-category");

        if (category === "all" || productCategory === category) {
            product.style.display = "block";
        } else {
            product.style.display = "none";
        }

    });

}

/* ---------------- OPEN PRODUCT PAGE ---------------- */

function openProduct(name, price, image, description) {

    localStorage.setItem("productName", name);
    localStorage.setItem("productPrice", price);
    localStorage.setItem("productImage", image);
    localStorage.setItem("productDescription", description);

    window.location.href = "product.html";

}

/* ---------------- LOAD PRODUCT DETAILS (SAFE FIXED) ---------------- */

if (window.location.pathname.includes("product.html")) {

    const nameEl = document.getElementById("name");
    const priceEl = document.getElementById("price");
    const imageEl = document.getElementById("image");
    const descEl = document.getElementById("description");

    const name = localStorage.getItem("productName");
    const price = localStorage.getItem("productPrice");
    const image = localStorage.getItem("productImage");
    const description = localStorage.getItem("productDescription");

    if (nameEl) nameEl.textContent = name || "No product found";
    if (priceEl) priceEl.textContent = "₹" + (price || "0");
    if (imageEl) imageEl.src = image || "";
    if (descEl) descEl.textContent = description || "";
}

/* ---------------- LOAD CART (SAFE FIXED) ---------------- */

function loadCart() {

    let cartItems = document.getElementById("cart-items");
    let totalEl = document.getElementById("total");

    if (!cartItems || !totalEl) return;

    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    let total = 0;

    cartItems.innerHTML = "";

    if (cart.length === 0) {

        cartItems.innerHTML = "<h3>Your cart is empty 🛒</h3>";
        totalEl.textContent = "";
        return;
    }

    cart.forEach((item, index) => {

        total += Number(item.price);

        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>₹${item.price}</p>
                <button onclick="removeItem(${index})">Remove</button>
            </div>
        `;
    });

    totalEl.textContent = "Total: ₹" + total;
}

/* ---------------- REMOVE ITEM ---------------- */

function removeItem(index) {

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.splice(index, 1);

    localStorage.setItem("cart", JSON.stringify(cart));

    loadCart();
}

/* ---------------- CURRENT PRODUCT ADD TO CART ---------------- */

function addCurrentProductToCart() {

    const name = localStorage.getItem("productName");
    const price = Number(localStorage.getItem("productPrice"));

    addToCart(name, price);
}

/* ---------------- AUTO LOAD CART PAGE ---------------- */

if (window.location.pathname.includes("cart.html")) {
    loadCart();
}

/* ---------------- PLACE ORDER ---------------- */

function placeOrder() {

    let name = document.getElementById("customerName").value;

    if (name === "") {
        alert("Please enter your name");
        return;
    }

    alert("Order placed successfully 🎉");

    localStorage.removeItem("cart");

    window.location.href = "index.html";
}

/* ---------------- LOGIN ---------------- */

function loginUser() {

    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;

    if (username === "" || password === "") {
        alert("Please fill all fields");
        return;
    }

    alert("Login Successful 🎉");

    localStorage.setItem("loggedInUser", username);

    window.location.href = "index.html";
}