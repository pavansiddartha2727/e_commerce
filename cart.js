// Add product to cart
function addToCart(name, price, image) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.push({ name, price, image });
    localStorage.setItem('cart', JSON.stringify(cart));
    alert(name + " added to cart!");
}

// Buy now: add to cart then go to cart page
function buyNow(name, price, image) {
    addToCart(name, price, image);
    window.location.href = 'cart.html';
}

// Load cart items (for cart.html)
function loadCart() {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    let container = document.getElementById('cartItems');
    container.innerHTML = '';
    let total = 0;
    cart.forEach((item, index) => {
        total += parseInt(item.price);
        let div = document.createElement('div');
        div.innerHTML = `
            <img src="${item.image}" width="50">
            <b>${item.name}</b> | ₹${item.price}
            <button onclick="removeItem(${index})">Remove</button>
        `;
        container.appendChild(div);
    });
    document.getElementById('total').innerText = 'Total: ₹' + total;
}

// Remove single item
function removeItem(index) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart.splice(index, 1);
    localStorage.setItem('cart', JSON.stringify(cart));
    loadCart();
}

// Clear entire cart
function clearCart() {
    localStorage.removeItem('cart');
    loadCart();
}
