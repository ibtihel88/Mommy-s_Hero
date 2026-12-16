// detailProduct.js
document.addEventListener('DOMContentLoaded', function() {
    // تأكد من تحميل بيانات المنتجات
    if (!window.products) {
        console.error('Products data not loaded');
        return;
    }

    // الحصول على معرف المنتج من الزر
    const addToCartBtn = document.querySelector('.add-to-cart');
    if (!addToCartBtn) return;
    
    const productId = parseInt(addToCartBtn.getAttribute('data-product-id'));
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        console.error('Product not found');
        return;
    }

    // حدث إضافة إلى السلة
    addToCartBtn.addEventListener('click', function() {
        const quantity = parseInt(document.getElementById('product-quantity').value);
        const selectedSize = document.getElementById('product-size').value;
        
        if (selectedSize === 'Select Size') {
            alert('Please select a size');
            return;
        }

        addToCartWithOptions(productId, quantity, selectedSize);
    });
});

// دالة مخصصة للإضافة مع الخيارات
function addToCartWithOptions(productId, quantity, size) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const cartItem = {
        ...product,
        quantity: quantity,
        size: size,
        uniqueId: `${productId}-${size}` // لتمييز المنتجات ذات المقاسات المختلفة
    };

    // البحث عن منتج مماثل في السلة
    const existingItemIndex = cart.findIndex(item => 
        item.id === productId && item.size === size
    );

    if (existingItemIndex !== -1) {
        // تحديث الكمية إذا كان المنتج موجوداً
        cart[existingItemIndex].quantity += quantity;
    } else {
        // إضافة منتج جديد
        cart.push(cartItem);
    }

    saveCart();
    showAddToCartAlert(product.name, quantity, size);
}

function showAddToCartAlert(name, quantity, size) {
    alert(`${quantity} × ${name} (Size: ${size}) added to cart!`);
    updateCartCount();
}