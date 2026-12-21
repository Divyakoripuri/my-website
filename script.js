

let cart = [];

function addToCart(name, price) {
    cart.push({ name, price });
    updateCart();
}

function updateCart() {
    const items = document.getElementById("cart-items");
    const count = document.getElementById("cart-count");
    const total = document.getElementById("cart-total");

    count.textContent = cart.length;

    if (cart.length === 0) {
        items.textContent = "Your cart is empty.";
    } else {
        items.innerHTML = cart.map((book, index) =>
            `<p>${book.name} - ₹${book.price}
            <button onclick="removeFromCart(${index})">Remove</button></p>`
        ).join("");
    }

    total.textContent = "Total: ₹" +
        cart.reduce((sum, book) => sum + book.price, 0);
}

function removeFromCart(index) {
    cart.splice(index, 1);
    updateCart();
}

document.getElementById("search").addEventListener("input", function() {
    const searchText = this.value.toLowerCase();

    document.querySelectorAll(".book-card").forEach(card => {
        card.style.display = card.textContent.toLowerCase()
            .includes(searchText) ? "" : "none";
    });
});
