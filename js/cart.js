//const cart = [] ;
// cart.js
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Function to save cart to localStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Function to update cart count in header
function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const headerCartIcon = document.querySelector('header .ri-shopping-cart-line');
    
    if (headerCartIcon) {
        const existingBadge = headerCartIcon.parentElement.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }
        
        if (count > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = count;
            headerCartIcon.parentElement.appendChild(badge);
        }
    }
}

// Function to add item to cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);
    
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }
    
    saveCart();
}

// Function to remove item from cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    if (window.location.pathname.includes('cart.html')) {
        renderCartItems();
    }
}

// Function to update quantity
function updateQuantity(productId, newQuantity) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity = parseInt(newQuantity);
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            saveCart();
            if (window.location.pathname.includes('cart.html')) {
                renderCartItems();
            }
        }
    }
}

// Function to render cart items in cart.html
function renderCartItems() {
    const cartTable = document.querySelector('#cart tbody');
    if (!cartTable) return;
    
    cartTable.innerHTML = '';
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><i class="ri-close-circle-line remove-item" data-id="${item.id}"></i></td>
            <td><img src="${item.image}" alt="${item.name}"></td>
            <td>${item.name}</td>
            <td>${new Intl.NumberFormat('fr-DZ').format(item.price)} DA</td>
            <td><input type="number" value="${item.quantity}" min="1" data-id="${item.id}"></td>
            <td>${new Intl.NumberFormat('fr-DZ').format(itemTotal)} DA</td>
        `;
        cartTable.appendChild(row);
    });
    
    // Update totals
    const shipping = 0; 
    const total = subtotal + shipping;
    
    const subtotalElement = document.querySelector('#total table tr:nth-child(1) td:last-child');
    const totalElement = document.querySelector('#total table tr:nth-child(3) td:last-child');
    
    if (subtotalElement) {
        subtotalElement.textContent = `${new Intl.NumberFormat('fr-DZ').format(subtotal)} DA`;
    }
    if (totalElement) {
        totalElement.textContent = `${new Intl.NumberFormat('fr-DZ').format(total)} DA`;
    }
}

// Initialize cart on page load
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
    
    if (window.location.pathname.includes('cart.html')) {
        renderCartItems();
    }
});

// Event delegation for cart interactions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('remove-item') || e.target.closest('.remove-item')) {
        const element = e.target.classList.contains('remove-item') ? e.target : e.target.closest('.remove-item');
        const productId = parseInt(element.getAttribute('data-id'));
        removeFromCart(productId);
    }
    
    if (e.target.classList.contains('js-add-to-cart') || e.target.closest('.js-add-to-cart')) {
        const element = e.target.classList.contains('js-add-to-cart') ? e.target : e.target.closest('.js-add-to-cart');
        const productId = parseInt(element.getAttribute('data-product-id'));
        addToCart(productId);
    }
});

document.addEventListener('change', function(e) {
    if (e.target.matches('#cart tbody input[type="number"]')) {
        const productId = parseInt(e.target.getAttribute('data-id'));
        const newQuantity = e.target.value;
        updateQuantity(productId, newQuantity);
    }
});