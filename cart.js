function getCart() {
    const cart = localStorage.getItem('cart');
    return cart ? JSON.parse(cart) : [];
}

function setCart(cart) {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartDisplay();
    // Sepet sayfasındaysak listeyi de güncelle
    if (typeof displayCart === 'function') {
        displayCart();
    }
}

function addToCart(id, name, price) {
    const cart = getCart();
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id, name, price, quantity: 1 });
    }
    setCart(cart);
    showToast();
}

function decreaseQuantity(id) {
    const cart = getCart();
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity -= 1;
        if (existing.quantity <= 0) {
            const index = cart.findIndex(item => item.id === id);
            cart.splice(index, 1);
        }
        setCart(cart);
    }
}

function removeFromCart(id) {
    const cart = getCart();
    const index = cart.findIndex(item => item.id === id);
    if (index > -1) {
        cart.splice(index, 1);
    }
    setCart(cart);
}

function clearCart() {
    setCart([]);
}

function updateCartDisplay() {
    const cart = getCart();
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartElement = document.getElementById('cart');
    if (cartElement) {
        cartElement.innerHTML = `<a href="cart.html" style="color: inherit; text-decoration: none;">Sepet: ${totalItems} ürün</a>`;
    }
}

function showToast() {
    const toast = document.getElementById('toast');
    if (toast) {
        toast.className = "toast show";
        setTimeout(function(){ toast.className = toast.className.replace("show", ""); }, 3000);
    }
}

// Sayfa yüklenince güncelle
updateCartDisplay();