document.addEventListener('DOMContentLoaded', function() {
    renderOrderSummary();
    
    // Handle form submission
    const checkoutForm = document.getElementById('checkout-form');
    if (checkoutForm) {
        checkoutForm.addEventListener('submit', function(e) {
            e.preventDefault();
            processCheckout();
        });
    }
});

function renderOrderSummary() {
    const orderSummary = document.getElementById('order-summary');
    if (!orderSummary) return;
    
    orderSummary.innerHTML = '';
    
    let subtotal = 0;
    const shipping = 0; // You can add shipping costs if needed
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td><a href="#">${item.name} × ${item.quantity}</a></td>
            <td>${new Intl.NumberFormat('fr-DZ').format(itemTotal)} DA</td>
        `;
        orderSummary.appendChild(row);
    });
    
    // Add total row
    const totalRow = document.createElement('tr');
    totalRow.innerHTML = `
        <td><strong>Total</strong></td>
        <td><strong>${new Intl.NumberFormat('fr-DZ').format(subtotal + shipping)} DA</strong></td>
    `;
    orderSummary.appendChild(totalRow);
}

function processCheckout() {
    // Here you would typically send the order to a server
    // For this example, we'll just show an alert and clear the cart
    
    alert('Order placed successfully! Thank you for your purchase.');
    
    // Clear the cart
    cart = [];
    saveCart();
    
    // Redirect to home page after a short delay
    setTimeout(() => {
        window.location.href = 'index.html';
    }, 150);
}