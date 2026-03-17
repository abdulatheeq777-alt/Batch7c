let cart = JSON.parse(localStorage.getItem("cart")) || [];

function addToCart(name, price) {
    cart.push({name, price});
    localStorage.setItem("cart", JSON.stringify(cart));
    alert("Added to cart!");
}

function displayCart() {
    let cartDiv = document.getElementById("cart");
    let total = 0;
    cartDiv.innerHTML = "";

    cart.forEach(item => {
        total += item.price;
        cartDiv.innerHTML += `
            <div class="cart-item">
                <p>${item.name}</p>
                <p>$${item.price}</p>
            </div>
        `;
    });

    document.getElementById("total").innerText = total;
}
