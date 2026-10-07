document.addEventListener('DOMContentLoaded', function() {
    const productsGrid = document.querySelector('.products-grid');
    const categoryFilter = document.getElementById('category-filter');
    const priceFilter = document.getElementById('price-filter');
    
    // Sample product data - in a real app, you would fetch this from your backend
    const products = [
        { id: '1', name: 'Summer Floral Dress', price: 3000.00, category: 'casual', image: 'image/dress1.webp' },
        { id: '2', name: 'Evening Gown', price: 6000.00, category: 'evening', image: 'image/dress2.jpg' },
        { id: '3', name: 'Casual Sundress', price: 4000.00, category: 'casual', image: 'image/dress3.jpg' },
       
    ];
    
    // Display all products initially
    displayProducts(products);
    
    // Filter products when dropdowns change
    categoryFilter.addEventListener('change', filterProducts);
    priceFilter.addEventListener('change', filterProducts);
    
    function filterProducts() {
        const category = categoryFilter.value;
        const priceRange = priceFilter.value;
        
        let filteredProducts = products;
        
        // Filter by category
        if (category !== 'all') {
            filteredProducts = filteredProducts.filter(product => product.category === category);
        }
        
        // Filter by price
        if (priceRange !== 'all') {
            const [min, max] = priceRange.split('-').map(Number);
            
            if (priceRange.endsWith('+')) {
                filteredProducts = filteredProducts.filter(product => product.price >= min);
            } else {
                filteredProducts = filteredProducts.filter(product => product.price >= min && product.price <= max);
            }
        }
        
        displayProducts(filteredProducts);
    }
    
    function displayProducts(productsToDisplay) {
        if (productsToDisplay.length === 0) {
            productsGrid.innerHTML = '<p class="no-products">No products match your filters.</p>';
            return;
        }
        
        productsGrid.innerHTML = '';
        
        productsToDisplay.forEach(product => {
            const productElement = document.createElement('div');
            productElement.className = 'product';
            productElement.innerHTML = `
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p>$${product.price.toFixed(2)}</p>
                <button class="add-to-cart" data-id="${product.id}">Add to Cart</button>
            `;
            productsGrid.appendChild(productElement);
        });
    }
});