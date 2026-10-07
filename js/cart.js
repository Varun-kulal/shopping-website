document.addEventListener('DOMContentLoaded', function() {
    const cartItemsContainer = document.querySelector('.cart-items');
    const emptyCartMessage = document.querySelector('.empty-cart');
    const subtotalElement = document.getElementById('subtotal');
    const shippingElement = document.getElementById('shipping');
    const totalElement = document.getElementById('total');
    const checkoutBtn = document.getElementById('checkout-btn');
    
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    
    // Display cart items
    function displayCartItems() {
        if (cart.length === 0) {
            emptyCartMessage.style.display = 'block';
            cartItemsContainer.innerHTML = '';
            return;
        }
        
        emptyCartMessage.style.display = 'none';
        cartItemsContainer.innerHTML = '';
        
        cart.forEach(item => {
            const cartItemElement = document.createElement('div');
            cartItemElement.className = 'cart-item';
            cartItemElement.innerHTML = `
                <img src="${item.image}" alt="${item.name}">
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">₹${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="decrease-quantity" data-id="${item.id}">-</button>
                        <input type="text" value="${item.quantity}" readonly>
                        <button class="increase-quantity" data-id="${item.id}">+</button>
                    </div>
                    <div class="remove-item" data-id="${item.id}">Remove</div>
                </div>
            `;
            cartItemsContainer.appendChild(cartItemElement);
        });
        
        calculateTotals();
    }
    
    // Calculate subtotal, shipping, and total
    function calculateTotals() {
        const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
        const shipping = subtotal > 100 ? 10 : 5.99;
        const total = subtotal + shipping;
        
        subtotalElement.textContent = `₹${subtotal.toFixed(2)}`;
        shippingElement.textContent = `₹${shipping.toFixed(2)}`;
        totalElement.textContent = `₹${total.toFixed(2)}`;
    }
    
    // Event delegation for quantity buttons and remove item
    cartItemsContainer.addEventListener('click', function(e) {
        if (e.target.classList.contains('decrease-quantity')) {
            const productId = e.target.getAttribute('data-id');
            updateQuantity(productId, -1);
        } else if (e.target.classList.contains('increase-quantity')) {
            const productId = e.target.getAttribute('data-id');
            updateQuantity(productId, 1);
        } else if (e.target.classList.contains('remove-item')) {
            const productId = e.target.getAttribute('data-id');
            removeItem(productId);
        }
    });
    
    // Update item quantity
    function updateQuantity(productId, change) {
        const itemIndex = cart.findIndex(item => item.id === productId);
        
        if (itemIndex !== -1) {
            cart[itemIndex].quantity += change;
            
            // Remove item if quantity reaches 0
            if (cart[itemIndex].quantity <= 0) {
                cart.splice(itemIndex, 1);
            }
            
            localStorage.setItem('cart', JSON.stringify(cart));
            displayCartItems();
            updateCartCount();
        }
    }
    
    // Remove item from cart
    function removeItem(productId) {
        cart = cart.filter(item => item.id !== productId);
        localStorage.setItem('cart', JSON.stringify(cart));
        displayCartItems();
        updateCartCount();
    }
    
    // Checkout button
    checkoutBtn.addEventListener('click', function() {
        alert('Thank you for your purchase!');
        localStorage.removeItem('cart');
        cart = [];
        displayCartItems();
        updateCartCount();
    });
    
    // Initial display
    displayCartItems();
});